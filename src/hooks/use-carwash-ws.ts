import { useCallback, useEffect, useRef, useState } from "react"
import type {
  CarwashState,
  ConnectionStatus,
  VehicleRecord,
  WsAction,
  WsMessage,
} from "@/types/carwash"

const WS_URL = `ws://${window.location.hostname}:1880/ws/lavadora`
const RECONNECT_INTERVAL = 3000
const MAX_RECONNECT_ATTEMPTS = 20

interface CarwashWsState {
  sessionId: string | null
  estado: CarwashState
  progreso: number
  status: ConnectionStatus
  vehicles: Map<string, VehicleRecord>
}

/**
 * Hook para gestionar la comunicación WebSocket con Node-RED.
 *
 * Características:
 * - Auto-reconexión con backoff exponencial
 * - Mensajes tipados entrantes/salientes
 * - Seguimiento del estado de conexión
 * - Acumulación de historial de vehículos
 * - Modo mock para desarrollo
 */
export function useCarwashWs(mockMode = false) {
  const [state, setState] = useState<CarwashWsState>({
    sessionId: null,
    estado: "IDLE",
    progreso: 0,
    status: "disconnected",
    vehicles: new Map(),
  })

  const wsRef = useRef<WebSocket | null>(null)
  const reconnectAttempts = useRef(0)
  const reconnectTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isMounted = useRef(true)

  // ── Actualizar registro de vehículo ──────────────────────────────────
  const upsertVehicle = useCallback(
    (sessionId: string, estado: CarwashState, progreso: number) => {
      setState((prev) => {
        const vehicles = new Map(prev.vehicles)
        const existing = vehicles.get(sessionId)

        // Determinar si pidió lavado interno
        let lavadoInterno: boolean | null = existing?.lavadoInterno ?? null
        if (estado === "LAVADO_INTERNO") {
          lavadoInterno = true
        } else if (
          estado === "FINALIZADO" &&
          lavadoInterno === null
        ) {
          lavadoInterno = false
        }

        vehicles.set(sessionId, {
          sessionId,
          horaIngreso: existing?.horaIngreso ?? new Date(),
          estado,
          progreso,
          lavadoInterno,
        })

        return {
          ...prev,
          sessionId,
          estado,
          progreso,
          vehicles,
        }
      })
    },
    []
  )

  // ── Simulación mock ──────────────────────────────────────────────────
  const mockIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const startMockSimulation = useCallback(() => {
    const states: CarwashState[] = [
      "IDLE",
      "ENTRADA",
      "ENJUAGADO_1",
      "ENJABONADO",
      "ENJUAGADO_CON_RESTRIEGUE",
      "ESPERA_DECISION",
      "LAVADO_INTERNO",
      "FINALIZADO",
    ]
    let idx = 0
    let mockSessionCounter = 1

    setState((prev) => ({ ...prev, status: "connected" }))

    // Agregar registros previos de ejemplo
    const now = new Date()
    const mockHistory: VehicleRecord[] = [
      {
        sessionId: "VEH-2025-0001",
        horaIngreso: new Date(now.getTime() - 3600000),
        estado: "FINALIZADO",
        progreso: 100,
        lavadoInterno: true,
      },
      {
        sessionId: "VEH-2025-0002",
        horaIngreso: new Date(now.getTime() - 2400000),
        estado: "FINALIZADO",
        progreso: 100,
        lavadoInterno: false,
      },
      {
        sessionId: "VEH-2025-0003",
        horaIngreso: new Date(now.getTime() - 1200000),
        estado: "FINALIZADO",
        progreso: 100,
        lavadoInterno: true,
      },
    ]

    setState((prev) => {
      const vehicles = new Map(prev.vehicles)
      mockHistory.forEach((v) => vehicles.set(v.sessionId, v))
      return { ...prev, vehicles }
    })

    const currentSessionId = `VEH-2025-${String(mockSessionCounter + 3).padStart(4, "0")}`

    mockIntervalRef.current = setInterval(() => {
      if (!isMounted.current) return
      const currentState = states[idx]
      const sessionId =
        currentState === "IDLE"
          ? `VEH-2025-${String(mockSessionCounter + 3).padStart(4, "0")}`
          : currentSessionId

      upsertVehicle(
        sessionId,
        currentState,
        Math.round((idx / (states.length - 1)) * 100)
      )

      idx += 1
      if (idx >= states.length) {
        idx = 0
        mockSessionCounter += 1
      }
    }, 4000)
  }, [upsertVehicle])

  // ── Ciclo de vida del WebSocket ──────────────────────────────────────
  function scheduleReconnect() {
    if (reconnectAttempts.current >= MAX_RECONNECT_ATTEMPTS) {
      console.warn("[WS] Máximo de intentos de reconexión alcanzado")
      return
    }
    const delay = Math.min(
      RECONNECT_INTERVAL * Math.pow(1.5, reconnectAttempts.current),
      30000
    )
    reconnectAttempts.current += 1
    console.log(
      `[WS] Reconectando en ${Math.round(delay / 1000)}s (intento ${reconnectAttempts.current})`
    )
    reconnectTimeout.current = setTimeout(() => {
      connect()
    }, delay)
  }

  function connect() {
    if (!isMounted.current) return
    if (wsRef.current?.readyState === WebSocket.OPEN) return

    setState((prev) => ({ ...prev, status: "connecting" }))

    try {
      const ws = new WebSocket(WS_URL)
      wsRef.current = ws

      ws.onopen = () => {
        if (!isMounted.current) return
        reconnectAttempts.current = 0
        setState((prev) => ({ ...prev, status: "connected" }))
        console.log("[WS] Conectado a", WS_URL)
      }

      ws.onmessage = (event) => {
        if (!isMounted.current) return
        try {
          const data: WsMessage = JSON.parse(event.data)
          upsertVehicle(data.sessionId, data.estado, data.progreso)
        } catch (err) {
          console.warn("[WS] Mensaje inválido:", event.data, err)
        }
      }

      ws.onclose = () => {
        if (!isMounted.current) return
        setState((prev) => ({ ...prev, status: "disconnected" }))
        scheduleReconnect()
      }

      ws.onerror = (err) => {
        console.error("[WS] Error:", err)
        ws.close()
      }
    } catch (err) {
      console.error("[WS] Conexión fallida:", err)
      setState((prev) => ({ ...prev, status: "disconnected" }))
      scheduleReconnect()
    }
  }

  const sendAction = useCallback((action: WsAction) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(action))
      console.log("[WS] Enviado:", action)
    } else {
      console.warn("[WS] No se puede enviar, socket no abierto")
    }
  }, [])

  function disconnect() {
    if (reconnectTimeout.current) {
      clearTimeout(reconnectTimeout.current)
      reconnectTimeout.current = null
    }
    if (wsRef.current) {
      wsRef.current.onclose = null
      wsRef.current.close()
      wsRef.current = null
    }
    setState((prev) => ({ ...prev, status: "disconnected" }))
  }

  // ── Ciclo de vida ────────────────────────────────────────────────────
  useEffect(() => {
    isMounted.current = true

    let mockTimer: ReturnType<typeof setTimeout> | null = null

    if (mockMode) {
      mockTimer = setTimeout(() => {
        startMockSimulation()
      }, 0)
    } else {
      connect()
    }

    return () => {
      isMounted.current = false
      if (mockTimer) clearTimeout(mockTimer)
      if (mockIntervalRef.current) clearInterval(mockIntervalRef.current)
      disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mockMode])

  // ── Estadísticas computadas ──────────────────────────────────────────
  const vehicleList = Array.from(state.vehicles.values()).sort(
    (a, b) => b.horaIngreso.getTime() - a.horaIngreso.getTime()
  )

  const stats = {
    total: vehicleList.length,
    enProceso: vehicleList.filter(
      (v) => v.estado !== "IDLE" && v.estado !== "FINALIZADO"
    ).length,
    completados: vehicleList.filter((v) => v.estado === "FINALIZADO").length,
    conLavadoInterno: vehicleList.filter((v) => v.lavadoInterno === true)
      .length,
  }

  const reconnect = useCallback(() => {
    connect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return {
    sessionId: state.sessionId,
    estado: state.estado,
    progreso: state.progreso,
    status: state.status,
    vehicleList,
    stats,
    sendAction,
    disconnect,
    reconnect,
  }
}

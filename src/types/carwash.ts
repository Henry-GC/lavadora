/** Todos los estados posibles de la máquina de estados del lavado */
export const CARWASH_STATES = [
  "IDLE",
  "ENTRADA",
  "ENJUAGADO_1",
  "ENJABONADO",
  "ENJUAGADO_CON_RESTRIEGUE",
  "ESPERA_DECISION",
  "LAVADO_INTERNO",
  "FINALIZADO",
] as const

export type CarwashState = (typeof CARWASH_STATES)[number]

/** Etiquetas mostradas en la UI para cada estado */
export const STATE_LABELS: Record<CarwashState, string> = {
  IDLE: "En espera",
  ENTRADA: "Entrada",
  ENJUAGADO_1: "Enjuagado",
  ENJABONADO: "Enjabonado",
  ENJUAGADO_CON_RESTRIEGUE: "Restriegue",
  ESPERA_DECISION: "Decisión",
  LAVADO_INTERNO: "Lavado interno",
  FINALIZADO: "Finalizado",
}

/** Descripciones cortas para cada estado */
export const STATE_DESCRIPTIONS: Record<CarwashState, string> = {
  IDLE: "Esperando vehículo",
  ENTRADA: "Vehículo ingresando",
  ENJUAGADO_1: "Pre-enjuague con agua",
  ENJABONADO: "Aplicando jabón",
  ENJUAGADO_CON_RESTRIEGUE: "Enjuague con cepillos",
  ESPERA_DECISION: "¿Lavado interior?",
  LAVADO_INTERNO: "Limpieza del interior",
  FINALIZADO: "Proceso completo",
}

/** Mensaje entrante del WebSocket desde Node-RED */
export interface WsMessage {
  sessionId: string
  estado: CarwashState
  progreso: number
}

/** Acción saliente del WebSocket */
export interface WsAction {
  action: string
  value: boolean | number | string
}

/** Estado de conexión */
export type ConnectionStatus = "connecting" | "connected" | "disconnected"

/** Registro de un vehículo en el historial */
export interface VehicleRecord {
  sessionId: string
  horaIngreso: Date
  estado: CarwashState
  progreso: number
  lavadoInterno: boolean | null
}

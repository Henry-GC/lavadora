import { Droplets } from "lucide-react"
import { useCarwashWs } from "@/hooks/use-carwash-ws"
import { ConnectionBadge } from "@/components/connection-badge"
import { StatusIndicator } from "@/components/status-indicator"
import { ProgressTimeline } from "@/components/progress-timeline"
import { DecisionModal } from "@/components/decision-modal"
import { SessionInfo } from "@/components/session-info"

/**
 * Vista del cliente — accesible vía QR en /proceso.
 * Muestra el progreso del lavado en tiempo real.
 */
export function ProcesoPage() {
  const { sessionId, estado, progreso, status, sendAction, reconnect } =
    useCarwashWs()

  return (
    <>
      {/* Modal de decisión (cuando estado = ESPERA_DECISION) */}
      <DecisionModal
        open={estado === "ESPERA_DECISION"}
        onAction={sendAction}
      />

      <div className="mx-auto flex min-h-svh max-w-lg flex-col px-4 py-6 sm:px-6 sm:py-8">
        {/* ── Encabezado ────────────────────────────────────────── */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Droplets className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-bold leading-tight tracking-tight sm:text-lg">
                AutoLavado
              </h1>
              <p className="text-[11px] leading-tight text-muted-foreground">
                Seguimiento de tu lavado
              </p>
            </div>
          </div>
          <ConnectionBadge status={status} onReconnect={reconnect} />
        </header>

        {/* ── Información de sesión ─────────────────────────────── */}
        <div className="mt-5">
          <SessionInfo sessionId={sessionId} progreso={progreso} />
        </div>

        {/* ── Tarjeta de estado ─────────────────────────────────── */}
        <div className="mt-5">
          <StatusIndicator state={estado} progreso={progreso} />
        </div>

        {/* ── Línea de tiempo ───────────────────────────────────── */}
        <div className="mt-6 flex-1">
          <h2 className="mb-4 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Proceso de lavado
          </h2>
          <ProgressTimeline currentState={estado} />
        </div>

        {/* ── Pie de página ─────────────────────────────────────── */}
        <footer className="mt-6 border-t pt-4 text-center text-[11px] text-muted-foreground">
          AutoLavado Industrial · v1.0
        </footer>
      </div>
    </>
  )
}

import {
  Car,
  Loader2,
  CheckCircle2,
  SprayCan,
  WashingMachine,
} from "lucide-react"
import { useCarwashWs } from "@/hooks/use-carwash-ws"
import { ConnectionBadge } from "@/components/connection-badge"
import { StatsCard } from "@/components/stats-card"
import { VehicleTable } from "@/components/vehicle-table"
import { QrPanel } from "@/components/qr-panel"

/**
 * Activar para ejecutar sin conexión WebSocket real.
 * Simula vehículos pasando por todos los estados.
 */
const MOCK_MODE = false

export function DashboardPage() {
  const { status, vehicleList, stats, reconnect } = useCarwashWs(MOCK_MODE)

  return (
    <div className="mx-auto min-h-svh max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      {/* ── Encabezado ──────────────────────────────────────────── */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <WashingMachine className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-bold leading-tight tracking-tight sm:text-lg">
              AutoLavado
            </h1>
            <p className="text-[11px] leading-tight text-muted-foreground">
              Panel de monitoreo SCADA
            </p>
          </div>
        </div>
        <ConnectionBadge status={status} onReconnect={reconnect} />
      </header>

      {/* ── Tarjetas de estadísticas ────────────────────────────── */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        <StatsCard
          titulo="Vehículos hoy"
          valor={stats.total}
          icono={<Car className="h-5 w-5" />}
          descripcion="Total registrados"
        />
        <StatsCard
          titulo="En proceso"
          valor={stats.enProceso}
          icono={<Loader2 className="h-5 w-5" />}
          descripcion="Lavándose ahora"
        />
        <StatsCard
          titulo="Completados"
          valor={stats.completados}
          icono={<CheckCircle2 className="h-5 w-5" />}
          descripcion="Finalizados hoy"
        />
        <StatsCard
          titulo="Lavado interior"
          valor={stats.conLavadoInterno}
          icono={<SprayCan className="h-5 w-5" />}
          descripcion="Con limpieza interna"
        />
      </div>

      {/* ── Contenido principal: tabla + QR ──────────────────────── */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_auto]">
        {/* Tabla de vehículos */}
        <div>
          <h2 className="mb-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Historial de vehículos
          </h2>
          <VehicleTable vehicles={vehicleList} />
        </div>

        {/* Panel QR */}
        <div className="lg:w-56">
          <h2 className="mb-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Acceso cliente
          </h2>
          <QrPanel />
        </div>
      </div>

      {/* ── Pie de página ───────────────────────────────────────── */}
      <footer className="mt-8 border-t pt-4 text-center text-[11px] text-muted-foreground">
        AutoLavado Industrial · Panel SCADA · v1.0
      </footer>
    </div>
  )
}

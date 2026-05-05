import {
  CirclePause,
  LogIn,
  Droplets,
  Sparkles,
  RotateCcw,
  CircleHelp,
  SprayCan,
  CircleCheckBig,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { STATE_LABELS, type CarwashState } from "@/types/carwash"

const ICON_MAP: Record<CarwashState, React.ElementType> = {
  IDLE: CirclePause,
  ENTRADA: LogIn,
  ENJUAGADO_1: Droplets,
  ENJABONADO: Sparkles,
  ENJUAGADO_CON_RESTRIEGUE: RotateCcw,
  ESPERA_DECISION: CircleHelp,
  LAVADO_INTERNO: SprayCan,
  FINALIZADO: CircleCheckBig,
}

/** Paleta de colores celeste/azul por estado */
const STATE_COLORS: Record<CarwashState, string> = {
  IDLE: "from-slate-400 to-slate-500",
  ENTRADA: "from-sky-400 to-sky-500",
  ENJUAGADO_1: "from-cyan-400 to-cyan-500",
  ENJABONADO: "from-blue-400 to-blue-500",
  ENJUAGADO_CON_RESTRIEGUE: "from-sky-500 to-blue-600",
  ESPERA_DECISION: "from-amber-400 to-amber-500",
  LAVADO_INTERNO: "from-cyan-500 to-sky-600",
  FINALIZADO: "from-sky-500 to-cyan-500",
}

interface StatusIndicatorProps {
  state: CarwashState
  progreso: number
}

export function StatusIndicator({ state, progreso }: StatusIndicatorProps) {
  const Icon = ICON_MAP[state]

  return (
    <div className="relative overflow-hidden rounded-2xl border bg-card p-5 sm:p-6">
      {/* Barra de acento gradiente superior */}
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-1 bg-gradient-to-r transition-all duration-500",
          STATE_COLORS[state]
        )}
      />

      <div className="flex items-center gap-4">
        {/* Contenedor de ícono */}
        <div
          className={cn(
            "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br sm:h-16 sm:w-16",
            STATE_COLORS[state]
          )}
        >
          <Icon className="h-7 w-7 text-white sm:h-8 sm:w-8" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
            Estado actual
          </p>
          <p className="mt-0.5 truncate text-lg font-bold tracking-tight sm:text-xl">
            {STATE_LABELS[state]}
          </p>
          {/* Barra de progreso */}
          <div className="mt-2.5 flex items-center gap-2.5">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
              <div
                className={cn(
                  "h-full rounded-full bg-gradient-to-r transition-all duration-700 ease-out",
                  STATE_COLORS[state]
                )}
                style={{ width: `${Math.max(progreso, 2)}%` }}
              />
            </div>
            <span className="text-xs font-semibold tabular-nums text-muted-foreground">
              {progreso}%
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

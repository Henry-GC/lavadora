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
import {
  CARWASH_STATES,
  STATE_LABELS,
  STATE_DESCRIPTIONS,
  type CarwashState,
} from "@/types/carwash"

/** Mapa estado → componente de ícono */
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

interface ProgressTimelineProps {
  currentState: CarwashState
}

export function ProgressTimeline({ currentState }: ProgressTimelineProps) {
  const currentIndex = CARWASH_STATES.indexOf(currentState)

  return (
    <div className="relative flex flex-col gap-0">
      {CARWASH_STATES.map((state, index) => {
        const isCompleted = index < currentIndex
        const isCurrent = index === currentIndex
        const isUpcoming = index > currentIndex
        const Icon = ICON_MAP[state]
        const isLast = index === CARWASH_STATES.length - 1

        return (
          <div key={state} className="flex items-stretch gap-3 sm:gap-4">
            {/* ── Línea vertical + nodo ──────────────────────── */}
            <div className="flex flex-col items-center">
              {/* Círculo del nodo */}
              <div
                className={cn(
                  "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-500 sm:h-11 sm:w-11",
                  isCurrent &&
                    "scale-110 border-sky-500 bg-sky-500 text-white shadow-lg shadow-sky-500/25",
                  isCompleted &&
                    "border-sky-400 bg-sky-400/10 text-sky-500",
                  isUpcoming &&
                    "border-muted-foreground/20 bg-muted text-muted-foreground/40"
                )}
              >
                <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                {/* Anillo de pulso para el actual */}
                {isCurrent && (
                  <span className="absolute inset-0 animate-ping rounded-full border-2 border-sky-500 opacity-20" />
                )}
              </div>

              {/* Línea conectora */}
              {!isLast && (
                <div className="relative w-0.5 flex-1 min-h-4">
                  {/* Línea de fondo */}
                  <div className="absolute inset-0 bg-muted-foreground/15 rounded-full" />
                  {/* Línea llena */}
                  <div
                    className={cn(
                      "absolute inset-x-0 top-0 rounded-full transition-all duration-700",
                      isCompleted ? "bottom-0 bg-sky-400" : "bottom-full bg-sky-500"
                    )}
                  />
                </div>
              )}
            </div>

            {/* ── Contenido de texto ─────────────────────────── */}
            <div
              className={cn(
                "pb-6 pt-1.5 transition-opacity duration-300",
                isUpcoming && "opacity-40"
              )}
            >
              <p
                className={cn(
                  "text-sm font-semibold leading-tight sm:text-base",
                  isCurrent && "text-sky-600 dark:text-sky-400"
                )}
              >
                {STATE_LABELS[state]}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                {STATE_DESCRIPTIONS[state]}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

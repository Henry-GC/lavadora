import { cn } from "@/lib/utils"

interface StatsCardProps {
  titulo: string
  valor: number | string
  icono: React.ReactNode
  descripcion?: string
  className?: string
}

export function StatsCard({
  titulo,
  valor,
  icono,
  descripcion,
  className,
}: StatsCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border bg-card p-4 sm:p-5",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
            {titulo}
          </p>
          <p className="mt-1.5 text-2xl font-bold tabular-nums tracking-tight sm:text-3xl">
            {valor}
          </p>
          {descripcion && (
            <p className="mt-0.5 text-xs text-muted-foreground">
              {descripcion}
            </p>
          )}
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:h-11 sm:w-11">
          {icono}
        </div>
      </div>
    </div>
  )
}

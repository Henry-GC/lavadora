import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { STATE_LABELS, type VehicleRecord } from "@/types/carwash"

interface VehicleTableProps {
  vehicles: VehicleRecord[]
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("es-MX", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  })
}

function getStateBadgeVariant(
  estado: string
): "default" | "secondary" | "outline" | "destructive" {
  if (estado === "FINALIZADO") return "default"
  if (estado === "IDLE") return "outline"
  return "secondary"
}

export function VehicleTable({ vehicles }: VehicleTableProps) {
  if (vehicles.length === 0) {
    return (
      <div className="flex h-40 items-center justify-center rounded-2xl border border-dashed bg-card/50 text-sm text-muted-foreground">
        Sin vehículos registrados
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="text-xs font-semibold uppercase">
              Sesión
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase">
              Ingreso
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase">
              Estado
            </TableHead>
            <TableHead className="text-center text-xs font-semibold uppercase">
              Interior
            </TableHead>
            <TableHead className="text-right text-xs font-semibold uppercase">
              Progreso
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {vehicles.map((v) => (
            <TableRow key={v.sessionId}>
              <TableCell className="font-mono text-xs">
                {v.sessionId}
              </TableCell>
              <TableCell className="text-xs tabular-nums">
                {formatTime(v.horaIngreso)}
              </TableCell>
              <TableCell>
                <Badge
                  variant={getStateBadgeVariant(v.estado)}
                  className="text-[10px]"
                >
                  {STATE_LABELS[v.estado]}
                </Badge>
              </TableCell>
              <TableCell className="text-center">
                {v.lavadoInterno === true && (
                  <span className="text-xs font-semibold text-sky-500">Sí</span>
                )}
                {v.lavadoInterno === false && (
                  <span className="text-xs text-muted-foreground">No</span>
                )}
                {v.lavadoInterno === null && (
                  <span className="text-xs text-muted-foreground/50">—</span>
                )}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-500"
                      style={{ width: `${v.progreso}%` }}
                    />
                  </div>
                  <span className="text-xs tabular-nums text-muted-foreground">
                    {v.progreso}%
                  </span>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

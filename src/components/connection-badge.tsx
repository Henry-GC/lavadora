import { Wifi, WifiOff, Loader2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import type { ConnectionStatus } from "@/types/carwash"

const config: Record<
  ConnectionStatus,
  { label: string; variant: "default" | "destructive" | "outline" | "secondary"; icon: React.ReactNode }
> = {
  connected: {
    label: "Conectado",
    variant: "default",
    icon: <Wifi className="h-3.5 w-3.5" />,
  },
  connecting: {
    label: "Conectando…",
    variant: "secondary",
    icon: <Loader2 className="h-3.5 w-3.5 animate-spin" />,
  },
  disconnected: {
    label: "Desconectado",
    variant: "destructive",
    icon: <WifiOff className="h-3.5 w-3.5" />,
  },
}

interface ConnectionBadgeProps {
  status: ConnectionStatus
  onReconnect?: () => void
}

export function ConnectionBadge({ status, onReconnect }: ConnectionBadgeProps) {
  const { label, variant, icon } = config[status]

  return (
    <Badge
      variant={variant}
      className="cursor-pointer gap-1.5 px-3 py-1 text-xs font-medium select-none transition-all hover:scale-105 active:scale-95"
      onClick={status === "disconnected" ? onReconnect : undefined}
      title={status === "disconnected" ? "Clic para reconectar" : undefined}
    >
      {icon}
      {label}
    </Badge>
  )
}

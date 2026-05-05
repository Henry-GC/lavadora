import { Hash, Activity } from "lucide-react"
import { Separator } from "@/components/ui/separator"

interface SessionInfoProps {
  sessionId: string | null
  progreso: number
}

export function SessionInfo({ sessionId, progreso }: SessionInfoProps) {
  return (
    <div className="flex items-center gap-3 rounded-xl border bg-card/50 px-4 py-2.5 text-xs text-muted-foreground backdrop-blur-sm">
      <div className="flex items-center gap-1.5">
        <Hash className="h-3.5 w-3.5" />
        <span className="font-mono">{sessionId ?? "—"}</span>
      </div>
      <Separator orientation="vertical" className="h-4" />
      <div className="flex items-center gap-1.5">
        <Activity className="h-3.5 w-3.5" />
        <span className="font-semibold tabular-nums">{progreso}%</span>
      </div>
    </div>
  )
}

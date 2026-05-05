import { SprayCan, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { WsAction } from "@/types/carwash"

interface DecisionModalProps {
  open: boolean
  onAction: (action: WsAction) => void
}

export function DecisionModal({ open, onAction }: DecisionModalProps) {
  const handleYes = () => {
    onAction({ action: "lavado_interno", value: true })
  }

  const handleNo = () => {
    onAction({ action: "lavado_interno", value: false })
  }

  return (
    <Dialog open={open}>
      <DialogContent
        className="max-w-sm gap-6 sm:max-w-md [&>button]:hidden"
        onPointerDownOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogHeader className="items-center text-center">
          <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 shadow-lg shadow-amber-500/20">
            <SprayCan className="h-8 w-8 text-white" />
          </div>
          <DialogTitle className="text-xl sm:text-2xl">
            ¿Lavado interior?
          </DialogTitle>
          <DialogDescription className="text-sm sm:text-base">
            ¿Desea agregar limpieza del interior del vehículo al proceso de
            lavado?
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="flex-col gap-3 sm:flex-col">
          <Button
            size="lg"
            className="h-14 w-full gap-2 text-base font-semibold shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
            onClick={handleYes}
          >
            <SprayCan className="h-5 w-5" />
            Sí, lavar interior
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-14 w-full gap-2 text-base font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]"
            onClick={handleNo}
          >
            <X className="h-5 w-5" />
            No, continuar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

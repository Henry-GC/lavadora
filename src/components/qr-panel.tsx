import { QRCodeSVG } from "qrcode.react"
import { useMemo } from "react"

export function QrPanel() {
  const processUrl = useMemo(() => {
    const { protocol, hostname, port } = window.location
    const base = `${protocol}//${hostname}${port ? `:${port}` : ""}`
    return `${base}/proceso`
  }, [])

  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border bg-card p-5 sm:p-6">
      <h3 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
        Código QR para clientes
      </h3>
      <div className="rounded-xl bg-white p-3">
        <QRCodeSVG
          value={processUrl}
          size={160}
          level="H"
          bgColor="#ffffff"
          fgColor="#0c4a6e"
          includeMargin={false}
        />
      </div>
      <p className="text-center text-xs text-muted-foreground break-all">
        {processUrl}
      </p>
    </div>
  )
}

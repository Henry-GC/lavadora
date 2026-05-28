import { QRCodeSVG } from "qrcode.react"
import { useState, useMemo } from "react"

declare const __LOCAL_IP__: string

export function QrPanel() {
  const [ipAddress, setIpAddress] = useState(() => {
    const saved = localStorage.getItem("carwash_manual_ip")
    if (saved) return saved
    const { hostname } = window.location
    const isLocalhost = hostname === "localhost" || hostname === "127.0.0.1"
    return isLocalhost ? (typeof __LOCAL_IP__ !== "undefined" ? __LOCAL_IP__ : hostname) : hostname
  })

  const processUrl = useMemo(() => {
    const { protocol, port } = window.location
    const host = ipAddress || "localhost"
    return `${protocol}//${host}${port ? `:${port}` : ""}/proceso`
  }, [ipAddress])

  const handleIpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.trim()
    setIpAddress(val)
    localStorage.setItem("carwash_manual_ip", val)
  }

  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border bg-card p-5 sm:p-6">
      <h3 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
        Código QR para clientes
      </h3>
      <div className="rounded-xl bg-white p-3 shadow-sm border">
        <QRCodeSVG
          value={processUrl}
          size={160}
          level="H"
          bgColor="#ffffff"
          fgColor="#0c4a6e"
          includeMargin={false}
        />
      </div>
      <p className="text-center text-xs text-muted-foreground break-all font-mono bg-muted p-1.5 rounded-lg border w-full">
        {processUrl}
      </p>

      <div className="w-full border-t pt-4">
        <label htmlFor="ip-config" className="block text-[11px] font-medium text-muted-foreground mb-1">
          Configurar IP manual:
        </label>
        <input
          id="ip-config"
          type="text"
          className="flex h-9 w-full rounded-lg border border-input bg-background px-3 py-1.5 text-xs shadow-sm transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:border-ring placeholder:text-muted-foreground"
          placeholder="Ej: 192.168.0.100"
          value={ipAddress}
          onChange={handleIpChange}
        />
        <p className="mt-1.5 text-[10px] text-muted-foreground leading-normal">
          Si el celular no se puede conectar, averigua la IP local de tu PC (ej: usando <i>ipconfig</i> en consola) e ingrésala arriba.
        </p>
      </div>
    </div>
  )
}

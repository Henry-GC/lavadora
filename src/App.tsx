import { Routes, Route, Navigate } from "react-router-dom"
import { DashboardPage } from "@/pages/dashboard-page"
import { ProcesoPage } from "@/pages/proceso-page"

export function App() {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/proceso" element={<ProcesoPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App

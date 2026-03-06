import { useState } from "react"
import Home from "./pages/Home"
import Login from "./pages/Login"
import AdminDashboard from "./pages/AdminDashboard"

type Page = "home" | "login" | "admin"

function App() {

  const token = localStorage.getItem("token")

  const [page, setPage] = useState<Page>(
    token ? "admin" : "home"
  )

  if (page === "login") {
    return <Login onLoginSuccess={() => setPage("admin")} />
  }

  if (page === "admin") {
    return <AdminDashboard onLogout={() => setPage("home")} />
  }

  return <Home goToLogin={() => setPage("login")} />
}

export default App
import { Outlet } from "react-router"
import AuthStatus from "./features/auth/components/auth-status"

function App() {
  return (
    <main className="container mx-auto px-6 text-center">
      <AuthStatus />
      <Outlet />
    </main>
  )
}

export default App

import { Outlet } from "react-router"
import Navbar from "./components/navbar"

function App() {
  return (
    <div className="min-h-dvh dark:text-black overflow-hidden flex flex-col">
      <div className="container max-w-7xl mx-auto px-6 pb-4">
        <Navbar />
      </div>
      <main className="container max-w-7xl mx-auto px-6 text-center">
        <Outlet />
      </main>
    </div>
  )
}

export default App

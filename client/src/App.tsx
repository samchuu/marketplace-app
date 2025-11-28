import { Outlet } from "react-router"
import Navbar from "./components/navbar"
import Footer from "./components/footer"

function App() {
  return (
    <div className="container mx-auto px-6 flex flex-col min-h-dvh">
      <Navbar />
      <main className="grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default App

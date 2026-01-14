import { useAuth0 } from "@auth0/auth0-react"
import { useEffect } from "react"
import { Outlet, useLocation } from "react-router"
import Footer from "./components/footer"
import Navbar from "./components/navbar"
import { Spinner } from "./components/ui/spinner"
import { syncUser } from "./features/users/api/users"

function App() {
  const { user, isAuthenticated, isLoading, getAccessTokenSilently } = useAuth0()
  const location = useLocation()

  // Hide navbar and footer when viewing a specific conversation on mobile
  const hideLayoutOnMobile = location.pathname.startsWith("/messages/") && location.pathname !== "/messages"

  useEffect(() => {
    const init = async () => {
      if (!isAuthenticated || !user) return

      try {
        const token = await getAccessTokenSilently()
        await syncUser(user, token)
      } catch (err) {
        console.error("Failed to initialize user:", err)
      }
    }

    init()
  }, [isAuthenticated, user])

  if (isLoading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner className="size-8" />
      </div>
    )

  return (
    <div className="xl:max-w-7xl mx-auto px-6 flex flex-col min-h-dvh">
      <div className={`${hideLayoutOnMobile ? "hidden" : "block"} md:block`}>
        <Navbar />
      </div>
      <main className="grow">
        <Outlet />
      </main>
      <div className={`${hideLayoutOnMobile ? "hidden" : "block"} md:block`}>
        <Footer />
      </div>
    </div>
  )
}

export default App

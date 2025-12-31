import { Outlet } from "react-router"
import Navbar from "./components/navbar"
import Footer from "./components/footer"
import { useAuth0 } from "@auth0/auth0-react"
import { useEffect } from "react"
import axios from "axios"
import { API_URL } from "./config/config"
import { Spinner } from "./components/ui/spinner"

function App() {
  const { user, isAuthenticated, isLoading, getAccessTokenSilently } = useAuth0()

  useEffect(() => {
    const init = async () => {
      if (!isAuthenticated || !user) return

      try {
        const token = await getAccessTokenSilently()
        await axios.post(
          `${API_URL}/users/sync`,
          {
            name: user.name,
            nickname: user.nickname,
            email: user.email,
            picture: user.picture,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )
      } catch (err) {
        console.error("Failed to initialize user:", err)
      }
    }

    init()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, user])

  if (isLoading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner className="size-8" />
      </div>
    )

  return (
    <div className="xl:max-w-7xl mx-auto px-6 flex flex-col min-h-dvh">
      <Navbar />
      <main className="grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default App

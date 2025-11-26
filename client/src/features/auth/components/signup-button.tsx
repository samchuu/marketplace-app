import { Button } from "@/components/ui/button"
import { useAuth0 } from "@auth0/auth0-react"

export default function SignUpButton() {
  const { loginWithRedirect } = useAuth0()

  return (
    <Button
      variant={"outline"}
      onClick={() =>
        loginWithRedirect({
          authorizationParams: {
            screen_hint: "signup",
          },
        })
      }
    >
      Sign up
    </Button>
  )
}

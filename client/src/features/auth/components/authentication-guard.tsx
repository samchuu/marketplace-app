import { withAuthenticationRequired } from "@auth0/auth0-react"
import type { ComponentType } from "react"

interface AuthenticationGuardProps {
  component: ComponentType
}

export const AuthenticationGuard = ({ component }: AuthenticationGuardProps) => {
  const Component = withAuthenticationRequired(component)

  return <Component />
}

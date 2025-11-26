import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import Router from "./router.tsx"
import { Auth0Provider } from "@auth0/auth0-react"
import { audience, clientId, domain } from "./config/config.ts"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={{
        redirect_uri: window.location.origin,
        audience: audience,
      }}
    >
      <Router />
    </Auth0Provider>
  </StrictMode>
)

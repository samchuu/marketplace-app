import jwt from "jsonwebtoken"
import jwksClient from "jwks-rsa"

const client = jwksClient({ jwksUri: `https://${process.env.AUTH0_DOMAIN}/.well-known/jwks.json` })

export async function verifySocketToken(token: string): Promise<jwt.JwtPayload> {
  const decoded = jwt.decode(token, { complete: true })
  if (!decoded || typeof decoded === "string") throw new Error("Invalid token")

  const key = await client.getSigningKey(decoded.header.kid)
  const publicKey = key.getPublicKey()

  return jwt.verify(token, publicKey, {
    issuer: `https://${process.env.AUTH0_DOMAIN}/`,
    audience: process.env.AUTH0_AUDIENCE,
    algorithms: ["RS256"],
  }) as jwt.JwtPayload
}

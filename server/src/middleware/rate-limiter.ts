import rateLimit from "express-rate-limit"

export const imageUploadLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: "Too many image uploads. Please try again in an hour.",
  standardHeaders: true,
  legacyHeaders: false,
})

export const productCreationLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  message: "Too many products created. Please try again later.",
  standardHeaders: true,
  legacyHeaders: false,
})

export const conversationLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  message: "Too many conversation requests. Please try again later.",
  standardHeaders: true,
  legacyHeaders: false,
})

export const messageLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 20,
  message: "You are sending messages too quickly. Please wait a moment before trying again.",
  standardHeaders: true,
  legacyHeaders: false,
})

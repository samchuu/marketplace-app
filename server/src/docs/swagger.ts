import swaggerJsdoc from "swagger-jsdoc"

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Marketplace API",
      version: "1.0.0",
      description: "API documentation for Marketplace app",
    },
    servers: [
      {
        url: "http://localhost:4000",
      },
    ],
    components: {
      schemas: {
        FavoriteResponse: {
          type: "object",
          properties: {
            message: { type: "string", example: "Product added to favorites" },
          },
        },
        ProductOwner: {
          type: "object",
          properties: {
            nickname: { type: "string" },
            name: { type: "string" },
            picture: { type: "string" },
            createdAt: { type: "string", format: "date-time" },
          },
          required: ["nickname", "name", "picture", "createdAt"],
        },
        Product: {
          type: "object",
          properties: {
            id: { type: "integer" },
            title: { type: "string" },
            description: { type: "string" },
            price: { type: "number" },
            categoryId: { type: "integer" },
            imageKeys: {
              type: "array",
              items: { type: "string" },
            },
            imageUrls: {
              type: "array",
              items: { type: "string" },
            },
            condition: {
              type: "string",
              example: "Like new",
            },
            brand: {
              type: "string",
              example: "Apple",
            },
            status: {
              type: "string",
              enum: ["available", "reserved", "sold"],
              example: "available",
            },
            createdAt: { type: "string", format: "date-time" },
            owner: { $ref: "#/components/schemas/ProductOwner" },
          },
          required: [
            "id",
            "title",
            "description",
            "price",
            "categoryId",
            "createdAt",
            "imageKeys",
            "imageUrls",
            "condition",
            "brand",
            "status",
            "owner",
          ],
        },
        CreateProduct: {
          type: "object",
          properties: {
            imageKeys: {
              type: "array",
              items: { type: "string" },
            },
            title: { type: "string" },
            description: { type: "string" },
            price: { type: "number" },
            categoryId: { type: "integer" },
            condition: {
              type: "string",
              example: "Used",
            },
            brand: {
              type: "string",
              example: "Samsung",
            },
          },
          required: ["title", "description", "price", "categoryId", "condition", "brand"],
        },
        Category: {
          type: "object",
          properties: {
            id: { type: "integer" },
            name: { type: "string" },
            parentId: { type: "integer", nullable: true },
            slug: { type: "string" },
          },
          required: ["id", "name"],
        },
        User: {
          type: "object",
          properties: {
            name: { type: "string" },
            nickname: { type: "string" },
            email: { type: "string" },
            picture: { type: "string" },
          },
          required: ["name", "nickname", "email", "picture"],
        },
        Conversation: {
          type: "object",
          properties: {
            id: { type: "integer" },
            productId: { type: "integer" },
            productTitle: { type: "string" },
            otherUserNickname: { type: "string" },
            otherUserName: { type: "string" },
            otherUserPicture: { type: "string" },
            lastMessageAt: { type: "string", format: "date-time" },
            latestMessagePreview: { type: "string", nullable: true },
            latestMessageReadAt: { type: "string", format: "date-time", nullable: true },
            latestMessageSenderAuth0Id: { type: "string", nullable: true },
            unreadCount: { type: "integer" },
          },
          required: ["id", "productId", "productTitle", "otherUserNickname", "otherUserName", "lastMessageAt"],
        },
        Message: {
          type: "object",
          properties: {
            id: { type: "integer" },
            conversationId: { type: "integer" },
            senderAuth0Id: { type: "string" },
            content: { type: "string" },
            createdAt: { type: "string", format: "date-time" },
            readAt: { type: "string", format: "date-time", nullable: true },
          },
          required: ["id", "conversationId", "senderAuth0Id", "content", "createdAt"],
        },
      },
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "JWT token issued by Auth0",
        },
      },
    },
  },
  apis: [
    "./src/products/products.routes.ts",
    "./src/categories/categories.routes.ts",
    "./src/users/users.routes.ts",
    "./src/favorites/favorites.routes.ts",
    "./src/conversations/conversations.routes.ts",
    "./src/messages/messages.routes.ts",
  ],
}

const swaggerSpec = swaggerJsdoc(options)
export default swaggerSpec

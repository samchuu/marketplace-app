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
            createdAt: { type: "string", format: "date-time" },
          },
          required: ["id", "title", "description", "price", "categoryId", "createdAt", "imageKeys", "imageUrls"],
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
          },
          required: ["imageKeys", "title", "description", "price", "categoryId"],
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
  apis: ["./src/products/products.routes.ts", "./src/categories/categories.routes.ts", "./src/users/users.routes.ts"],
}

const swaggerSpec = swaggerJsdoc(options)
export default swaggerSpec

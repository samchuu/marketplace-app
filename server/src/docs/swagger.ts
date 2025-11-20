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
            category_id: { type: "integer" },
            created_at: { type: "string", format: "date-time" },
          },
          required: ["id", "title", "description", "price", "category_id", "created_at"],
        },
        CreateProduct: {
          type: "object",
          properties: {
            title: { type: "string" },
            description: { type: "string" },
            price: { type: "number" },
            categoryId: { type: "integer" },
          },
          required: ["title", "description", "price", "categoryId"],
        },
      },
    },
  },
  apis: ["./src/products/products.routes.ts"],
}

const swaggerSpec = swaggerJsdoc(options)
export default swaggerSpec

# Marketplace App

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![AWS](https://img.shields.io/badge/AWS-232F3E?style=for-the-badge&logo=amazon-aws&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

A full-stack marketplace application that enables users to create, browse, and manage product listings, engage in real-time messaging, and maintain a list of favorite products.

- [Demo #1 - Search/Favorites/CRUD operations](https://github.com/user-attachments/assets/3a1c2d92-3895-49c1-87ca-fee48d7d538f)
- [Demo #2 - Messaging feature](https://github.com/user-attachments/assets/a46ce71d-17cc-40f8-805d-f33a87ea8350)

## Features

### Core Functionality

- **Product Management**: CRUD operations with multiple images
- **Advanced Search**: Full-text search across titles and descriptions
- **Favorites**: Save products for later viewing
- **User Profiles**: Public profiles showing user listings
- **Authentication & Authorization**:
  - Secure login via Auth0 with JWT tokens
  - Protected client and server routes
  - Resource ownership validation for CRUD operations
  - Rate limiting to prevent API abuse
- **Real-time Messaging**:
  - Instant chat with Socket.io
  - Message notifications and read receipts
  - Live conversation updates
- **Image Management**:
  - AWS S3 storage with presigned URLs
  - CloudFront CDN for fast delivery
  - Client-side compression
  - Multiple images per product with deletion

## Tech Stack

**Frontend:** React, TypeScript, Tailwind CSS, TanStack Query, React Router, React Hook Form, Zod, Socket.io-client

**Backend:** Node.js, Express, TypeScript, PostgreSQL, Socket.io, Auth0, AWS S3, CloudFront, Zod

**Testing & Dev Tools:** Vite, Vitest, React Testing Library, MSW, Supertest, ESLint, Prettier

## Architecture

### System Architecture

<img src="./server/src/docs/system-architecture.svg" alt="Database Schema" width="800">

### Database Schema

<img src="./server/src/docs/erd.svg" alt="Database Schema" width="800">

## Getting started

### Prerequisites

- Docker & Docker Compose installed
- Auth0 account
- AWS account with S3 & CloudFront

### Setup & Run

```bash
# Clone the repository
git clone https://github.com/samchuu/marketplace-app.git
cd marketplace-app

# Configure .env variables
cp .env.example .env

# Start all services
docker compose up --build -d

# Stop all services
docker compose down
```

Once the services are up and running, you can access:

- **Client:** [http://localhost:5173](http://localhost:5173)
- **Server:** [http://localhost:4000](http://localhost:4000)
- **API Docs:** [http://localhost:4000/api/docs](http://localhost:4000/api/docs)

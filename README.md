# 🚚 Ethio Delivery API

Production-ready backend API service for package routing and shipment tracking in Ethiopia. Built with TypeScript, Node.js, Express, and JWT Authentication.

[![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=flat)](https://expressjs.com/)
[![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=flat&logo=docker&logoColor=white)](https://www.docker.com/)

## Features

- **JWT Authentication:** Secure user registration, logins, and API routes verification.
- **Shipment Management:** Shipment initialization, location transit, status updating, and tracing.
- **Dockerized Ready:** Packaged Docker config for microservices architectures.
- **Request Logger:** Performance metrics measurement and server requests logs.

## Setup & Running

Make sure Node.js is installed locally.

```bash
npm install
npm run dev
```

Or using Docker Compose:

```bash
docker-compose up --build
```

## API Endpoints

### Auth
- `POST /api/v1/auth/register` - Create user account
- `POST /api/v1/auth/login` - Authenticate and get token

### Shipments
- `GET /api/v1/shipments` - Fetch active shipments
- `POST /api/v1/shipments` - Initialize package delivery

## License

MIT License.

[empty file]

# AyurNutri Prototype - API Gateway

This is the API Gateway for the AyurNutri Prototype Backend. It acts as the entry point for all client requests, routing them to the appropriate microservices and handling authentication, request validation, and response aggregation.

## Features

- Centralized routing for backend microservices
- Authentication and authorization
- Request validation
- Error handling

## Tech Stack

- Node.js
- TypeScript
- Express.js

## Folder Structure

```
api-gateway/
├── package.json
├── tsconfig.json
├── src/
│   ├── index.ts              # Entry point
│   ├── config/config.ts      # Configuration
│   ├── controllers/          # Request handlers
│   ├── db/                   # Database connection
│   ├── models/               # Data models
│   ├── utils/                # Utility functions (helpers, middleware, etc.)
│   └── routes/routes.ts      # API routes
## Utils

The `utils` directory contains reusable utility functions and helpers used throughout the API Gateway. This may include custom middleware, error handlers, data validators, and other shared logic to keep your codebase clean and maintainable.
```

## Getting Started

### Prerequisites

- Node.js >= 20.x
- npm >= 8.x

### Installation

```bash
cd api-gateway
npm install
```

### Setup Environment Variable

```bash
cp .env.example .env
```

### Running the Service

```bash
npm run dev
```

or for production:

```bash
npm start
```


## Usage

The API Gateway exposes endpoints for authentication, routing, and aggregation. Refer to the `routes/routes.ts` file for available endpoints.

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

This project is licensed under the MIT License.

## Contact

For questions or support, contact the repository owner or open an issue.

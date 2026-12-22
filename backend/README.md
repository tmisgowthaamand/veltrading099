# Vel Cart & Co - Backend API

Backend API for Vel Cart & Co e-commerce platform built with Node.js, Express, and MongoDB.

## 🏗️ Architecture

```
backend/
├── src/
│   ├── config/          # Configuration files (database, etc.)
│   ├── controllers/     # Request handlers
│   ├── middleware/      # Custom middleware
│   ├── models/          # Mongoose schemas/models
│   ├── routes/          # API route definitions
│   ├── utils/           # Utility functions
│   └── server.js        # Application entry point
├── .env                 # Environment variables (DO NOT commit)
├── .env.example         # Example environment variables
├── .gitignore          # Git ignore rules
└── package.json        # Dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB Atlas account or local MongoDB instance
- npm or yarn package manager

### Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update the values in `.env` with your configuration

4. Start the development server:
```bash
npm run dev
```

The server will start on `http://localhost:5000`

## 📝 Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon (auto-reload)

## 🔌 API Endpoints

### Health Check
- `GET /` - API welcome message
- `GET /api/health` - Health check endpoint

### Test Data (CRUD Operations)
- `GET /api/testdata` - Get all test data
- `GET /api/testdata/:id` - Get single test data by ID
- `POST /api/testdata` - Create new test data
- `PUT /api/testdata/:id` - Update test data
- `DELETE /api/testdata/:id` - Delete test data

## 📦 Testing the API

### Create Test Data
```bash
curl -X POST http://localhost:5000/api/testdata \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Item",
    "description": "This is a test item",
    "value": 100,
    "isActive": true
  }'
```

### Get All Test Data
```bash
curl http://localhost:5000/api/testdata
```

### Get Single Test Data
```bash
curl http://localhost:5000/api/testdata/{id}
```

### Update Test Data
```bash
curl -X PUT http://localhost:5000/api/testdata/{id} \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Test Item",
    "value": 200
  }'
```

### Delete Test Data
```bash
curl -X DELETE http://localhost:5000/api/testdata/{id}
```

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| MONGODB_URI | MongoDB connection string | - |
| DB_NAME | Database name | vel_cart_db |
| PORT | Server port | 5000 |
| NODE_ENV | Environment (development/production) | development |
| CORS_ORIGIN | Allowed CORS origin | http://localhost:3000 |

## 🛠️ Tech Stack

- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **dotenv** - Environment variable management
- **cors** - CORS middleware
- **helmet** - Security headers
- **express-validator** - Request validation

## 📄 License

ISC

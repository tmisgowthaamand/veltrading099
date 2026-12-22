# 🏗️ Backend Architecture & Structure

## 📁 Folder Structure

```
backend/
│
├── src/                          # Source code directory
│   ├── config/                   # Configuration files
│   │   └── database.js          # MongoDB connection setup
│   │
│   ├── controllers/              # Request handlers (business logic)
│   │   └── testDataController.js # CRUD operations for test data
│   │
│   ├── middleware/               # Custom middleware functions
│   │   └── errorHandler.js      # Global error handling
│   │
│   ├── models/                   # Mongoose schemas and models
│   │   └── TestData.js          # Test data schema
│   │
│   ├── routes/                   # API route definitions
│   │   └── testDataRoutes.js    # Test data endpoints
│   │
│   ├── utils/                    # Utility/helper functions
│   │   └── helpers.js           # Common helper functions
│   │
│   └── server.js                 # Express app entry point
│
├── node_modules/                 # Dependencies (auto-generated)
│
├── .env                          # Environment variables (SECRET)
├── .env.example                  # Example environment file
├── .gitignore                    # Git ignore rules
├── package.json                  # Project dependencies & scripts
├── package-lock.json             # Locked dependency versions
│
├── test-connection.js            # MongoDB connection tester
├── README.md                     # Main documentation
├── QUICKSTART.md                 # Quick start guide
├── API_EXAMPLES.md               # API usage examples
└── STRUCTURE.md                  # This file
```

## 🔄 Request Flow

```
Client Request
    ↓
Express Server (server.js)
    ↓
Middleware (CORS, Helmet, JSON Parser, Logger)
    ↓
Routes (testDataRoutes.js)
    ↓
Controller (testDataController.js)
    ↓
Model (TestData.js)
    ↓
MongoDB Database
    ↓
Response ← Controller ← Routes ← Server
    ↓
Client Response
```

## 🧩 Component Breakdown

### 1. **server.js** - Application Entry Point
- Initializes Express app
- Loads environment variables
- Connects to MongoDB
- Configures middleware
- Registers routes
- Starts HTTP server
- Handles graceful shutdown

### 2. **config/database.js** - Database Configuration
- MongoDB connection logic
- Connection string management
- Connection event handlers
- Graceful shutdown handler

### 3. **models/TestData.js** - Data Schema
- Defines data structure
- Validation rules
- Default values
- Indexes for performance
- Custom methods

### 4. **controllers/testDataController.js** - Business Logic
- `getAllTestData()` - Fetch all records
- `getTestDataById()` - Fetch single record
- `createTestData()` - Create new record
- `updateTestData()` - Update existing record
- `deleteTestData()` - Delete record

### 5. **routes/testDataRoutes.js** - API Endpoints
- Maps HTTP methods to controller functions
- Defines URL patterns
- Groups related endpoints

### 6. **middleware/errorHandler.js** - Error Handling
- Global error handler
- 404 not found handler
- Consistent error responses

### 7. **utils/helpers.js** - Utility Functions
- Response formatting
- ObjectId validation
- Pagination helpers
- Common reusable functions

## 🔐 Environment Variables

| Variable | Purpose | Example |
|----------|---------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/` |
| `DB_NAME` | Database name | `vel_cart_db` |
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment mode | `development` or `production` |
| `CORS_ORIGIN` | Allowed CORS origin | `http://localhost:3000` |

## 📊 Database Schema

### TestData Collection

```javascript
{
  _id: ObjectId,              // Auto-generated MongoDB ID
  name: String,               // Required, max 100 chars
  description: String,        // Optional, max 500 chars
  value: Number,              // Default: 0
  isActive: Boolean,          // Default: true
  metadata: Map<String>,      // Key-value pairs
  createdAt: Date,            // Auto-generated
  updatedAt: Date             // Auto-updated
}
```

**Indexes:**
- `name` (ascending)
- `isActive` (ascending)

## 🛣️ API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Welcome message |
| GET | `/api/health` | Health check |
| GET | `/api/testdata` | Get all test data |
| GET | `/api/testdata/:id` | Get single item |
| POST | `/api/testdata` | Create new item |
| PUT | `/api/testdata/:id` | Update item |
| DELETE | `/api/testdata/:id` | Delete item |

## 🔒 Security Features

1. **Helmet.js** - Sets security HTTP headers
2. **CORS** - Configures cross-origin resource sharing
3. **Input Validation** - Mongoose schema validation
4. **Environment Variables** - Sensitive data protection
5. **Error Handling** - Prevents information leakage

## 📈 Scalability Considerations

### Current Setup (Development)
- Single server instance
- Direct MongoDB connection
- Simple error handling

### Production Recommendations
1. Add authentication & authorization
2. Implement rate limiting
3. Add caching layer (Redis)
4. Use load balancer
5. Add logging service (Winston, Morgan)
6. Implement monitoring (PM2, New Relic)
7. Add database connection pooling
8. Implement API versioning
9. Add request validation middleware
10. Set up CI/CD pipeline

## 🚀 Future Enhancements

- [ ] Add authentication (JWT)
- [ ] Implement user management
- [ ] Add product management
- [ ] Create order system
- [ ] Payment gateway integration
- [ ] Image upload functionality
- [ ] Email notifications
- [ ] Search and filtering
- [ ] Pagination support
- [ ] API documentation (Swagger)
- [ ] Unit and integration tests
- [ ] Docker containerization

## 📚 Dependencies

### Production Dependencies
- **express** - Web framework
- **mongoose** - MongoDB ODM
- **dotenv** - Environment variable loader
- **cors** - CORS middleware
- **helmet** - Security headers
- **express-validator** - Input validation

### Development Dependencies
- **nodemon** - Auto-reload during development

## 🔧 NPM Scripts

```json
{
  "start": "node src/server.js",        // Production
  "dev": "nodemon src/server.js"        // Development with auto-reload
}
```

## 💡 Best Practices Implemented

1. ✅ Modular architecture (MVC pattern)
2. ✅ Environment variable management
3. ✅ Error handling middleware
4. ✅ Consistent API response format
5. ✅ Database connection management
6. ✅ Code organization by feature
7. ✅ RESTful API design
8. ✅ Mongoose schema validation
9. ✅ Graceful shutdown handling
10. ✅ Security headers with Helmet

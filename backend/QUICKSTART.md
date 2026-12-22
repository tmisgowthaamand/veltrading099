# 🚀 Quick Start Guide

## Step 1: Install Dependencies

```bash
cd backend
npm install
```

## Step 2: Test MongoDB Connection

```bash
node test-connection.js
```

This will verify that your MongoDB connection is working correctly.

## Step 3: Start the Server

```bash
npm run dev
```

The server will start on `http://localhost:5000`

## Step 4: Test the API

### Option A: Using Browser
Open `http://localhost:5000/api/health` in your browser

### Option B: Using curl

**Create test data:**
```bash
curl -X POST http://localhost:5000/api/testdata \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Sample Product\",\"description\":\"Test description\",\"value\":99,\"isActive\":true}"
```

**Get all test data:**
```bash
curl http://localhost:5000/api/testdata
```

### Option C: Using Postman or Thunder Client

1. Import the endpoints:
   - `GET http://localhost:5000/api/testdata`
   - `POST http://localhost:5000/api/testdata`
   - `GET http://localhost:5000/api/testdata/:id`
   - `PUT http://localhost:5000/api/testdata/:id`
   - `DELETE http://localhost:5000/api/testdata/:id`

2. For POST/PUT requests, use this JSON body:
```json
{
  "name": "Test Product",
  "description": "This is a test product",
  "value": 150,
  "isActive": true
}
```

## 📊 Expected Response Format

All responses follow this structure:

```json
{
  "success": true,
  "message": "Operation completed",
  "data": { ... },
  "count": 10
}
```

## 🔍 Troubleshooting

### Connection Error
- Check if MongoDB URI is correct in `.env`
- Verify your IP address is whitelisted in MongoDB Atlas
- Check internet connection

### Port Already in Use
- Change PORT in `.env` file
- Or stop the process using port 5000

### Module Not Found
- Run `npm install` again
- Delete `node_modules` and `package-lock.json`, then `npm install`

## 📝 Next Steps

1. Add authentication middleware
2. Create product models and routes
3. Add order management
4. Implement user management
5. Add payment integration

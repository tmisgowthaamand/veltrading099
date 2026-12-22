# 📡 API Examples & Testing Guide

## Base URL
```
http://localhost:5000
```

## 1. Health Check Endpoints

### Get API Status
```http
GET /
```

**Response:**
```json
{
  "success": true,
  "message": "Vel Cart & Co API is running",
  "timestamp": "2026-12-02T11:30:00.000Z"
}
```

### Get Health Status
```http
GET /api/health
```

**Response:**
```json
{
  "success": true,
  "status": "healthy",
  "database": "connected",
  "timestamp": "2026-12-02T11:30:00.000Z"
}
```

---

## 2. Test Data CRUD Operations

### Create Test Data
```http
POST /api/testdata
Content-Type: application/json

{
  "name": "Moringa Powder",
  "description": "Organic moringa powder - 100g",
  "value": 150,
  "isActive": true,
  "metadata": {
    "category": "herbs",
    "stock": "50"
  }
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Test data created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Moringa Powder",
    "description": "Organic moringa powder - 100g",
    "value": 150,
    "isActive": true,
    "metadata": {
      "category": "herbs",
      "stock": "50"
    },
    "createdAt": "2026-12-02T11:30:00.000Z",
    "updatedAt": "2026-12-02T11:30:00.000Z"
  }
}
```

### Get All Test Data
```http
GET /api/testdata
```

**Success Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Moringa Powder",
      "description": "Organic moringa powder - 100g",
      "value": 150,
      "isActive": true,
      "createdAt": "2026-12-02T11:30:00.000Z",
      "updatedAt": "2026-12-02T11:30:00.000Z"
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Ashwagandha",
      "description": "Pure ashwagandha root powder",
      "value": 200,
      "isActive": true,
      "createdAt": "2026-12-02T11:25:00.000Z",
      "updatedAt": "2026-12-02T11:25:00.000Z"
    }
  ]
}
```

### Get Single Test Data
```http
GET /api/testdata/:id
```

**Example:**
```http
GET /api/testdata/507f1f77bcf86cd799439011
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Moringa Powder",
    "description": "Organic moringa powder - 100g",
    "value": 150,
    "isActive": true,
    "createdAt": "2026-12-02T11:30:00.000Z",
    "updatedAt": "2026-12-02T11:30:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Test data not found"
}
```

### Update Test Data
```http
PUT /api/testdata/:id
Content-Type: application/json

{
  "name": "Moringa Powder - Premium",
  "value": 180,
  "description": "Organic moringa powder - 100g (Premium Quality)"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Test data updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Moringa Powder - Premium",
    "description": "Organic moringa powder - 100g (Premium Quality)",
    "value": 180,
    "isActive": true,
    "createdAt": "2026-12-02T11:30:00.000Z",
    "updatedAt": "2026-12-02T11:35:00.000Z"
  }
}
```

### Delete Test Data
```http
DELETE /api/testdata/:id
```

**Example:**
```http
DELETE /api/testdata/507f1f77bcf86cd799439011
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Test data deleted successfully",
  "data": {}
}
```

---

## 3. PowerShell/CMD Examples

### Create Data
```powershell
$body = @{
    name = "Test Product"
    description = "Description here"
    value = 100
    isActive = $true
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/testdata" -Method Post -Body $body -ContentType "application/json"
```

### Get All Data
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/testdata" -Method Get
```

### Update Data
```powershell
$body = @{
    name = "Updated Product"
    value = 200
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/testdata/YOUR_ID_HERE" -Method Put -Body $body -ContentType "application/json"
```

### Delete Data
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/testdata/YOUR_ID_HERE" -Method Delete
```

---

## 4. Error Responses

### Validation Error (400)
```json
{
  "success": false,
  "message": "Error creating test data",
  "error": "TestData validation failed: name: Name is required"
}
```

### Not Found (404)
```json
{
  "success": false,
  "message": "Not Found - /api/invalid-route"
}
```

### Server Error (500)
```json
{
  "success": false,
  "message": "Internal server error",
  "error": "Error details here"
}
```

---

## 5. Testing Tools

### Recommended Tools:
- **Thunder Client** (VS Code Extension)
- **Postman**
- **Insomnia**
- **curl** (Command line)
- **PowerShell Invoke-RestMethod**

### Browser Testing:
- GET requests can be tested directly in browser:
  - `http://localhost:5000/`
  - `http://localhost:5000/api/health`
  - `http://localhost:5000/api/testdata`

# 👥 Users API Documentation

## ✅ Test Data Successfully Added!

**5 test users have been stored in MongoDB:**

1. **Rajesh Kumar** - 9876543210 - Anna Nagar, Chennai (600040) - UPI
2. **Priya Sharma** - 9988776655 - T Nagar, Chennai (600017) - Card
3. **Arun Prakash** - 9123456789 - Velachery, Chennai (600042) - Cash
4. **Lakshmi Devi** - 9445566778 - Adyar, Chennai (600020) - UPI
5. **Suresh Babu** - 9876512345 - Mylapore, Chennai (600004) - Card

---

## 📡 API Endpoints

### Base URL: `http://localhost:8080/api/users`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get single user by ID |
| POST | `/api/users` | Create new user |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |
| GET | `/api/users/payment/:method` | Get users by payment method (cash/card/upi) |
| GET | `/api/users/pincode/:pincode` | Get users by pincode |

---

## 📝 Usage Examples

### 1. Get All Users
```powershell
Invoke-RestMethod -Uri "http://localhost:8080/api/users" -Method Get
```

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "6b0fb65069325f5ce5ac88eb",
      "name": "Rajesh Kumar",
      "phoneNumber": "9876543210",
      "location": "Anna Nagar, Chennai",
      "pincode": "600040",
      "paymentMethod": "upi",
      "isActive": true,
      "createdAt": "2026-12-02T06:10:24.000Z",
      "updatedAt": "2026-12-02T06:10:24.000Z"
    },
    // ... more users
  ]
}
```

### 2. Get Single User by ID
```powershell
Invoke-RestMethod -Uri "http://localhost:8080/api/users/6b0fb65069325f5ce5ac88eb" -Method Get
```

### 3. Create New User
```powershell
$body = @{
    name = "Meena Kumari"
    phoneNumber = "9876123456"
    location = "Tambaram, Chennai"
    pincode = "600045"
    paymentMethod = "upi"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8080/api/users" -Method Post -Body $body -ContentType "application/json"
```

### 4. Update User
```powershell
$body = @{
    location = "New Location, Chennai"
    paymentMethod = "card"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8080/api/users/6b0fb65069325f5ce5ac88eb" -Method Put -Body $body -ContentType "application/json"
```

### 5. Delete User
```powershell
Invoke-RestMethod -Uri "http://localhost:8080/api/users/6b0fb65069325f5ce5ac88eb" -Method Delete
```

### 6. Get Users by Payment Method
```powershell
# Get all UPI users
Invoke-RestMethod -Uri "http://localhost:8080/api/users/payment/upi" -Method Get

# Get all Card users
Invoke-RestMethod -Uri "http://localhost:8080/api/users/payment/card" -Method Get

# Get all Cash users
Invoke-RestMethod -Uri "http://localhost:8080/api/users/payment/cash" -Method Get
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "paymentMethod": "upi",
  "data": [
    {
      "_id": "6b0fb65069325f5ce5ac88eb",
      "name": "Rajesh Kumar",
      "phoneNumber": "9876543210",
      "location": "Anna Nagar, Chennai",
      "pincode": "600040",
      "paymentMethod": "upi",
      "isActive": true
    },
    {
      "_id": "6b0fb65069325f5ce5ac88ee",
      "name": "Lakshmi Devi",
      "phoneNumber": "9445566778",
      "location": "Adyar, Chennai",
      "pincode": "600020",
      "paymentMethod": "upi",
      "isActive": true
    }
  ]
}
```

### 7. Get Users by Pincode
```powershell
Invoke-RestMethod -Uri "http://localhost:8080/api/users/pincode/600040" -Method Get
```

**Response:**
```json
{
  "success": true,
  "count": 1,
  "pincode": "600040",
  "data": [
    {
      "_id": "6b0fb65069325f5ce5ac88eb",
      "name": "Rajesh Kumar",
      "phoneNumber": "9876543210",
      "location": "Anna Nagar, Chennai",
      "pincode": "600040",
      "paymentMethod": "upi",
      "isActive": true
    }
  ]
}
```

---

## 🔍 User Data Structure

```javascript
{
  _id: ObjectId,              // Auto-generated MongoDB ID
  name: String,               // Required, max 100 chars
  phoneNumber: String,        // Required, 10 digits
  location: String,           // Required
  pincode: String,            // Required, 6 digits
  paymentMethod: String,      // Required, enum: ['cash', 'card', 'upi']
  isActive: Boolean,          // Default: true
  createdAt: Date,            // Auto-generated
  updatedAt: Date             // Auto-updated
}
```

---

## ✅ Validation Rules

- **name**: Required, max 100 characters
- **phoneNumber**: Required, exactly 10 digits (e.g., 9876543210)
- **location**: Required
- **pincode**: Required, exactly 6 digits (e.g., 600040)
- **paymentMethod**: Required, must be one of: `cash`, `card`, or `upi`
- **isActive**: Optional, defaults to `true`

---

## 🧪 Testing in Browser

You can test GET requests directly in your browser:
- View all users: `http://localhost:8080/api/users`
- View UPI users: `http://localhost:8080/api/users/payment/upi`
- View users by pincode: `http://localhost:8080/api/users/pincode/600040`

---

## 📊 Current Test Data Summary

| Payment Method | Count |
|----------------|-------|
| UPI | 2 users |
| Card | 2 users |
| Cash | 1 user |
| **Total** | **5 users** |

### By Location
- Anna Nagar (600040)
- T Nagar (600017)
- Velachery (600042)
- Adyar (600020)
- Mylapore (600004)

---

## 🚀 Starting the Server

```powershell
cd backend
npm run dev
```

Server will be available at: **http://localhost:8080**

---

## 🔄 Re-seeding Data

If you need to add the test users again:

```powershell
cd backend
node seed-users.js
```

This will clear existing users and add the 5 test users again.

---

## 💡 Tips

1. Use Thunder Client (VS Code extension) for easy API testing
2. All responses follow the same format with `success`, `message`, and `data` fields
3. Errors include descriptive messages for validation failures
4. MongoDB IDs are automatically generated
5. Timestamps (createdAt, updatedAt) are automatically managed

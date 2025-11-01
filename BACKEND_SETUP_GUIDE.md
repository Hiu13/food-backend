# 🔧 HƯỚNG DẪN SETUP BACKEND CHO FOODLY APP

## 📋 **TỔNG QUAN KIẾN TRÚC**

Backend sử dụng **Microservices Architecture** với 5 services:

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   API Gateway   │    │  Auth Service   │    │  Food Service   │
│   Port: 5000    │◄──►│   Port: 5001    │    │   Port: 5002    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│ Order Service   │    │ Rating Service  │    │   Database      │
│   Port: 5003    │    │   Port: 5004    │    │   (MongoDB)     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 **CÁCH KHỞI ĐỘNG BACKEND**

### **Phương án 1: Docker Compose (Khuyến nghị)**

```bash
# 1. Khởi động tất cả services
docker-compose up --build

# 2. Kiểm tra services đang chạy
docker-compose ps

# 3. Xem logs của tất cả services
docker-compose logs -f

# 4. Xem logs của service cụ thể
docker-compose logs -f auth-service
```

### **Phương án 2: Chạy từng service riêng**

```bash
# 1. Khởi động MongoDB
mongod --dbpath ./data/db

# 2. Khởi động từng service (terminal riêng)
cd auth-service && npm install && npm start
cd food-service && npm install && npm start  
cd order-service && npm install && npm start
cd rating-service && npm install && npm start
cd api-gateway && npm install && npm start
```

## 🔧 **CẤU HÌNH CORS CHO WEB**

### **API Gateway (Port 5000) - CORS Config:**

```javascript
// api-gateway/server.js
const cors = require('cors');

app.use(cors({
  origin: [
    'http://localhost:3000',  // React development server
    'http://localhost:8080',  // Vue development server
    'http://localhost:5000',  // API Gateway itself
    'http://localhost:3001',  // Next.js development server
    'http://127.0.0.1:3000',  // Alternative localhost
    'http://127.0.0.1:8080'   // Alternative localhost
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));
```

### **Từng Service - CORS Config:**

```javascript
// Trong mỗi service (auth, food, order, rating)
app.use(cors({
  origin: '*', // Cho phép tất cả origins trong development
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));
```

## 📡 **API ENDPOINTS CẦN IMPLEMENT**

### **1. Auth Service (Port 5001)**

```javascript
// POST /api/auth/register
{
  "username": "string",
  "email": "string", 
  "password": "string"
}

// POST /api/auth/login  
{
  "email": "string",
  "password": "string"
}

// GET /api/user (với Bearer token)
// GET /api/user/verify/{otp}
// GET /api/user/verify_phone/{phone}
```

### **2. Food Service (Port 5002)**

```javascript
// GET /api/foods
// GET /api/foods/{id}
// GET /api/foods/search/{search_term}
// GET /api/foods/restaurant-foods/{restaurant_id}
// GET /api/foods/{category}/{code}
// GET /api/foods/recommendation/{code}
// POST /api/foods (với vendor token)

// GET /api/category
// GET /api/category/random
// POST /api/category

// GET /api/restaurant/{code}
// GET /api/restaurant/all/{code}
// GET /api/restaurant/byId/{id}
// POST /api/restaurant
```

### **3. Order Service (Port 5003)**

```javascript
// GET /api/cart (với Bearer token)
// POST /api/cart
{
  "productId": "string",
  "quantity": "number"
}

// GET /api/cart/decrement/{product_id}
// DELETE /api/cart/{item_id}
// GET /api/cart/count

// POST /api/order
{
  "items": [
    {
      "productId": "string",
      "quantity": "number",
      "price": "number"
    }
  ],
  "totalAmount": "number",
  "deliveryAddress": "string"
}

// GET /api/order
```

### **4. Rating Service (Port 5004)**

```javascript
// POST /api/rating
{
  "productId": "string",
  "rating": "number",
  "comment": "string"
}

// GET /api/rating
```

## 🗄️ **DATABASE SCHEMAS**

### **User Schema:**
```javascript
{
  _id: ObjectId,
  username: String,
  email: String,
  password: String (hashed),
  phone: String,
  isVerified: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### **Food Schema:**
```javascript
{
  _id: ObjectId,
  name: String,
  price: Number,
  description: String,
  category: String,
  restaurant: ObjectId,
  image: String,
  createdAt: Date
}
```

### **Restaurant Schema:**
```javascript
{
  _id: ObjectId,
  name: String,
  address: String,
  phone: String,
  description: String,
  code: String,
  createdAt: Date
}
```

### **Cart Schema:**
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  productId: ObjectId,
  quantity: Number,
  createdAt: Date
}
```

### **Order Schema:**
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  items: [{
    productId: ObjectId,
    quantity: Number,
    price: Number
  }],
  totalAmount: Number,
  deliveryAddress: String,
  status: String,
  createdAt: Date
}
```

## 🔐 **AUTHENTICATION & JWT**

### **JWT Configuration:**
```javascript
// Trong auth-service
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key';

// Tạo token
const token = jwt.sign(
  { userId: user._id, email: user.email },
  JWT_SECRET,
  { expiresIn: '24h' }
);

// Verify token middleware
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};
```

## 🧪 **TEST BACKEND**

### **1. Test API Gateway:**
```bash
curl http://localhost:5000
```

### **2. Test Auth Service:**
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@test.com","password":"123456"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123456"}'
```

### **3. Test Food Service:**
```bash
curl http://localhost:5000/api/foods
curl http://localhost:5000/api/category/random
```

### **4. Test Order Service:**
```bash
curl http://localhost:5000/api/cart \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### **5. Test Rating Service:**
```bash
curl http://localhost:5000/api/rating \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## ⚠️ **LƯU Ý QUAN TRỌNG**

1. **CORS:** Phải config CORS cho tất cả services
2. **Environment Variables:** Sử dụng .env files
3. **Database:** Đảm bảo MongoDB đang chạy
4. **Ports:** Không được conflict với services khác
5. **Error Handling:** Implement proper error responses
6. **Validation:** Validate input data
7. **Security:** Hash passwords, validate JWT tokens

## 🚨 **TROUBLESHOOTING**

### **Lỗi thường gặp:**

1. **Connection Refused:** Service chưa chạy
2. **CORS Error:** Chưa config CORS
3. **Database Error:** MongoDB chưa kết nối
4. **JWT Error:** Token không hợp lệ
5. **Port Conflict:** Port đã được sử dụng

### **Debug Commands:**
```bash
# Kiểm tra ports đang sử dụng
netstat -an | findstr :5000
netstat -an | findstr :5001
netstat -an | findstr :5002
netstat -an | findstr :5003
netstat -an | findstr :5004

# Kiểm tra MongoDB
mongo --eval "db.adminCommand('ismaster')"

# Test từng service
curl http://localhost:5001
curl http://localhost:5002
curl http://localhost:5003
curl http://localhost:5004
```

## 📝 **ENVIRONMENT VARIABLES**

### **API Gateway (.env):**
```
PORT=5000
NODE_ENV=development
AUTH_SERVICE_URL=http://auth-service:5001
FOOD_SERVICE_URL=http://food-service:5002
ORDER_SERVICE_URL=http://order-service:5003
RATING_SERVICE_URL=http://rating-service:5004
CORS_ORIGINS=http://localhost:3000,http://localhost:8080,http://localhost:5000,http://localhost:3001
```

### **Auth Service (.env):**
```
PORT=5001
NODE_ENV=development
MONGODB_URI=mongodb://mongo:27017/foodly
JWT_SECRET=your_jwt_secret_key_foodly_2024
JWT_EXPIRES_IN=24h
CORS_ORIGIN=*
```

### **Food Service (.env):**
```
PORT=5002
NODE_ENV=development
MONGODB_URI=mongodb://mongo:27017/foodly
CORS_ORIGIN=*
```

### **Order Service (.env):**
```
PORT=5003
NODE_ENV=development
MONGODB_URI=mongodb://mongo:27017/foodly
CORS_ORIGIN=*
```

### **Rating Service (.env):**
```
PORT=5004
NODE_ENV=development
MONGODB_URI=mongodb://mongo:27017/foodly
CORS_ORIGIN=*
```

## 🎯 **KẾT LUẬN**

Backend đã được cấu hình hoàn chỉnh với:
- ✅ Microservices architecture
- ✅ Docker containerization
- ✅ CORS configuration
- ✅ Environment variables
- ✅ Database connection
- ✅ JWT authentication
- ✅ API Gateway routing

Bạn có thể bắt đầu phát triển frontend và kết nối với backend thông qua API Gateway tại `http://localhost:5000`!

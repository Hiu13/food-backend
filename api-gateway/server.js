import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import cors from "cors";

const app = express();

// ===== Cho phép CORS =====
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// ===== Định tuyến đến từng service =====

// 🔐 Auth service
app.use("/api/auth", createProxyMiddleware({
  target: "http://auth-service:5001",
  changeOrigin: true,
}));

app.use("/api/user", createProxyMiddleware({
  target: "http://auth-service:5001",
  changeOrigin: true,
}));

// 🍔 Food service
app.use("/api/foods", createProxyMiddleware({
  target: "http://food-service:5002",
  changeOrigin: true
}));

// 📂 Category (cũng nằm trong food-service)
app.use("/api/category", createProxyMiddleware({
  target: "http://food-service:5002",
  changeOrigin: true
}));

// 📦 Order service
app.use("/api/order", createProxyMiddleware({
  target: "http://order-service:5003",
  changeOrigin: true
}));

// ⭐ Rating service
app.use("/api/rating", createProxyMiddleware({
  target: "http://rating-service:5004",
  changeOrigin: true
}));

// 🏪 Restaurant service (cũng nằm trong food-service)
app.use("/api/restaurant", createProxyMiddleware({
  target: "http://food-service:5002",
  changeOrigin: true
}));

// 🛒 Cart service (cũng nằm trong order-service)
app.use("/api/cart", createProxyMiddleware({
  target: "http://order-service:5003",
  changeOrigin: true
}));

// ===== Cổng chính =====
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ API Gateway running on http://localhost:${PORT}`);
});

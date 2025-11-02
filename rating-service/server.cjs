const express = require("express");
const dotenv = require("dotenv");
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const cors = require("cors");

dotenv.config();
const app = express();

// ===== CORS =====
app.use(cors({
  origin: '*', // Cho phép tất cả origins trong development
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"]
}));

app.use(express.json());

// ===== Dynamic import routes =====
const routesDir = path.join(process.cwd(), "backend_foodly-master/routes");
console.log('Checking routesDir:', routesDir);

if (fs.existsSync(routesDir)) {
  const files = fs.readdirSync(routesDir);
  for (const f of files) {
    console.log('Checking file:', f);
    if (f.endsWith(".js")) {
      const route = require(path.join(routesDir, f)); // CommonJS require
      const r = route.default || route.router || route;
      if (r && r.stack) {
        const routeName = f.replace(".js", "").replace("index", "");
        const mount = routeName ? `/api/${routeName}` : "/api";
        app.use(mount, r);
        console.log('Mounting route:', f, '->', mount);
      }
    }
  }
}

// ===== MongoDB connection =====
const mongoUser = "FoodGo";
const mongoPass = encodeURIComponent("123");
const mongoDbName = "foodgo";

const mongoUri = `mongodb+srv://${mongoUser}:${mongoPass}@foodgo.ataw2nm.mongodb.net/${mongoDbName}?retryWrites=true&w=majority`;

mongoose
  .connect(mongoUri)
  .then(() => console.log("✅ rating-service: Mongo connected"))
  .catch((err) => console.warn("❌ auth-service: Mongo connect failed:", err.message));

// ===== Test route =====
const PORT = 5004;
app.get("/", (req, res) => res.json({ service: "auth-service", status: "ok" }));

// ===== Start server =====
app.listen(PORT, "0.0.0.0", () => console.log(`🚀 Service auth-service listening on port ${PORT}`));

import express from "express";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import cors from "cors";

dotenv.config();
const app = express();

app.use(cors({
  origin: '*', // Cho phép tất cả origins trong development
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"]
}));

app.use(express.json()); 
const routesDir = path.join(process.cwd(), "routes");
if (fs.existsSync(routesDir)) {
  const files = fs.readdirSync(routesDir);
  for (const f of files) {
    if (f.endsWith(".js")) {
      const route = await import(path.join(routesDir, f));
      const r = route.default || route.router || route;
      if (r && r.stack) {
         const routeName = f.replace(".js", "").replace("index", "");
        const mount = routeName ? `/api/${routeName}` : "/api";
        app.use(mount, r);
      }
    }
  }
}

// ======== Kết nối MongoDB Atlas =========
const mongoUser = "FoodGo";
const mongoPass = encodeURIComponent("123"); 
const mongoDbName = "FoodGo";

const mongoUri = `mongodb+srv://${mongoUser}:${mongoPass}@foodgo.ataw2nm.mongodb.net/${mongoDbName}?retryWrites=true&w=majority`;

mongoose
  .connect(mongoUri)
  .then(() => console.log("✅ auth-service: Mongo connected"))
  .catch((err) => console.warn("❌ auth-service: Mongo connect failed:", err.message));

// ======== Route test =========
const PORT = process.env.PORT || 5001;
app.get("/", (req, res) => res.json({ service: "auth-service", status: "ok" }));

// ======== Start server =========
app.listen(PORT, "0.0.0.0",() => console.log(`🚀 Service auth-service listening on port ${PORT}`));

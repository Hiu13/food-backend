/**
 * File: server.js (ở thư mục gốc)
 * Chức năng: Tự động khởi động tất cả microservice con song song
 */

import { spawn } from "child_process";
import path from "path";
import fs from "fs";

const services = [
  "api-gateway",
  "auth-service",
  "food-service",
  "order-service",
  "rating-service",
];

const colors = [
  "\x1b[32m", // xanh lá
  "\x1b[36m", // xanh dương nhạt
  "\x1b[33m", // vàng
  "\x1b[35m", // tím
  "\x1b[34m", // xanh dương
];
const reset = "\x1b[0m";

console.log("🚀 Starting all Foodly microservices...\n");

services.forEach((service, index) => {
  const servicePath = path.join(process.cwd(), service);
  const color = colors[index % colors.length];

  if (!fs.existsSync(servicePath)) {
    console.warn(`⚠️  Service folder not found: ${service}`);
    return;
  }

  console.log(`${color}🔹 Launching ${service}...${reset}`);

  const child = spawn("npm", ["start"], {
    cwd: servicePath,
    stdio: ["pipe", "pipe", "pipe"],
    shell: true,
  });

  child.stdout.on("data", (data) => {
    process.stdout.write(`${color}[${service}] ${data.toString()}${reset}`);
  });

  child.stderr.on("data", (data) => {
    process.stderr.write(`${color}[${service} ERROR] ${data.toString()}${reset}`);
  });

  child.on("close", (code) => {
    console.log(`${color}❌ ${service} exited with code ${code}${reset}`);
  });
});

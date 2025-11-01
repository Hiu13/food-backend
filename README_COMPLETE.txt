This is an enhanced microservices scaffold generated from your original project.
It preserves your original code files and adds service bootstraps, Dockerfiles,
package.json with dependencies, and a docker-compose.yml including MongoDB, Zookeeper and Kafka.

How to run (development):
1. Inspect each service folder and ensure your original route files are present under ./routes and models under ./models.
2. From each service folder, you can run:
   npm install
   node server.js
3. Or run the full stack with Docker (recommended):
   docker compose up --build
   Services will be accessible on:
     API Gateway: http://localhost:5000
     Auth Service: http://localhost:5001
     Food Service: http://localhost:5002
     Order Service: http://localhost:5003
     Rating Service: http://localhost:5004

Notes:
- Each service connects to MongoDB at mongodb://mongo:27017/<service-name> by default.
- Kafka is available at kafka:9092 inside the Docker network.
- The server.js auto-loads route files from ./routes if they export an Express router.
- If your original project used different filenames or patterns, move those files into the appropriate service's ./routes or ./controllers folders.

FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

# Environment variables
ENV PORT=5001 \
    SECRET="your_super_secret_key_here_should_be_long_and_secure" \
    JWT_SECRET="your_jwt_secret_key_here_should_be_long_and_secure" \
    AUTH_EMAIL="hieunt1372005@gmail.com" \
    AUTH_PASSWORD="mxgw vahl sxnq enwk"

EXPOSE 5001

CMD ["node", "server.cjs"]

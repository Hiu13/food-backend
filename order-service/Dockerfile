FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
ENV PORT=5003 \
    JWT_SECRET="your_jwt_secret_key_here_should_be_long_and_secure"
EXPOSE 5003
CMD ["node","server.cjs"]

# Stage 1: build TypeScript
FROM node:24-alpine AS builder

WORKDIR /app

# Copy package.json and package-lock.json first to cache installs
COPY package*.json ./

# Install deps
RUN npm install

# Copy the rest of the source code
COPY . .

# Build TypeScript
RUN npm run build

# Stage 2: production image
FROM node:24-alpine

WORKDIR /app

# Copy package.json & node_modules (prod only)
COPY package*.json ./
RUN npm install --omit=dev

# Copy compiled files from builder
COPY --from=builder /app/dist ./dist

# Expose port
EXPOSE 4000

# Start server
CMD ["node", "dist/index.js"]

# ---------- Builder ----------
FROM node:18 AS builder

# Set working dir
WORKDIR /usr/src/app

# Copy package files first for caching
COPY package*.json ./

# Install ALL deps (dev + prod)
RUN npm ci

# Copy source code
COPY tsconfig*.json ./
COPY src ./src

# Build TypeScript -> dist
RUN npm run build

# ---------- Runner ----------
FROM node:18-alpine AS runner

WORKDIR /usr/src/app

# Copy only package files
COPY package*.json ./

# Install production-only deps
RUN npm ci --only=production

# Copy compiled JS from builder
COPY --from=builder /usr/src/app/dist ./dist

# Expose app port
EXPOSE 3001

# Run app
CMD ["node", "dist/index.js"]

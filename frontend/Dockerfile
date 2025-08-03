# Startup Stack Frontend - Next.js 14
# Replicates the volume-mounted server environment for local development
FROM node:18-alpine

WORKDIR /app

# Install curl for health checks
RUN apk add --no-cache curl

# Copy package files first for better Docker layer caching
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Expose port
EXPOSE 3000

# Development command (matches server volume-mount setup)
CMD ["npm", "run", "dev"]

# Health check for Next.js development server
HEALTHCHECK --interval=30s --timeout=10s --start-period=60s --retries=3 \
  CMD curl -f http://localhost:3000/ || exit 1
 
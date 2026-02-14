# Build Frontend
FROM node:18-alpine as frontend-build
WORKDIR /app/client
COPY client/package*.json ./
RUN npm install
COPY client/ ./
RUN npm run build

# Setup Backend & Serve Frontend
FROM node:18-slim
# Install Chromium for Puppeteer
RUN apt-get update && apt-get install -y chromium dumb-init \
    && rm -rf /var/lib/apt/lists/*

ENV PUPPETEER_SKIP_DOWNLOAD=true
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium


WORKDIR /app
COPY server/package*.json ./server/
WORKDIR /app/server
RUN npm install
COPY server/ ./

# Copy built frontend assets
COPY --from=frontend-build /app/client/dist ./public

# Expose port
EXPOSE 3000

# Start command
# Start command
ENTRYPOINT ["dumb-init", "--"]
CMD ["sh", "-c", "npx prisma migrate deploy && node index.js"]

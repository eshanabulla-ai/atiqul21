#!/bin/bash

# WhatsApp Scheduler Deployment Script

echo "🚀 Starting Deployment..."

# 1. Pull latest changes (if git is used)
if [ -d ".git" ]; then
  echo "📥 Pulling latest changes from Git..."
  git pull
fi

# 2. Build and Start Containers
echo "🐳 Building and Starting Docker Containers..."
docker-compose up -d --build

# 3. Cleanup unused images
echo "wm Cleaning up old images..."
docker image prune -f

echo "✅ Deployment Complete! App running on port 3000."

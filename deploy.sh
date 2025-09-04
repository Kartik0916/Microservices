#!/bin/bash
set -e

echo "Pulling latest code..."
git pull origin main

echo "Building and starting services..."
docker-compose down
docker-compose up -d --build

echo "Deployment successful!"
docker ps


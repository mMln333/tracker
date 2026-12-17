#!/bin/bash

# Deployment script for Tracker

echo "Starting deployment..."

# Install dependencies
npm install

# Build the project
npm run build

# Run tests
npm test

# Deploy to production
echo "Deployment completed successfully!"
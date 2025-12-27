#!/bin/bash
# Build script for Render deployment

echo "Installing root dependencies..."
npm install

echo "Installing backend dependencies..."
cd backend
npm install
cd ..

echo "Installing client dependencies..."
cd client
npm install
echo "Building client..."
npm run build
cd ..

echo "Build complete!"


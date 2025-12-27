#!/bin/bash
set -e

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


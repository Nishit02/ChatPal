FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY ../client/package*.json ../client/

# Install dependencies
RUN npm install
RUN cd ../client && npm install && npm run build

# Copy application files
COPY . .

# Expose port
EXPOSE 5000

# Start server
CMD ["node", "server.js"]



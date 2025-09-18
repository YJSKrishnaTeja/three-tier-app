# Use official Node.js 22 image
FROM node:22-alpine

# Set working directory
WORKDIR /usr/src/app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the source code
COPY . .

# Expose backend port
EXPOSE 3500

# Start the backend
CMD ["node", "index.js"]

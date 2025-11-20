# Use official lightweight Node.js image
FROM node:20-slim

# Install qpdf for PDF password removal CLI
RUN apt-get update && apt-get install -y qpdf && rm -rf /var/lib/apt/lists/*

# Create app directory
WORKDIR /app

# Copy package.json and package-lock.json if available
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the app source code
COPY . .

# Expose the port your app runs on
EXPOSE 3000

# Start the server
CMD ["node", "src/server.js"]


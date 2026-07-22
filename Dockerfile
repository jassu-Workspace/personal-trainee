FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies
COPY package.json package-lock.json* ./
RUN npm install

# Copy source code
COPY . .

# Export the Expo project for web
RUN npx expo export -p web

# Use Nginx to serve the static files
FROM nginx:alpine

# Copy the build output from the builder stage
# Expo v50+ outputs web builds to the 'dist' folder by default
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

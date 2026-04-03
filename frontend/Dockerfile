# Stage 1: build
FROM node:20-alpine AS build
WORKDIR /usr/src/app

# Copy package.json and package-lock.json
COPY package*.json ./
RUN npm install

# Copy source code
COPY . .

# Build Vite app
RUN npm run build

# Stage 2: serve with Nginx
FROM nginx:alpine
# Remove default nginx files
RUN rm -rf /usr/share/nginx/html/*

# Copy Vite dist files
COPY --from=build /usr/src/app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

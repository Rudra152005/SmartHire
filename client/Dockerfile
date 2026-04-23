# Build stage
FROM node:22 AS build-stage

WORKDIR /app

# Copy package.json (we intentionally ignore package-lock.json to force a fresh Linux resolution)
COPY package.json ./

# Install dependencies from scratch to ensure correct Linux native bindings
RUN npm install --include=optional

# Copy the rest of the files
COPY . .

# Run the build
RUN npm run build

# Production stage
FROM nginx:stable-alpine AS production-stage

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build-stage /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
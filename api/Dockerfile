FROM node:20-alpine

WORKDIR /usr/src/app

# copy package files
COPY package.json package-lock.json* ./

# install dependencies
RUN npm install --production

# copy source files
COPY src/ ./src
COPY data/ ./data

EXPOSE 4000

# non-root user (optional)
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
USER appuser

ENV NODE_ENV=production
CMD ["node", "src/server.js"]

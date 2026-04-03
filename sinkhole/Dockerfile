FROM node:20-alpine

WORKDIR /usr/src/app

# copy package manifests
COPY package.json package-lock.json* ./

# install dependencies
RUN npm install --production

# copy source files
COPY . .

EXPOSE 5000
CMD ["node", "sink.js"]

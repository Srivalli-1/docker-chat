# Use official Node image
FROM node:18-alpine

WORKDIR /app

# copy package and install first (layer caching)
COPY package.json ./
RUN npm install --production

# copy rest
COPY server.js ./

EXPOSE 4000

CMD ["npm", "start"]

FROM node:18-alpine
WORKDIR /workspace
COPY package.json ./
RUN npm install --production
COPY . .
EXPOSE 8000
CMD ["node", "server.js"]

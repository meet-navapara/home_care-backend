FROM node:18-alpine
WORKDIR /usr/src/app
COPY package.json ./
RUN npm install -g @nestjs/cli && npm install
COPY . .
RUN npm run build
CMD ["node","dist/main.js"]

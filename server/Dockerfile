FROM node:24.13.0-alpine

RUN apk add --no-cache curl

WORKDIR /app

ENV NODE_ENV=development

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 4000
CMD ["npm", "run", "dev"]

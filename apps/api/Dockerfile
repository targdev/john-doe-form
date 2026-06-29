FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY apps/api/package*.json ./apps/api/
COPY packages/shared/package*.json ./packages/shared/

RUN npm install

COPY apps/api ./apps/api
COPY packages/shared ./packages/shared

RUN cd packages/shared && npm run build

WORKDIR /app/apps/api

RUN npm run build

EXPOSE 3001

CMD ["node", "dist/server.js"]
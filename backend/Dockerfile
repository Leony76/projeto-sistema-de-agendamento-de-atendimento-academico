FROM node:24-alpine

WORKDIR /app

COPY backend/package*.json ./backend/
RUN npm install --prefix ./backend

COPY package*.json ./
RUN npm install

COPY tsconfig.json ./tsconfig.json

COPY backend ./backend
COPY shared ./shared

WORKDIR /app/backend

EXPOSE 3333

CMD ["npm", "run", "dev"]

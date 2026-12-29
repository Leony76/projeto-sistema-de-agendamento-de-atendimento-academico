FROM node:24-alpine

WORKDIR /app

COPY frontend/package*.json ./frontend/
RUN npm install --prefix ./frontend

COPY package*.json ./
RUN npm install

COPY tsconfig.json ./tsconfig.json

COPY frontend ./frontend
COPY shared ./shared

WORKDIR /app/frontend

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

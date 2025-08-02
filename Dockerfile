# ---------- Development Stage ----------
FROM node:20 AS development

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

CMD ["npm", "run", "dev"]

# ---------- Production Stage ----------
FROM node:20 AS production

WORKDIR /app

COPY package*.json ./
RUN npm install --only=production

COPY . .

CMD ["npm", "start"]

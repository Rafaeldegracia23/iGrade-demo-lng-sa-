FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:1.27-alpine AS frontend
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80

FROM node:22-alpine AS api
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY tsconfig.json ./
COPY server ./server
EXPOSE 4000
CMD ["npm", "run", "start:server"]

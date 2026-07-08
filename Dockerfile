FROM node:20-alpine

# Argumento para saber qué app construir (api-gateway, usuarios-service, etc.)
ARG APP_NAME
ARG APP_PATH
ENV APP_PATH=${APP_PATH}
ENV APP_NAME=${APP_NAME}

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY . .

# Generar cliente de Prisma dependiendo del microservicio (Opcional, en producción se hace antes)
# RUN npx prisma generate --schema=prisma-${APP_NAME}/schema.prisma || true

RUN npm run build ${APP_NAME}

CMD ["node", "dist/${APP_PATH}/main"]

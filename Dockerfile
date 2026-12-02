
FROM node:26-alpine AS build

WORKDIR /app
COPY index.html server.js ./
RUN node --check server.js

##etapa de contruccion
FROM node:26-alpine AS production

ENV NODE_ENV=production
WORKDIR /app

COPY --from=build /app/index.html /app/server.js ./

USER node
EXPOSE 3000
##etapa de ejecucion
CMD ["node", "server.js"]

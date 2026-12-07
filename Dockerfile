FROM node:22-alpine

WORKDIR /app

COPY package.json ./
COPY bin ./bin
COPY lib ./lib

ENV NODE_ENV=production

ENTRYPOINT ["node", "/app/bin/cli.mjs", "--stdio"]

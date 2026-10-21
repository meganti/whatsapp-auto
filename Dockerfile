FROM node:22-alpine

# Usado pra recodificar áudios recebidos (encaminhados costumam vir em
# containers/codecs que a OpenAI rejeita) pra um formato confiável antes da
# transcrição — ver transcodeToOgg em src/bot.js.
RUN apk add --no-cache ffmpeg

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY src ./src

# auth_info/ é a sessão do WhatsApp; data/ guarda as configurações editadas pelo
# painel admin. Ambas devem ser montadas como volume (ver docker-compose.yml).
VOLUME ["/app/auth_info", "/app/data"]

EXPOSE 3000

CMD ["node", "src/index.js"]

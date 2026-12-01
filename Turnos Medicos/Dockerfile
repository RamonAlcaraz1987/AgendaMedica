FROM node:22-bookworm-slim

ENV NODE_ENV=production
WORKDIR /app

# Install the versions pinned by package-lock.json.
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Keep application source in the image, without local secrets or node_modules.
COPY --chown=node:node . .
USER node

EXPOSE 3000
CMD ["node", "index.js"]

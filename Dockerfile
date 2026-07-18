# Reproducible runner: the official Playwright image ships all browsers + deps.
FROM mcr.microsoft.com/playwright:v1.48.0-jammy

WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .

CMD ["npx", "playwright", "test"]

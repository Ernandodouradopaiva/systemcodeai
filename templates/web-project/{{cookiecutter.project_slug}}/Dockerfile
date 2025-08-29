# Multi-stage build para otimização
FROM node:18-alpine AS base

# Instalar dependências do sistema
RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    postgresql-client

# Definir diretório de trabalho
WORKDIR /app

# Copiar arquivos de dependências
COPY package*.json ./
COPY backend/package*.json ./backend/
COPY frontend/package*.json ./frontend/

# Instalar dependências do backend
WORKDIR /app/backend
RUN npm ci --only=production

# Instalar dependências do frontend
WORKDIR /app/frontend
RUN npm ci --only=production

# Build do frontend
RUN npm run build

# Voltar para o diretório raiz
WORKDIR /app

# Copiar código fonte
COPY . .

# Expor portas
EXPOSE {{ cookiecutter.backend_port }} {{ cookiecutter.frontend_port }}

# Script de inicialização
COPY scripts/start.sh /start.sh
RUN chmod +x /start.sh

# Comando padrão
CMD ["/start.sh"]

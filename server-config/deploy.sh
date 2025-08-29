#!/bin/bash

# 🚀 Script de Deploy para SystemCodeAI
# Uso: ./deploy.sh [staging|production]

set -e

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configurações
SERVER_HOST="181.215.134.218"
SERVER_USER="root"
DEPLOY_PATH="/var/www/systemcodeai"
STAGING_PATH="/var/www/systemcodeai-staging"
BACKUP_PATH="/var/www/backups"

# Função para log
log() {
    echo -e "${BLUE}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1"
}

# Função para erro
error() {
    echo -e "${RED}[ERRO]${NC} $1"
    exit 1
}

# Função para sucesso
success() {
    echo -e "${GREEN}[SUCESSO]${NC} $1"
}

# Função para aviso
warning() {
    echo -e "${YELLOW}[AVISO]${NC} $1"
}

# Verificar argumentos
if [ $# -eq 0 ]; then
    ENVIRONMENT="production"
else
    ENVIRONMENT="$1"
fi

if [[ "$ENVIRONMENT" != "staging" && "$ENVIRONMENT" != "production" ]]; then
    error "Ambiente deve ser 'staging' ou 'production'"
fi

log "🚀 Iniciando deploy para ambiente: $ENVIRONMENT"

# Definir caminhos baseado no ambiente
if [ "$ENVIRONMENT" = "staging" ]; then
    TARGET_PATH="$STAGING_PATH"
    PORT="3300"
    BACKEND_PORT="5002"
    SERVICE_NAME="systemcodeai-staging"
else
    TARGET_PATH="$DEPLOY_PATH"
    PORT="3300"
    BACKEND_PORT="5002"
    SERVICE_NAME="systemcodeai"
fi

log "📍 Caminho de destino: $TARGET_PATH"
log "🔌 Porta: $PORT"
log "🔧 Serviço: $SERVICE_NAME"

# Conectar ao servidor e executar deploy
log "🔐 Conectando ao servidor $SERVER_HOST..."

ssh -o StrictHostKeyChecking=no $SERVER_USER@$SERVER_HOST << EOF
    set -e
    
    echo "🚀 Iniciando deploy no servidor..."
    
    # Criar diretórios se não existirem
    mkdir -p $TARGET_PATH
    mkdir -p $BACKUP_PATH
    
    # Backup da versão atual
    if [ -d "$TARGET_PATH/current" ]; then
        BACKUP_NAME="backup-\$(date +%Y%m%d-%H%M%S)"
        echo "📦 Criando backup: $BACKUP_NAME"
        cp -r $TARGET_PATH/current $BACKUP_PATH/$BACKUP_NAME
        echo "✅ Backup criado: $BACKUP_PATH/$BACKUP_NAME"
    fi
    
    # Navegar para diretório de destino
    cd $TARGET_PATH
    
    # Extrair nova versão (assumindo que o arquivo tar.gz está lá)
    if [ -f "systemcodeai.tar.gz" ]; then
        echo "📦 Extraindo nova versão..."
        tar -xzf systemcodeai.tar.gz
        mv systemcodeai current
        echo "✅ Nova versão extraída"
    else
        echo "⚠️ Arquivo systemcodeai.tar.gz não encontrado"
        echo "📥 Fazendo clone do repositório..."
        if [ -d "current" ]; then
            rm -rf current
        fi
        git clone https://github.com/Ernandodouradopaiva/systemcodeai.git current
    fi
    
    # Navegar para diretório da aplicação
    cd current
    
    # Instalar dependências
    echo "📦 Instalando dependências..."
    npm ci --production
    
    # Configurar variáveis de ambiente
    echo "⚙️ Configurando variáveis de ambiente..."
    if [ ! -f ".env.local" ]; then
        cp .env.example .env.local 2>/dev/null || echo "NODE_ENV=$ENVIRONMENT" > .env.local
    fi
    
    # Adicionar configurações específicas do ambiente
    echo "NODE_ENV=$ENVIRONMENT" >> .env.local
    echo "PORT=$PORT" >> .env.local
    echo "BACKEND_PORT=$BACKEND_PORT" >> .env.local
    echo "HOST=0.0.0.0" >> .env.local
    
    # Build da aplicação
    echo "🏗️ Fazendo build da aplicação..."
    npm run build
    
    # Configurar PM2
    echo "🔧 Configurando PM2..."
    if command -v pm2 &> /dev/null; then
        # Parar processo existente se estiver rodando
        pm2 stop $SERVICE_NAME 2>/dev/null || true
        pm2 delete $SERVICE_NAME 2>/dev/null || true
        
        # Iniciar nova instância
        pm2 start npm --name "$SERVICE_NAME" -- start
        pm2 save
        pm2 startup
        echo "✅ PM2 configurado e iniciado"
    else
        echo "⚠️ PM2 não encontrado, instalando..."
        npm install -g pm2
        pm2 start npm --name "$SERVICE_NAME" -- start
        pm2 save
        pm2 startup
        echo "✅ PM2 instalado e configurado"
    fi
    
    # Configurar firewall
    echo "🔥 Configurando firewall..."
    ufw allow $PORT/tcp 2>/dev/null || true
    ufw allow $BACKEND_PORT/tcp 2>/dev/null || true
    ufw --force enable 2>/dev/null || true
    
    # Verificar se a aplicação está rodando
    echo "🔍 Verificando status da aplicação..."
    sleep 5
    
    if curl -f http://localhost:$PORT/health 2>/dev/null; then
        echo "✅ Frontend respondendo na porta $PORT"
    else
        echo "⚠️ Frontend não está respondendo, verificando logs..."
        pm2 logs $SERVICE_NAME --lines 10
    fi
    
    # Verificar backend
    if curl -f http://localhost:$BACKEND_PORT/health 2>/dev/null; then
        echo "✅ Backend respondendo na porta $BACKEND_PORT"
    else
        echo "⚠️ Backend não está respondendo na porta $BACKEND_PORT"
    fi
    
    echo "🎉 Deploy concluído com sucesso!"
    echo "🌐 URL: http://$SERVER_HOST:$PORT"
    echo "🔧 Serviço: $SERVICE_NAME"
EOF

if [ $? -eq 0 ]; then
    success "🚀 Deploy para $ENVIRONMENT concluído com sucesso!"
    success "🌐 URL: http://$SERVER_HOST:$PORT"
    success "🔧 Serviço: $SERVICE_NAME"
else
    error "❌ Falha no deploy para $ENVIRONMENT"
fi

log "📋 Deploy finalizado"

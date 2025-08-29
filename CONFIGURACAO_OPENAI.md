# 🚀 **Configuração OpenAI GPT-4 para SystemCodeAI**

## 📋 **Passos para Configurar**

### **1. Obter Chave da API OpenAI**

1. Acesse [platform.openai.com](https://platform.openai.com)
2. Faça login ou crie uma conta
3. Vá para "API Keys" no menu lateral
4. Clique em "Create new secret key"
5. Copie a chave gerada (começa com "sk-")

### **2. Configurar Variáveis de Ambiente**

Crie um arquivo `.env.local` na raiz do projeto com:

```bash
# OpenAI Configuration
OPENAI_API_KEY=sk-sua_chave_aqui
OPENAI_MODEL=gpt-4
OPENAI_MAX_TOKENS=4000
OPENAI_TEMPERATURE=0.7

# System Configuration
SYSTEM_NAME=SystemCodeAI
SYSTEM_VERSION=1.0.0
ENVIRONMENT=development

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000
API_RATE_LIMIT=100
API_TIMEOUT=30000

# Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/systemcodeai
REDIS_URL=redis://localhost:6379

# Security
JWT_SECRET=seu_jwt_secret_super_seguro_aqui
ENCRYPTION_KEY=sua_chave_criptografia_aqui

# Docker Configuration
DOCKER_COMPOSE_PATH=./docker-compose.yml
DOCKER_NETWORK=systemcodeai-network

# Logging
LOG_LEVEL=info
LOG_FILE_PATH=./logs/systemcodeai.log
```

### **3. Testar a Configuração**

1. Inicie o servidor: `npm run dev`
2. Acesse: `http://localhost:3000`
3. Clique em "Começar a Criar"
4. Clique em "Configurar GPT-4" no header
5. Cole sua chave da API
6. Clique em "Testar API OpenAI"

## ⚠️ **Informações Importantes**

- **Segurança**: Nunca compartilhe sua chave da API
- **Custos**: O uso da API OpenAI tem custos associados
- **Limites**: Configure limites de uso na plataforma OpenAI
- **Produção**: Use variáveis de ambiente seguras em produção

## 🔧 **Estrutura de Arquivos Criada**

```
SystemCodeAI/
├── config/
│   └── openai.ts          # Configurações OpenAI
├── services/
│   └── openaiService.ts   # Serviço de integração
├── components/
│   └── OpenAIConfig.tsx   # Componente de configuração
├── app/api/projects/
│   └── generate/
│       └── route.ts       # API route com GPT-4
└── .env.local             # Variáveis de ambiente
```

## 🎯 **Funcionalidades Implementadas**

- ✅ **Análise de Sistemas**: GPT-4 analisa descrições e identifica requisitos
- ✅ **Geração de Código**: Cria código completo para frontend, backend e banco
- ✅ **Chat Assistente**: Conversa interativa para refinar sistemas
- ✅ **Configuração Segura**: Interface para configurar API key
- ✅ **Testes Automáticos**: Validação da integração OpenAI
- ✅ **Logs Detalhados**: Monitoramento de tokens e uso

## 🚀 **Como Usar**

1. **Configure a API**: Use o botão "Configurar GPT-4"
2. **Descreva o Sistema**: Digite o que você quer criar
3. **Gere o Sistema**: Clique em "Gerar Sistema Completo"
4. **Refine com Chat**: Use "Conversar com IA" para ajustes
5. **Execute e Teste**: Use "Executar Sistema" para testar

## 📊 **Exemplo de Uso**

**Descrição**: "Quero um sistema web para gerenciar tarefas com login de usuários, categorias, status de tarefas, sistema de notificações e dashboard administrativo."

**GPT-4 Analisa**:
- Tipo: Sistema de Gerenciamento de Tarefas
- Features: Autenticação, CRUD de tarefas, categorias, notificações, dashboard
- Entidades: Users, Tasks, Categories, Notifications
- Endpoints: /api/auth/*, /api/tasks/*, /api/categories/*
- Componentes: LoginForm, TaskList, CategoryManager, Dashboard

**Resultado**: Sistema completo com React + Node.js + PostgreSQL + Docker

## 🔍 **Troubleshooting**

### **Erro: "OPENAI_API_KEY não configurada"**
- Verifique se o arquivo `.env.local` existe
- Confirme se a variável `OPENAI_API_KEY` está definida
- Reinicie o servidor após alterações

### **Erro: "Falha na análise do sistema"**
- Verifique se sua chave da API é válida
- Confirme se tem créditos na conta OpenAI
- Verifique os logs do servidor

### **Erro: "Rate limit exceeded"**
- Aguarde alguns minutos
- Verifique seu plano OpenAI
- Configure limites de uso na plataforma

## 📞 **Suporte**

Se encontrar problemas:
1. Verifique os logs do terminal
2. Confirme a configuração da API
3. Teste com uma descrição simples
4. Verifique a conectividade com OpenAI

---

**🎉 Agora você tem o SystemCodeAI configurado com GPT-4!**

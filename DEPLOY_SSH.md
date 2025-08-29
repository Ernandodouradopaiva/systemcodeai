# 🚀 **Deploy via SSH - SystemCodeAI**

## 📋 **Visão Geral**

Este guia explica como implantar o SystemCodeAI no seu servidor remoto via SSH, incluindo:

- ✅ **Deploy automático** via GitHub Actions
- ✅ **Configuração do servidor** com Node.js, PM2 e Nginx
- ✅ **Scripts de deploy** para staging e produção
- ✅ **Monitoramento** e logs
- ✅ **Backup automático** das versões

---

## 🔧 **Configuração Necessária**

### **1️⃣ Secrets do GitHub**

Vá para `Settings > Secrets and variables > Actions` e adicione:

```bash
# 🔑 Chave SSH privada para o servidor
SSH_PRIVATE_KEY=-----BEGIN OPENSSH PRIVATE KEY-----
sua_chave_privada_aqui
-----END OPENSSH PRIVATE KEY-----

# 🌐 Configurações do servidor (opcional, já definidas no workflow)
SERVER_HOST=181.215.134.218
SERVER_USER=root
```

### **2️⃣ Gerar Chave SSH**

```bash
# Gerar par de chaves SSH
ssh-keygen -t rsa -b 4096 -C "systemcodeai@github.com"

# Copiar chave pública para o servidor
ssh-copy-id root@181.215.134.218

# Ou adicionar manualmente no servidor
cat ~/.ssh/id_rsa.pub | ssh root@181.215.134.218 "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"
```

---

## 🚀 **Workflows Criados**

### **1️⃣ Deploy via SSH (`deploy-ssh.yml`)**
- **Validação e build** automático
- **Deploy para staging** em Pull Requests
- **Deploy para produção** em push para main/master
- **Configuração automática** do servidor
- **Backup automático** das versões

### **2️⃣ Ambientes Configurados**
- **Staging**: Porta 3300 (frontend), 5002 (backend), Pull Requests
- **Produção**: Porta 3300 (frontend), 5002 (backend), main/master
- **Backup**: `/var/www/backups/`

---

## 🔐 **Configuração do Servidor**

### **1️⃣ Conectar ao Servidor**

```bash
ssh root@181.215.134.218
```

### **2️⃣ Atualizar Sistema**

```bash
apt update && apt upgrade -y
```

### **3️⃣ Instalar Node.js**

```bash
# Instalar Node.js 18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt-get install -y nodejs

# Verificar versão
node --version
npm --version
```

### **4️⃣ Instalar PM2**

```bash
# Instalar PM2 globalmente
npm install -g pm2

# Configurar PM2 para iniciar com o sistema
pm2 startup
pm2 save
```

### **5️⃣ Instalar Nginx**

```bash
# Instalar Nginx
apt install -y nginx

# Configurar site
cp /etc/nginx/sites-available/default /etc/nginx/sites-available/systemcodeai
# Editar configuração conforme server-config/nginx-systemcodeai.conf

# Ativar site
ln -sf /etc/nginx/sites-available/systemcodeai /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx
```

---

## 📁 **Estrutura de Diretórios**

```
/var/www/
├── systemcodeai/           # Produção
│   ├── current/           # Versão atual
│   └── backups/           # Backups automáticos
├── systemcodeai-staging/   # Staging
│   └── current/           # Versão de teste
└── backups/               # Backups gerais
```

---

## 🚀 **Deploy Manual**

### **1️⃣ Usar Script de Deploy**

```bash
# Deploy para produção
./server-config/deploy.sh production

# Deploy para staging
./server-config/deploy.sh staging
```

### **2️⃣ Deploy Manual via SSH**

```bash
# Conectar ao servidor
ssh root@181.215.134.218

# Navegar para diretório
cd /var/www/systemcodeai

# Clone do repositório
git clone https://github.com/Ernandodouradopaiva/systemcodeai.git current

# Instalar dependências
cd current
npm ci --production

# Build da aplicação
npm run build

# Configurar PM2
pm2 start npm --name "systemcodeai" -- start
pm2 save
```

---

## 📊 **Monitoramento**

### **1️⃣ Status da Aplicação**

```bash
# Ver processos PM2
pm2 status
pm2 logs systemcodeai

# Verificar portas
netstat -tlnp | grep :3300
netstat -tlnp | grep :5002

# Testar aplicação
curl http://localhost:3300/health
curl http://localhost:5002/health
```

### **2️⃣ Logs do Sistema**

```bash
# Logs do PM2
pm2 logs systemcodeai --lines 100

# Logs do Nginx
tail -f /var/log/nginx/systemcodeai.access.log
tail -f /var/log/nginx/systemcodeai.error.log

# Logs do sistema
journalctl -u systemcodeai -f
```

---

## 🔒 **Segurança**

### **1️⃣ Firewall**

```bash
# Configurar UFW
ufw allow 22/tcp      # SSH
ufw allow 80/tcp      # HTTP
ufw allow 443/tcp     # HTTPS
ufw allow 3300/tcp    # Frontend
ufw allow 5002/tcp    # Backend
ufw --force enable
```

### **2️⃣ Usuário Não-Root (Recomendado)**

```bash
# Criar usuário para a aplicação
adduser systemcodeai
usermod -aG sudo systemcodeai

# Configurar permissões
chown -R systemcodeai:systemcodeai /var/www/systemcodeai
```

---

## 🔧 **Troubleshooting**

### **❌ Erro: "Permission denied"**
```bash
# Verificar permissões SSH
chmod 600 ~/.ssh/id_rsa
chmod 644 ~/.ssh/id_rsa.pub

# Verificar chave no servidor
cat ~/.ssh/authorized_keys
```

### **❌ Erro: "Port already in use"**
```bash
# Verificar processos nas portas
lsof -i :3300
lsof -i :5002

# Parar processo
pm2 stop systemcodeai
kill -9 <PID>
```

### **❌ Erro: "Build failed"**
```bash
# Verificar Node.js
node --version
npm --version

# Limpar cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

## 📈 **Automação**

### **1️⃣ Deploy Automático**

- **Push para main/master** → Deploy automático para produção
- **Pull Request** → Deploy automático para staging
- **Backup automático** antes de cada deploy

### **2️⃣ Rollback Automático**

```bash
# Rollback para versão anterior
cd /var/www/systemcodeai
rm -rf current
cp -r backups/backup-YYYYMMDD-HHMMSS current
cd current
pm2 restart systemcodeai
```

---

## 🎯 **Próximos Passos**

### **1️⃣ Configurar HTTPS**
- Instalar Certbot
- Configurar certificado SSL
- Redirecionar HTTP para HTTPS

### **2️⃣ Configurar Backup**
- Backup automático para S3/Google Cloud
- Retenção de backups
- Teste de restauração

### **3️⃣ Monitoramento Avançado**
- Prometheus + Grafana
- Alertas automáticos
- Métricas de performance

---

## 📚 **Comandos Úteis**

```bash
# Status da aplicação
pm2 status
pm2 logs systemcodeai

# Reiniciar aplicação
pm2 restart systemcodeai

# Ver logs em tempo real
pm2 logs systemcodeai --lines 50 -f

# Verificar portas
netstat -tlnp | grep :3000

# Testar aplicação
curl -I http://localhost:3000

# Backup manual
cp -r /var/www/systemcodeai/current /var/www/backups/manual-$(date +%Y%m%d-%H%M%S)
```

---

**🎉 Com esta configuração, seu SystemCodeAI estará rodando profissionalmente no servidor!**

**🌐 URLs finais:**
- **Frontend (Produção)**: http://181.215.134.218:3300
- **Backend (Produção)**: http://181.215.134.218:5002
- **Frontend (Staging)**: http://181.215.134.218:3300
- **Backend (Staging)**: http://181.215.134.218:5002

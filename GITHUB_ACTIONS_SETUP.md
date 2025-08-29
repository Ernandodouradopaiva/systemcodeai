# 🚀 **Configuração Completa do GitHub Actions para CI/CD**

## 📋 **Visão Geral**

Este guia explica como configurar uma pipeline completa de CI/CD para o SystemCodeAI usando GitHub Actions, incluindo:

- ✅ **CI/CD Pipeline** - Build, testes e deploy automático
- ✅ **Análise de Segurança** - Verificação de vulnerabilidades
- ✅ **CodeQL** - Análise estática de código
- ✅ **Dependabot** - Atualizações automáticas de dependências
- ✅ **Deploy Automático** - Para Vercel e outros serviços

---

## 🔧 **Workflows Criados**

### **1️⃣ Pipeline Principal (`ci-cd.yml`)**
- **Análise de código** com ESLint e Prettier
- **Testes automatizados** unitários e de integração
- **Build e validação** TypeScript
- **Build Docker** com cache otimizado
- **Deploy automático** para produção

### **2️⃣ Deploy Automático (`deploy.yml`)**
- **Deploy para staging** em Pull Requests
- **Deploy para produção** em push para main/master
- **Validação prévia** antes do deploy
- **Notificações** de sucesso/falha

### **3️⃣ Análise de Segurança (`security.yml`)**
- **Revisão de dependências** automática
- **Auditoria NPM** e Snyk
- **Scan Docker** com Trivy
- **Relatórios semanais** de segurança

### **4️⃣ CodeQL (`codeql.yml`)**
- **Análise estática** de código JavaScript/TypeScript
- **Detecção de vulnerabilidades** automática
- **Relatórios de segurança** detalhados

---

## ⚙️ **Configuração Necessária**

### **1️⃣ Secrets do GitHub**

Vá para `Settings > Secrets and variables > Actions` e adicione:

```bash
# 🔑 Vercel (para deploy)
VERCEL_TOKEN=seu_token_vercel
ORG_ID=seu_org_id_vercel
PROJECT_ID=seu_project_id_vercel

# 🔒 Snyk (para análise de segurança)
SNYK_TOKEN=seu_token_snyk

# 🐳 Docker Hub (opcional)
DOCKER_USERNAME=seu_username_docker
DOCKER_PASSWORD=seu_password_docker
```

### **2️⃣ Obter Token do Vercel**

1. Acesse [vercel.com](https://vercel.com)
2. Vá para `Settings > Tokens`
3. Crie um novo token
4. Copie para `VERCEL_TOKEN`

### **3️⃣ Obter IDs do Vercel**

```bash
# No terminal, execute:
npx vercel --version
vercel login
vercel link
```

---

## 🚀 **Como Funciona**

### **🔄 Fluxo Automático**

1. **Push para main/master** → Trigger pipeline completa
2. **Pull Request** → Deploy para staging
3. **Merge para main** → Deploy para produção
4. **Semanalmente** → Análise de segurança e dependências

### **📊 Jobs Executados**

```mermaid
graph TD
    A[Push/PR] --> B[Validação]
    B --> C[Testes]
    C --> D[Build]
    D --> E[Docker]
    E --> F[Deploy]
    F --> G[Notificação]
    
    H[Schedule] --> I[Segurança]
    H --> J[Dependabot]
```

---

## 🛠️ **Personalização**

### **1️⃣ Modificar Triggers**

```yaml
on:
  push:
    branches: [ main, master, develop ]  # Adicionar branches
  pull_request:
    branches: [ main, master ]           # Configurar PRs
  schedule:
    - cron: '0 2 * * 1'                 # Mudar horário
```

### **2️⃣ Adicionar Novos Jobs**

```yaml
# Exemplo: Job de performance
performance-test:
  name: 🚀 Teste de Performance
  runs-on: ubuntu-latest
  steps:
    - name: 📥 Checkout
      uses: actions/checkout@v4
    - name: 🚀 Lighthouse CI
      run: npm run lighthouse
```

### **3️⃣ Configurar Novos Ambientes**

```yaml
# Exemplo: Ambiente de desenvolvimento
deploy-dev:
  environment: development
  if: github.ref == 'refs/heads/develop'
```

---

## 📈 **Monitoramento e Relatórios**

### **1️⃣ GitHub Actions Dashboard**

- Acesse `Actions` no seu repositório
- Veja histórico de execuções
- Analise logs e erros
- Configure notificações

### **2️⃣ Security Tab**

- **Dependabot alerts** - Vulnerabilidades em dependências
- **Code scanning alerts** - Problemas de segurança no código
- **Secret scanning** - Chaves expostas

### **3️⃣ Insights**

- **Pulse** - Atividade do repositório
- **Contributors** - Quem contribuiu
- **Traffic** - Clones e visualizações

---

## 🔧 **Troubleshooting**

### **❌ Erro: "npm ci failed"**
```bash
# Verificar package-lock.json
rm package-lock.json
npm install
git add package-lock.json
git commit -m "🔧 Atualiza package-lock.json"
```

### **❌ Erro: "Build failed"**
```bash
# Verificar localmente
npm run build
npm run type-check
```

### **❌ Erro: "Deploy failed"**
```bash
# Verificar secrets do Vercel
# Testar deploy manual
npx vercel --prod
```

---

## 🎯 **Próximos Passos**

### **1️⃣ Configurar Secrets**
- Adicione todos os tokens necessários
- Configure permissões de repositório

### **2️⃣ Testar Pipeline**
- Faça um push para testar
- Verifique logs no GitHub Actions

### **3️⃣ Configurar Notificações**
- Slack, Discord ou email
- Status checks obrigatórios

### **4️⃣ Otimizar Performance**
- Cache de dependências
- Jobs paralelos
- Timeouts adequados

---

## 📚 **Recursos Adicionais**

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Vercel GitHub Integration](https://vercel.com/docs/git/vercel-for-github)
- [CodeQL Documentation](https://docs.github.com/en/code-security)
- [Dependabot Documentation](https://docs.github.com/en/code-security/dependabot)

---

**🎉 Com esta configuração, seu SystemCodeAI terá uma pipeline profissional de CI/CD!**

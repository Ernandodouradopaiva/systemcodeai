# 🚀 **Como Rodar o SystemCodeAI Localmente**

## 📋 **Arquivos Básicos Essenciais**

Para que o sistema rode localmente, você precisa dos seguintes arquivos:

### 1. **Arquivos de Configuração (OBRIGATÓRIOS)**
```
✅ package.json          - Dependências e scripts
✅ next.config.js        - Configuração do Next.js
✅ tailwind.config.js    - Configuração do Tailwind CSS
✅ postcss.config.js     - Configuração do PostCSS
✅ tsconfig.json         - Configuração do TypeScript
```

### 2. **Arquivos de Estilo (OBRIGATÓRIOS)**
```
✅ app/globals.css       - Estilos globais da aplicação
```

### 3. **Arquivos de Layout (OBRIGATÓRIOS)**
```
✅ app/layout.tsx        - Layout principal da aplicação
✅ app/page.tsx          - Página inicial
```

### 4. **Componentes (OBRIGATÓRIOS)**
```
✅ components/Header.tsx         - Cabeçalho da aplicação
✅ components/FeatureCard.tsx    - Card de funcionalidade
✅ components/SystemGenerator.tsx # Gerador principal de sistemas
✅ components/ChatInterface.tsx  - Interface de chat interativo com IA
✅ components/LiveSystem.tsx     - Sistema funcional em tempo real
✅ components/CodePreview.tsx    - Visualização do código gerado
```

## 🛠️ **Instalação e Execução**

### **Passo 1: Verificar Pré-requisitos**
```bash
# Verificar versão do Node.js (deve ser 18+)
node --version

# Verificar versão do npm
npm --version
```

### **Passo 2: Instalar Dependências**
```bash
# Instalar todas as dependências
npm install
```

### **Passo 3: Executar o Sistema**
```bash
# Executar em modo de desenvolvimento
npm run dev
```

### **Passo 4: Acessar o Sistema**
```
🌐 Abra seu navegador e acesse: http://localhost:3000
```

## 🔧 **Scripts Disponíveis**

```json
{
  "scripts": {
    "dev": "next dev",           // Desenvolvimento local
    "build": "next build",       // Build para produção
    "start": "next start",       // Executar build de produção
    "lint": "next lint"          // Verificar código
  }
}
```

## 📁 **Estrutura de Arquivos Completa**

```
system-code-ai/
├── 📁 app/                          # Páginas Next.js
│   ├── 📄 globals.css              # Estilos globais
│   ├── 📄 layout.tsx               # Layout principal
│   └── 📄 page.tsx                 # Página inicial
├── 📁 components/                   # Componentes React
│   ├── 📄 Header.tsx               # Cabeçalho
│   ├── 📄 FeatureCard.tsx          # Card de funcionalidade
│   ├── 📄 SystemGenerator.tsx      # Gerador de sistemas
│   ├── 📄 ChatInterface.tsx        # Chat com IA
│   ├── 📄 LiveSystem.tsx           # Sistema funcional
│   └── 📄 CodePreview.tsx          # Preview do código
├── 📄 package.json                  # Dependências
├── 📄 next.config.js                # Config Next.js
├── 📄 tailwind.config.js            # Config Tailwind
├── 📄 postcss.config.js             # Config PostCSS
├── 📄 tsconfig.json                 # Config TypeScript
├── 📄 .eslintrc.json                # Config ESLint
├── 📄 .gitignore                    # Arquivos ignorados
└── 📄 README.md                     # Documentação
```

## 🚨 **Solução de Problemas**

### **Erro: Porta 3300 em uso**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000
kill -9 <PID>
```

### **Erro: Dependências não encontradas**
```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install
```

### **Erro: Next.js não reconhecido**
```bash
# Reinstalar Next.js
npm install next@latest react@latest react-dom@latest
```

### **Erro: TypeScript não reconhecido**
```bash
# Reinstalar TypeScript
npm install typescript @types/react @types/node
```

## 🌟 **Funcionalidades Disponíveis**

### **1. Landing Page**
- ✅ Header responsivo
- ✅ Seção hero com animações
- ✅ Grid de funcionalidades
- ✅ Call-to-action

### **2. Gerador de Sistemas**
- ✅ Input para descrição
- ✅ Análise automática do tipo
- ✅ Geração de componentes
- ✅ Preview em tempo real

### **3. Chat Interativo com IA**
- ✅ Conversa em tempo real
- ✅ Modificação do sistema
- ✅ Preview funcional
- ✅ Customizações automáticas

### **4. Sistemas Funcionais**
- ✅ **E-commerce**: Produtos, carrinho, checkout
- ✅ **Dashboard**: Métricas, gráficos, estatísticas
- ✅ **CMS**: Editor, posts, gestão de conteúdo
- ✅ **Formulários**: Validação, envio
- ✅ **Website**: Landing page responsiva

## 🎯 **Como Testar**

### **Teste 1: Landing Page**
1. Acesse `http://localhost:3000`
2. Verifique se a página carrega
3. Teste responsividade (F12 → Device Toolbar)

### **Teste 2: Gerador de Sistemas**
1. Clique em "Começar a Criar"
2. Digite uma descrição
3. Clique em "Gerar Sistema"
4. Verifique o preview

### **Teste 3: Chat com IA**
1. Digite uma descrição
2. Clique em "Conversar com IA"
3. Faça perguntas como:
   - "Mude para tema azul"
   - "Adicione sistema de chat"
   - "Quero um design corporativo"

### **Teste 4: Download de Código**
1. Vá para a aba "Código"
2. Teste copiar código
3. Teste download de arquivos

## 🔄 **Comandos Úteis**

```bash
# Desenvolvimento
npm run dev              # Servidor de desenvolvimento
npm run build            # Build para produção
npm run start            # Executar build
npm run lint             # Verificar código

# Manutenção
npm install              # Instalar dependências
npm update               # Atualizar dependências
npm audit fix            # Corrigir vulnerabilidades
npm run build --debug    # Build com debug
```

## 📱 **Teste de Responsividade**

### **Breakpoints para Testar**
- 📱 **Mobile**: 375px - 768px
- 📱 **Tablet**: 768px - 1024px
- 💻 **Desktop**: 1024px+

### **Como Testar**
1. Pressione `F12` no navegador
2. Clique no ícone de dispositivo móvel
3. Selecione diferentes resoluções
4. Teste orientação portrait/landscape

## 🚀 **Deploy Local para Produção**

### **Build de Produção**
```bash
# Criar build otimizado
npm run build

# Executar build
npm run start
```

### **Servidor Estático**
```bash
# Instalar servidor estático
npm install -g serve

# Executar na porta 3300
serve -s .next -p 3300
```

## 📊 **Monitoramento**

### **Logs do Sistema**
```bash
# Ver logs em tempo real
npm run dev

# Verificar porta
netstat -an | findstr :3000  # Windows
lsof -i :3000                # Mac/Linux
```

### **Performance**
- ✅ **First Load**: < 2s
- ✅ **Responsividade**: < 100ms
- ✅ **SEO**: Meta tags configuradas
- ✅ **Accessibility**: ARIA labels

## 🎉 **Sistema Funcionando!**

Após seguir todos os passos, você terá:

1. **✅ Sistema rodando localmente**
2. **✅ Chat interativo com IA funcionando**
3. **✅ Sistemas funcionais em tempo real**
4. **✅ Download de código funcionando**
5. **✅ Interface responsiva e moderna**

## 🆘 **Precisa de Ajuda?**

Se encontrar problemas:

1. **Verifique** se todos os arquivos estão presentes
2. **Confirme** se as dependências foram instaladas
3. **Teste** se a porta 3300 está livre
4. **Verifique** se o Node.js é versão 18+
5. **Limpe** cache e reinstale dependências

---

**🎯 SystemCodeAI rodando perfeitamente em sua máquina local! 🚀**

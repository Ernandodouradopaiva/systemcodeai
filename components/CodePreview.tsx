'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Download, Check, FileCode, FileText, Package } from 'lucide-react'

interface CodePreviewProps {
  system: any
}

export default function CodePreview({ system }: CodePreviewProps) {
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js' | 'package'>('html')
  const [copied, setCopied] = useState<string | null>(null)

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(type)
      setTimeout(() => setCopied(null), 2000)
    } catch (err) {
      console.error('Erro ao copiar:', err)
    }
  }

  const downloadFile = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const generateHTML = () => {
    switch (system.type) {
      case 'ecommerce':
        return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Minha Loja Online</title>
    <link href="./styles.css" rel="stylesheet">
</head>
<body>
    <header class="header">
        <nav class="nav">
            <div class="logo">Minha Loja</div>
            <ul class="nav-menu">
                <li><a href="#home">Início</a></li>
                <li><a href="#products">Produtos</a></li>
                <li><a href="#about">Sobre</a></li>
                <li><a href="#contact">Contato</a></li>
            </ul>
            <div class="cart-icon">
                <span class="cart-count">0</span>
                🛒
            </div>
        </nav>
    </header>

    <main>
        <section id="hero" class="hero">
            <h1>Bem-vindo à Nossa Loja</h1>
            <p>Produtos de qualidade com preços incríveis</p>
            <button class="cta-button">Ver Produtos</button>
        </section>

        <section id="products" class="products">
            <h2>Nossos Produtos</h2>
            <div class="product-grid">
                <div class="product-card">
                    <img src="https://via.placeholder.com/300x200" alt="Produto 1">
                    <h3>Produto Premium</h3>
                    <p class="price">R$ 99,90</p>
                    <button class="add-to-cart">Adicionar ao Carrinho</button>
                </div>
                <div class="product-card">
                    <img src="https://via.placeholder.com/300x200" alt="Produto 2">
                    <h3>Solução Avançada</h3>
                    <p class="price">R$ 149,90</p>
                    <button class="add-to-cart">Adicionar ao Carrinho</button>
                </div>
                <div class="product-card">
                    <img src="https://via.placeholder.com/300x200" alt="Produto 3">
                    <h3>Kit Completo</h3>
                    <p class="price">R$ 199,90</p>
                    <button class="add-to-cart">Adicionar ao Carrinho</button>
                </div>
            </div>
        </section>
    </main>

    <footer class="footer">
        <p>&copy; 2024 Minha Loja. Todos os direitos reservados.</p>
    </footer>

    <script src="./script.js"></script>
</body>
</html>`
      
      case 'dashboard':
        return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard Administrativo</title>
    <link href="./styles.css" rel="stylesheet">
</head>
<body>
    <div class="dashboard">
        <aside class="sidebar">
            <div class="logo">Dashboard</div>
            <nav class="sidebar-nav">
                <a href="#overview" class="nav-item active">Visão Geral</a>
                <a href="#analytics" class="nav-item">Analytics</a>
                <a href="#users" class="nav-item">Usuários</a>
                <a href="#settings" class="nav-item">Configurações</a>
            </nav>
        </aside>

        <main class="main-content">
            <header class="dashboard-header">
                <h1>Visão Geral</h1>
                <div class="user-menu">
                    <span>Admin</span>
                    <button class="logout-btn">Sair</button>
                </div>
            </header>

            <div class="stats-grid">
                <div class="stat-card">
                    <h3>Usuários</h3>
                    <p class="stat-number">1,247</p>
                    <span class="stat-change positive">+12%</span>
                </div>
                <div class="stat-card">
                    <h3>Receita</h3>
                    <p class="stat-number">R$ 45,678</p>
                    <span class="stat-change positive">+8%</span>
                </div>
                <div class="stat-card">
                    <h3>Pedidos</h3>
                    <p class="stat-number">89</p>
                    <span class="stat-change negative">-3%</span>
                </div>
                <div class="stat-card">
                    <h3>Crescimento</h3>
                    <p class="stat-number">23.5%</p>
                    <span class="stat-change positive">+5%</span>
                </div>
            </div>

            <div class="charts-section">
                <div class="chart-container">
                    <h3>Vendas Mensais</h3>
                    <div class="chart-placeholder">
                        <p>Gráfico de Vendas</p>
                    </div>
                </div>
                <div class="chart-container">
                    <h3>Atividades Recentes</h3>
                    <div class="activities-list">
                        <div class="activity-item">
                            <span class="activity-dot"></span>
                            <span>Atividade 1 realizada</span>
                            <small>há 1 hora</small>
                        </div>
                        <div class="activity-item">
                            <span class="activity-dot"></span>
                            <span>Atividade 2 realizada</span>
                            <small>há 2 horas</small>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </div>

    <script src="./script.js"></script>
</body>
</html>`
      
      case 'cms':
        return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CMS - Gestão de Conteúdo</title>
    <link href="./styles.css" rel="stylesheet">
</head>
<body>
    <div class="cms">
        <header class="cms-header">
            <h1>CMS - Gestão de Conteúdo</h1>
            <button class="new-post-btn">Novo Post</button>
        </header>

        <main class="cms-main">
            <div class="editor-section">
                <div class="post-editor">
                    <input type="text" class="post-title" placeholder="Título do post...">
                    <textarea class="post-content" placeholder="Comece a escrever seu conteúdo..."></textarea>
                    <div class="editor-toolbar">
                        <div class="formatting-buttons">
                            <button class="format-btn">B</button>
                            <button class="format-btn">I</button>
                            <button class="format-btn">U</button>
                        </div>
                        <button class="publish-btn">Publicar</button>
                    </div>
                </div>
            </div>

            <div class="posts-section">
                <h2>Posts Publicados</h2>
                <div class="posts-list">
                    <div class="post-item">
                        <div class="post-info">
                            <h3>Como criar um sistema incrível</h3>
                            <p>Aprenda as melhores práticas para desenvolver sistemas modernos...</p>
                            <div class="post-meta">
                                <span>Por SystemCodeAI</span>
                                <span>2024-01-15</span>
                                <span>5 min de leitura</span>
                            </div>
                        </div>
                        <div class="post-actions">
                            <button class="action-btn view-btn">👁️</button>
                            <button class="action-btn edit-btn">✏️</button>
                        </div>
                    </div>
                    <div class="post-item">
                        <div class="post-info">
                            <h3>Tecnologias do futuro</h3>
                            <p>Descubra as tecnologias que estão revolucionando o desenvolvimento...</p>
                            <div class="post-meta">
                                <span>Por SystemCodeAI</span>
                                <span>2024-01-14</span>
                                <span>7 min de leitura</span>
                            </div>
                        </div>
                        <div class="post-actions">
                            <button class="action-btn view-btn">👁️</button>
                            <button class="action-btn edit-btn">✏️</button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </div>

    <script src="./script.js"></script>
</body>
</html>`
      
      case 'form':
        return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Formulário de Contato</title>
    <link href="./styles.css" rel="stylesheet">
</head>
<body>
    <div class="form-container">
        <header class="form-header">
            <h1>Formulário de Contato</h1>
        </header>

        <main class="form-main">
            <form class="contact-form">
                <div class="form-group">
                    <label for="name">Nome Completo</label>
                    <input type="text" id="name" name="name" placeholder="Digite seu nome completo" required>
                </div>

                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="seu@email.com" required>
                </div>

                <div class="form-group">
                    <label for="subject">Assunto</label>
                    <select id="subject" name="subject" required>
                        <option value="">Selecione um assunto</option>
                        <option value="duvida">Dúvida</option>
                        <option value="sugestao">Sugestão</option>
                        <option value="reclamacao">Reclamação</option>
                        <option value="outro">Outro</option>
                    </select>
                </div>

                <div class="form-group">
                    <label for="message">Mensagem</label>
                    <textarea id="message" name="message" placeholder="Digite sua mensagem..." rows="5" required></textarea>
                </div>

                <button type="submit" class="submit-btn">Enviar Mensagem</button>
            </form>
        </main>
    </div>

    <script src="./script.js"></script>
</body>
</html>`
      
      default:
        return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Meu Site</title>
    <link href="./styles.css" rel="stylesheet">
</head>
<body>
    <header class="header">
        <nav class="nav">
            <div class="logo">Meu Site</div>
            <ul class="nav-menu">
                <li><a href="#home">Início</a></li>
                <li><a href="#about">Sobre</a></li>
                <li><a href="#services">Serviços</a></li>
                <li><a href="#contact">Contato</a></li>
            </ul>
        </nav>
    </header>

    <main>
        <section id="hero" class="hero">
            <div class="hero-content">
                <h1>Bem-vindo ao Nosso Site</h1>
                <p>Uma solução moderna e elegante para suas necessidades</p>
                <button class="cta-button">Saiba Mais</button>
            </div>
        </section>

        <section id="features" class="features">
            <div class="container">
                <h2>Nossas Funcionalidades</h2>
                <div class="features-grid">
                    <div class="feature-card">
                        <div class="feature-icon">✅</div>
                        <h3>Design Responsivo</h3>
                        <p>Funciona perfeitamente em todos os dispositivos</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon">⚡</div>
                        <h3>Performance Otimizada</h3>
                        <p>Carregamento rápido e eficiente</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon">🔒</div>
                        <h3>Segurança Avançada</h3>
                        <p>Proteção completa para seus dados</p>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <footer class="footer">
        <p>&copy; 2024 Meu Site. Todos os direitos reservados.</p>
    </footer>

    <script src="./script.js"></script>
</body>
</html>`
    }
  }

  const generateCSS = () => {
    return `/* Reset e estilos base */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    line-height: 1.6;
    color: #1f2937;
    background-color: #f9fafb;
}

/* Header e Navegação */
.header {
    background: white;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    position: sticky;
    top: 0;
    z-index: 50;
}

.nav {
    max-width: 1200px;
    margin: 0 auto;
    padding: 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    font-size: 1.5rem;
    font-weight: bold;
    color: #3b82f6;
}

.nav-menu {
    display: flex;
    list-style: none;
    gap: 2rem;
}

.nav-menu a {
    text-decoration: none;
    color: #6b7280;
    transition: color 0.2s;
}

.nav-menu a:hover {
    color: #3b82f6;
}

/* Botões */
.btn-primary {
    background: #3b82f6;
    color: white;
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 0.5rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
}

.btn-primary:hover {
    background: #2563eb;
    transform: translateY(-1px);
}

.btn-secondary {
    background: white;
    color: #374151;
    padding: 0.75rem 1.5rem;
    border: 1px solid #d1d5db;
    border-radius: 0.5rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
}

.btn-secondary:hover {
    background: #f9fafb;
    border-color: #9ca3af;
}

/* Hero Section */
.hero {
    background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
    color: white;
    text-align: center;
    padding: 4rem 2rem;
}

.hero h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
}

.hero p {
    font-size: 1.25rem;
    margin-bottom: 2rem;
    opacity: 0.9;
}

.cta-button {
    background: white;
    color: #3b82f6;
    padding: 1rem 2rem;
    border: none;
    border-radius: 0.5rem;
    font-size: 1.125rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
}

.cta-button:hover {
    background: #f3f4f6;
    transform: translateY(-2px);
}

/* Cards */
.card {
    background: white;
    border-radius: 0.75rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    padding: 1.5rem;
    border: 1px solid #e5e7eb;
}

/* Grid Layouts */
.grid {
    display: grid;
    gap: 1.5rem;
}

.grid-cols-1 { grid-template-columns: repeat(1, 1fr); }
.grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
.grid-cols-3 { grid-template-columns: repeat(3, 1fr); }

/* Responsividade */
@media (max-width: 768px) {
    .nav-menu {
        display: none;
    }
    
    .hero h1 {
        font-size: 2rem;
    }
    
    .grid-cols-2,
    .grid-cols-3 {
        grid-template-columns: 1fr;
    }
}

/* Utilitários */
.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
}

.text-center { text-align: center; }
.mb-4 { margin-bottom: 1rem; }
.mb-8 { margin-bottom: 2rem; }
.py-8 { padding: 2rem 0; }
.px-4 { padding: 0 1rem; }`
  }

  const generateJavaScript = () => {
    return `// Funcionalidades principais do sistema
document.addEventListener('DOMContentLoaded', function() {
    console.log('Sistema carregado com sucesso!');
    
    // Inicializar funcionalidades baseadas no tipo de sistema
    const systemType = '${system.type}';
    
    switch(systemType) {
        case 'ecommerce':
            initializeEcommerce();
            break;
        case 'dashboard':
            initializeDashboard();
            break;
        case 'cms':
            initializeCMS();
            break;
        case 'form':
            initializeForm();
            break;
        default:
            initializeWebsite();
    }
});

// Funcionalidades do E-commerce
function initializeEcommerce() {
    console.log('Inicializando sistema de e-commerce...');
    
    // Carrinho de compras
    let cart = [];
    const cartCount = document.querySelector('.cart-count');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.price').textContent;
            
            addToCart(productName, productPrice);
            updateCartCount();
            showNotification('Produto adicionado ao carrinho!');
        });
    });
    
    function addToCart(name, price) {
        cart.push({ name, price });
        console.log('Produto adicionado:', name);
    }
    
    function updateCartCount() {
        if (cartCount) {
            cartCount.textContent = cart.length;
        }
    }
    
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Funcionalidades do Dashboard
function initializeDashboard() {
    console.log('Inicializando dashboard...');
    
    // Navegação do sidebar
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remover classe active de todos os itens
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Adicionar classe active ao item clicado
            this.classList.add('active');
            
            console.log('Navegando para:', this.textContent);
        });
    });
    
    // Botão de logout
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Tem certeza que deseja sair?')) {
                console.log('Usuário fez logout');
                // Aqui você implementaria a lógica de logout
            }
        });
    }
}

// Funcionalidades do CMS
function initializeCMS() {
    console.log('Inicializando CMS...');
    
    // Editor de posts
    const postTitle = document.querySelector('.post-title');
    const postContent = document.querySelector('.post-content');
    const publishBtn = document.querySelector('.publish-btn');
    
    if (publishBtn) {
        publishBtn.addEventListener('click', function() {
            if (postTitle && postContent) {
                const title = postTitle.value.trim();
                const content = postContent.value.trim();
                
                if (title && content) {
                    console.log('Publicando post:', { title, content });
                    showNotification('Post publicado com sucesso!');
                    
                    // Limpar campos
                    postTitle.value = '';
                    postContent.value = '';
                } else {
                    alert('Por favor, preencha o título e conteúdo do post.');
                }
            }
        });
    }
    
    // Botões de ação dos posts
    const viewBtns = document.querySelectorAll('.view-btn');
    const editBtns = document.querySelectorAll('.edit-btn');
    
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const postItem = this.closest('.post-item');
            const postTitle = postItem.querySelector('h3').textContent;
            console.log('Visualizando post:', postTitle);
        });
    });
    
    editBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const postItem = this.closest('.post-item');
            const postTitle = postItem.querySelector('h3').textContent;
            console.log('Editando post:', postTitle);
        });
    });
}

// Funcionalidades do Formulário
function initializeForm() {
    console.log('Inicializando formulário...');
    
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            console.log('Dados do formulário:', data);
            
            // Aqui você implementaria o envio para o servidor
            showNotification('Mensagem enviada com sucesso!');
            form.reset();
        });
    }
}

// Funcionalidades do Website
function initializeWebsite() {
    console.log('Inicializando website...');
    
    // Smooth scroll para links internos
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Botão CTA
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            console.log('Botão CTA clicado');
            // Aqui você implementaria a ação desejada
        });
    }
}

// Função utilitária para mostrar notificações
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Estilos da notificação
    notification.style.cssText = \`
        position: fixed;
        top: 20px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    \`;
    
    document.body.appendChild(notification);
    
    // Remover notificação após 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Animações CSS
const style = document.createElement('style');
style.textContent = \`
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
\`;
document.head.appendChild(style);`
  }

  const generatePackageJson = () => {
    return `{
  "name": "meu-sistema-${system.type}",
  "version": "1.0.0",
  "description": "Sistema gerado automaticamente pelo SystemCodeAI",
  "main": "index.html",
  "scripts": {
    "start": "python -m http.server 8000",
    "dev": "python -m http.server 8000",
    "build": "echo 'Sistema estático - não requer build'",
    "preview": "python -m http.server 8000"
  },
  "keywords": [
    "sistema",
    "web",
    "html",
    "css",
    "javascript",
    "${system.type}"
  ],
  "author": "SystemCodeAI",
  "license": "MIT",
  "dependencies": {},
  "devDependencies": {},
  "engines": {
    "node": ">=14.0.0"
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/seu-usuario/meu-sistema-${system.type}.git"
  },
  "homepage": "https://seu-usuario.github.io/meu-sistema-${system.type}",
  "bugs": {
    "url": "https://github.com/seu-usuario/meu-sistema-${system.type}/issues"
  }
}`
  }

  const getCodeContent = () => {
    switch (activeTab) {
      case 'html':
        return generateHTML()
      case 'css':
        return generateCSS()
      case 'js':
        return generateJavaScript()
      case 'package':
        return generatePackageJson()
      default:
        return generateHTML()
    }
  }

  const getActiveTabIcon = () => {
    switch (activeTab) {
      case 'html':
        return <FileText className="w-4 h-4" />
      case 'css':
        return <FileText className="w-4 h-4" />
      case 'js':
        return <FileCode className="w-4 h-4" />
      case 'package':
        return <Package className="w-4 h-4" />
      default:
        return <FileText className="w-4 h-4" />
    }
  }

  const getActiveTabLabel = () => {
    switch (activeTab) {
      case 'html':
        return 'HTML'
      case 'css':
        return 'CSS'
      case 'js':
        return 'JavaScript'
      case 'package':
        return 'package.json'
      default:
        return 'HTML'
    }
  }

  const getActiveTabFilename = () => {
    switch (activeTab) {
      case 'html':
        return 'index.html'
      case 'css':
        return 'styles.css'
      case 'js':
        return 'script.js'
      case 'package':
        return 'package.json'
      default:
        return 'index.html'
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg">
      {/* Header */}
      <div className="border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-800">Código do Sistema</h3>
          <div className="flex space-x-2">
            <button
              onClick={() => copyToClipboard(getCodeContent(), activeTab)}
              className="flex items-center space-x-2 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              {copied === activeTab ? (
                <>
                  <Check className="w-4 h-4 text-green-600" />
                  <span>Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copiar</span>
                </>
              )}
            </button>
            <button
              onClick={() => downloadFile(getCodeContent(), getActiveTabFilename())}
              className="flex items-center space-x-2 px-3 py-2 text-sm bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Baixar</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex space-x-1 p-2">
          {['html', 'css', 'js', 'package'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium rounded-lg transition-all ${
                activeTab === tab
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
              }`}
            >
              {getActiveTabIcon()}
              <span>{getActiveTabLabel()}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Code Content */}
      <div className="p-4">
        <div className="bg-gray-900 rounded-lg p-4 text-gray-100 text-sm overflow-x-auto">
          <pre className="whitespace-pre-wrap">
            <code>{getCodeContent()}</code>
          </pre>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 p-4 bg-gray-50">
        <div className="text-center">
          <p className="text-sm text-gray-600 mb-2">
            Sistema gerado automaticamente pelo SystemCodeAI
          </p>
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => downloadFile(generateHTML(), 'index.html')}
              className="btn-primary text-sm"
            >
              <Download className="w-4 h-4 mr-2" />
              Baixar HTML
            </button>
            <button
              onClick={() => downloadFile(generateCSS(), 'styles.css')}
              className="btn-secondary text-sm"
            >
              <Download className="w-4 h-4 mr-2" />
              Baixar CSS
            </button>
            <button
              onClick={() => downloadFile(generateJavaScript(), 'script.js')}
              className="btn-secondary text-sm"
            >
              <Download className="w-4 h-4 mr-2" />
              Baixar JS
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

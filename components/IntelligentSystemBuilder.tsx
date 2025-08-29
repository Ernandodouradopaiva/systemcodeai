'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bot, User, FileCode, Folder, Settings, Eye, Download, Save, History } from 'lucide-react'
import { systemCache, CachedSystem } from '../utils/systemCache'

interface SystemStructure {
  header: {
    logo: string
    menuItems: string[]
    actions: string[]
  }
  body: {
    sections: Array<{
      type: 'hero' | 'features' | 'content' | 'gallery' | 'contact'
      title: string
      content: string
      components: string[]
    }>
  }
  footer: {
    links: string[]
    social: string[]
    copyright: string
  }
  pages: Array<{
    name: string
    path: string
    components: string[]
  }>
}

interface IntelligentSystemBuilderProps {
  initialDescription: string
  onBack: () => void
}

export default function IntelligentSystemBuilder({ initialDescription, onBack }: IntelligentSystemBuilderProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [systemStructure, setSystemStructure] = useState<SystemStructure>({
    header: { logo: '', menuItems: [], actions: [] },
    body: { sections: [] },
    footer: { links: [], social: [], copyright: '' },
    pages: []
  })
  const [userResponses, setUserResponses] = useState<Record<string, string>>({})
  const [currentQuestion, setCurrentQuestion] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [generatedFiles, setGeneratedFiles] = useState<Record<string, string>>({})
  const [savedSystemId, setSavedSystemId] = useState<string | null>(null)
  const [showSavedSystems, setShowSavedSystems] = useState(false)

  const questions = [
    {
      id: 'header_logo',
      question: 'Qual será o nome/logo da sua empresa/sistema?',
      category: 'header'
    },
    {
      id: 'header_menu',
      question: 'Quais itens de menu você quer no cabeçalho? (ex: Início, Sobre, Serviços, Contato)',
      category: 'header'
    },
    {
      id: 'header_actions',
      question: 'Que ações você quer no cabeçalho? (ex: Login, Cadastro, Carrinho)',
      category: 'header'
    },
    {
      id: 'body_hero',
      question: 'Descreva a seção principal (hero) do seu site. O que deve aparecer primeiro?',
      category: 'body'
    },
    {
      id: 'body_features',
      question: 'Quais funcionalidades/recursos você quer destacar?',
      category: 'body'
    },
    {
      id: 'footer_links',
      question: 'Quais links você quer no rodapé? (ex: Política de Privacidade, Termos de Uso)',
      category: 'footer'
    },
    {
      id: 'footer_social',
      question: 'Quais redes sociais você quer incluir? (ex: Facebook, Instagram, LinkedIn)',
      category: 'footer'
    }
  ]

  useEffect(() => {
    if (currentStep < questions.length) {
      askQuestion(questions[currentStep])
    } else {
      generateSystem()
    }
  }, [currentStep])

  // Salvar progresso no cache automaticamente
  useEffect(() => {
    if (Object.keys(userResponses).length > 0) {
      saveProgressToCache()
    }
  }, [userResponses])

  const askQuestion = (question: any) => {
    setIsTyping(true)
    setTimeout(() => {
      setCurrentQuestion(question.question)
      setIsTyping(false)
    }, 1000)
  }

  const handleUserResponse = (response: string) => {
    const question = questions[currentStep]
    setUserResponses(prev => ({
      ...prev,
      [question.id]: response
    }))

    // Atualizar estrutura do sistema
    updateSystemStructure(question.id, response)
    
    // Próxima pergunta
    setCurrentStep(prev => prev + 1)
  }

  const updateSystemStructure = (questionId: string, response: string) => {
    setSystemStructure(prev => {
      const newStructure = { ...prev }
      
      if (questionId === 'header_logo') {
        newStructure.header.logo = response
      } else if (questionId === 'header_menu') {
        newStructure.header.menuItems = response.split(',').map(item => item.trim())
      } else if (questionId === 'header_actions') {
        newStructure.header.actions = response.split(',').map(item => item.trim())
      } else if (questionId === 'body_hero') {
        newStructure.body.sections.push({
          type: 'hero',
          title: 'Seção Principal',
          content: response,
          components: ['HeroSection']
        })
      } else if (questionId === 'body_features') {
        newStructure.body.sections.push({
          type: 'features',
          title: 'Funcionalidades',
          content: response,
          components: ['FeaturesGrid']
        })
      } else if (questionId === 'footer_links') {
        newStructure.footer.links = response.split(',').map(item => item.trim())
      } else if (questionId === 'footer_social') {
        newStructure.footer.social = response.split(',').map(item => item.trim())
      }
      
      return newStructure
    })
  }

  const saveProgressToCache = () => {
    const systemData = {
      description: initialDescription,
      structure: systemStructure,
      generatedFiles: generatedFiles
    }
    
    const systemId = systemCache.saveSystem(systemData)
    setSavedSystemId(systemId)
    
    // Salvar no localStorage também para persistência
    localStorage.setItem('current_system_progress', JSON.stringify({
      systemId,
      currentStep,
      userResponses,
      systemStructure
    }))
  }

  const loadProgressFromCache = () => {
    const saved = localStorage.getItem('current_system_progress')
    if (saved) {
      try {
        const data = JSON.parse(saved)
        setCurrentStep(data.currentStep || 0)
        setUserResponses(data.userResponses || {})
        setSystemStructure(data.systemStructure || systemStructure)
        setSavedSystemId(data.systemId)
      } catch (error) {
        console.error('Erro ao carregar progresso:', error)
      }
    }
  }

  const generateSystem = () => {
    // Gerar arquivos HTML, CSS, JS baseados na estrutura
    const html = generateHTML()
    const css = generateCSS()
    const js = generateJS()
    
    const files = {
      'index.html': html,
      'styles.css': css,
      'script.js': js
    }
    
    setGeneratedFiles(files)
    
    // Salvar sistema completo no cache
    saveProgressToCache()
  }

  const generateHTML = () => {
    return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${systemStructure.header.logo || 'Meu Sistema'}</title>
    <link href="./styles.css" rel="stylesheet">
</head>
<body>
    <header class="header">
        <nav class="nav">
            <div class="logo">${systemStructure.header.logo || 'Logo'}</div>
            <ul class="nav-menu">
                ${systemStructure.header.menuItems.map(item => `<li><a href="#${item.toLowerCase()}">${item}</a></li>`).join('')}
            </ul>
            <div class="nav-actions">
                ${systemStructure.header.actions.map(action => `<button class="btn-action">${action}</button>`).join('')}
            </div>
        </nav>
    </header>

    <main>
        ${systemStructure.body.sections.map(section => `
        <section id="${section.type}" class="section-${section.type}">
            <div class="container">
                <h2>${section.title}</h2>
                <div class="content">${section.content}</div>
            </div>
        </section>
        `).join('')}
    </main>

    <footer class="footer">
        <div class="container">
            <div class="footer-links">
                ${systemStructure.footer.links.map(link => `<a href="#">${link}</a>`).join('')}
            </div>
            <div class="footer-social">
                ${systemStructure.footer.social.map(social => `<a href="#" class="social-link">${social}</a>`).join('')}
            </div>
            <div class="footer-copyright">
                <p>&copy; 2024 ${systemStructure.header.logo || 'Meu Sistema'}. Todos os direitos reservados.</p>
            </div>
        </div>
    </footer>

    <script src="./script.js"></script>
</body>
</html>`
  }

  const generateCSS = () => {
    return `/* Estilos gerados automaticamente pelo SystemCodeAI */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Inter', sans-serif;
    line-height: 1.6;
    color: #333;
}

.header {
    background: white;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    position: sticky;
    top: 0;
    z-index: 100;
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
    color: #666;
    transition: color 0.3s;
}

.nav-menu a:hover {
    color: #3b82f6;
}

.nav-actions {
    display: flex;
    gap: 1rem;
}

.btn-action {
    padding: 0.5rem 1rem;
    border: 1px solid #3b82f6;
    background: transparent;
    color: #3b82f6;
    border-radius: 5px;
    cursor: pointer;
    transition: all 0.3s;
}

.btn-action:hover {
    background: #3b82f6;
    color: white;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem 1rem;
}

.section-hero {
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    color: white;
    text-align: center;
    padding: 4rem 0;
}

.section-features {
    background: #f8fafc;
    padding: 4rem 0;
}

.footer {
    background: #1e293b;
    color: white;
    padding: 2rem 0;
}

.footer-links {
    display: flex;
    gap: 2rem;
    margin-bottom: 1rem;
}

.footer-links a {
    color: #cbd5e1;
    text-decoration: none;
}

.footer-social {
    display: flex;
    gap: 1rem;
    margin-bottom: 1rem;
}

.social-link {
    color: #cbd5e1;
    text-decoration: none;
}

.footer-copyright {
    text-align: center;
    color: #94a3b8;
    border-top: 1px solid #334155;
    padding-top: 1rem;
}`
  }

  const generateJS = () => {
    return `// JavaScript gerado automaticamente pelo SystemCodeAI
document.addEventListener('DOMContentLoaded', function() {
    console.log('Sistema carregado com sucesso!');
    
    // Navegação suave
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Menu responsivo
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
    
    // Animações de scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.section-hero, .section-features').forEach(section => {
        observer.observe(section);
    });
});`
  }

  const downloadFiles = () => {
    Object.entries(generatedFiles).forEach(([filename, content]) => {
      const blob = new Blob([content], { type: 'text/plain' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = filename
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    })
  }

  const loadSavedSystem = (systemId: string) => {
    const savedSystem = systemCache.loadSystem(systemId)
    if (savedSystem) {
      setSystemStructure(savedSystem.structure)
      setGeneratedFiles(savedSystem.generatedFiles)
      setCurrentStep(questions.length) // Pular para o final
      setSavedSystemId(systemId)
    }
  }

  if (currentStep >= questions.length && Object.keys(generatedFiles).length > 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              🎉 Sistema Criado com Sucesso!
            </h1>
            <p className="text-gray-600">
              Seu sistema foi gerado baseado nas suas respostas e salvo no cache local
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Preview do Sistema */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Eye className="w-5 h-5 mr-2" />
                Preview do Sistema
              </h3>
              <div className="border rounded-lg p-4 bg-gray-50">
                <iframe
                  srcDoc={generatedFiles['index.html']}
                  className="w-full h-96 border-0"
                  title="Preview do Sistema"
                />
              </div>
            </div>

            {/* Arquivos Gerados */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <FileCode className="w-5 h-5 mr-2" />
                Arquivos Gerados
              </h3>
              <div className="space-y-3">
                {Object.keys(generatedFiles).map(filename => (
                  <div key={filename} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-mono text-sm">{filename}</span>
                    <button
                      onClick={() => {
                        const blob = new Blob([generatedFiles[filename]], { type: 'text/plain' })
                        const url = URL.createObjectURL(blob)
                        const a = document.createElement('a')
                        a.href = url
                        a.download = filename
                        a.click()
                        URL.revokeObjectURL(url)
                      }}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      Baixar
                    </button>
                  </div>
                ))}
              </div>
              
              <button
                onClick={downloadFiles}
                className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Download className="w-4 h-4 inline mr-2" />
                Baixar Todos os Arquivos
              </button>
            </div>
          </div>

          <div className="text-center mt-8 space-x-4">
            <button
              onClick={onBack}
              className="bg-gray-600 text-white py-2 px-6 rounded-lg hover:bg-gray-700 transition-colors"
            >
              Voltar ao Início
            </button>
            <button
              onClick={() => setShowSavedSystems(true)}
              className="bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700 transition-colors"
            >
              <History className="w-4 h-4 inline mr-2" />
              Ver Sistemas Salvos
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Modal para sistemas salvos
  if (showSavedSystems) {
    const savedSystems = systemCache.listSystems()
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Sistemas Salvos</h2>
            <button
              onClick={() => setShowSavedSystems(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>
          
          {savedSystems.length === 0 ? (
            <p className="text-gray-600 text-center py-8">Nenhum sistema salvo encontrado.</p>
          ) : (
            <div className="space-y-4">
              {savedSystems.map(system => (
                <div key={system.id} className="border rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {system.structure.header.logo || 'Sistema sem nome'}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {system.description.substring(0, 100)}...
                      </p>
                      <p className="text-xs text-gray-500 mt-2">
                        Criado em: {new Date(system.timestamp).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => {
                          loadSavedSystem(system.id)
                          setShowSavedSystems(false)
                        }}
                        className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                      >
                        Carregar
                      </button>
                      <button
                        onClick={() => systemCache.removeSystem(system.id)}
                        className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                      >
                        Remover
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              🧠 IA Inteligente Construindo Seu Sistema
            </h1>
            <p className="text-gray-600">
              Vou fazer algumas perguntas para entender exatamente o que você quer
            </p>
          </div>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Progresso</span>
              <span>{currentStep + 1} de {questions.length}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <div className="flex items-start space-x-4 mb-6">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Pergunta {currentStep + 1}
                </h3>
                <p className="text-gray-700 text-lg">
                  {isTyping ? (
                    <span className="flex items-center">
                      <span className="animate-pulse">Pensando...</span>
                      <span className="ml-2">🤔</span>
                    </span>
                  ) : (
                    currentQuestion
                  )}
                </p>
              </div>
            </div>

            {!isTyping && currentQuestion && (
              <div className="space-y-4">
                <textarea
                  placeholder="Digite sua resposta aqui..."
                  className="w-full p-4 border border-gray-300 rounded-lg resize-none h-32 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      const target = e.target as HTMLTextAreaElement
                      if (target.value.trim()) {
                        handleUserResponse(target.value.trim())
                        target.value = ''
                      }
                    }
                  }}
                />
                <div className="flex justify-between items-center">
                  <button
                    onClick={() => setShowSavedSystems(true)}
                    className="text-gray-600 hover:text-gray-800 text-sm flex items-center"
                  >
                    <History className="w-4 h-4 mr-1" />
                    Ver Sistemas Salvos
                  </button>
                  <button
                    onClick={() => {
                      const textarea = document.querySelector('textarea')
                      if (textarea && textarea.value.trim()) {
                        handleUserResponse(textarea.value.trim())
                        textarea.value = ''
                      }
                    }}
                    className="bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Responder e Continuar
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* System Structure Preview */}
          {Object.keys(userResponses).length > 0 && (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Settings className="w-5 h-5 mr-2" />
                Estrutura do Sistema (Preview)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">Header</h4>
                  <div className="text-sm text-blue-700">
                    <p><strong>Logo:</strong> {systemStructure.header.logo || 'Não definido'}</p>
                    <p><strong>Menu:</strong> {systemStructure.header.menuItems.join(', ') || 'Não definido'}</p>
                    <p><strong>Ações:</strong> {systemStructure.header.actions.join(', ') || 'Não definido'}</p>
                  </div>
                </div>
                
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">Body</h4>
                  <div className="text-sm text-green-700">
                    {systemStructure.body.sections.map((section, index) => (
                      <p key={index}><strong>{section.title}:</strong> {section.content.substring(0, 50)}...</p>
                    ))}
                  </div>
                </div>
                
                <div className="p-4 bg-purple-50 rounded-lg">
                  <h4 className="font-semibold text-purple-800 mb-2">Footer</h4>
                  <div className="text-sm text-purple-700">
                    <p><strong>Links:</strong> {systemStructure.footer.links.join(', ') || 'Não definido'}</p>
                    <p><strong>Social:</strong> {systemStructure.footer.social.join(', ') || 'Não definido'}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

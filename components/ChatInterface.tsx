'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Bot, User, Sparkles, RotateCcw, Download, Eye, Code } from 'lucide-react'
import LiveSystem from './LiveSystem'

interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface ChatInterfaceProps {
  initialDescription: string
  onBack: () => void
}

export default function ChatInterface({ initialDescription, onBack }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: `Olá! Entendi que você quer criar: "${initialDescription}". Vou ajudá-lo a desenvolver esse sistema! 

Pode me fazer perguntas específicas sobre funcionalidades, design, ou qualquer aspecto que gostaria de ajustar.`,
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [currentSystem, setCurrentSystem] = useState<any>(null)
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview')
  const [customizations, setCustomizations] = useState<any>({})
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    scrollToBottom()
    // Gerar sistema inicial baseado na descrição
    generateInitialSystem(initialDescription)
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const generateInitialSystem = (description: string) => {
    const systemType = analyzeSystemType(description)
    const components = generateComponents(systemType, description)
    
    const system = {
      type: systemType,
      components,
      description: description,
      timestamp: new Date().toISOString()
    }
    
    setCurrentSystem(system)
  }

  const analyzeSystemType = (desc: string) => {
    const lowerDesc = desc.toLowerCase()
    
    if (lowerDesc.includes('ecommerce') || lowerDesc.includes('loja') || lowerDesc.includes('venda')) {
      return 'ecommerce'
    } else if (lowerDesc.includes('dashboard') || lowerDesc.includes('painel')) {
      return 'dashboard'
    } else if (lowerDesc.includes('blog') || lowerDesc.includes('cms')) {
      return 'cms'
    } else if (lowerDesc.includes('formulário') || lowerDesc.includes('form')) {
      return 'form'
    } else {
      return 'website'
    }
  }

  const generateComponents = (type: string, desc: string) => {
    const baseComponents = ['Header', 'Footer', 'Navigation']
    
    switch (type) {
      case 'ecommerce':
        return [...baseComponents, 'ProductGrid', 'ShoppingCart', 'Checkout', 'ProductDetail']
      case 'dashboard':
        return [...baseComponents, 'Sidebar', 'ChartContainer', 'MetricsCards', 'DataTable']
      case 'cms':
        return [...baseComponents, 'ContentEditor', 'MediaLibrary', 'UserManagement', 'PostList']
      case 'form':
        return [...baseComponents, 'FormBuilder', 'Validation', 'SubmissionHandler']
      default:
        return [...baseComponents, 'HeroSection', 'Features', 'ContactForm']
    }
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isTyping) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    // Simular resposta da IA
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputMessage)
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: aiResponse,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
      
      // Atualizar sistema baseado na conversa
      updateSystemBasedOnChat(inputMessage)
    }, 1500)
  }

  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()
    
         if (lowerMessage.includes('design') || lowerMessage.includes('cores') || lowerMessage.includes('estilo')) {
       return `Perfeito! Vou ajustar o design do sistema. Posso sugerir algumas opções de cores e estilos:

🎨 **Tema Moderno**: Azul e roxo com gradientes elegantes
🎨 **Tema Corporativo**: Azul e cinza para um visual profissional  
🎨 **Tema Vibrante**: Laranja e verde para energia e criatividade

Qual desses estilos mais combina com sua visão? Ou tem alguma preferência específica de cores?

💡 **Dica**: Diga "quero azul" ou "tema corporativo" e eu aplico automaticamente!`
     }
    
    if (lowerMessage.includes('funcionalidade') || lowerMessage.includes('recurso') || lowerMessage.includes('feature')) {
      return `Excelente pergunta! Vou analisar as funcionalidades necessárias para seu sistema. 

🔧 **Funcionalidades Essenciais**:
- Sistema de navegação responsivo
- Formulários com validação
- Integração com banco de dados
- Sistema de autenticação

🔧 **Funcionalidades Avançadas**:
- Dashboard administrativo
- Relatórios e analytics
- API REST para integrações
- Sistema de notificações

Quais dessas funcionalidades são mais importantes para você?`
    }
    
    if (lowerMessage.includes('responsivo') || lowerMessage.includes('mobile') || lowerMessage.includes('celular')) {
      return `Ótimo! A responsividade é fundamental nos dias de hoje. Vou garantir que seu sistema funcione perfeitamente em:

📱 **Dispositivos Móveis**:
- Smartphones (portrait e landscape)
- Tablets (todas as orientações)
- Navegadores móveis

💻 **Desktop**:
- Monitores pequenos (1024px)
- Monitores médios (1366px)
- Monitores grandes (1920px+)

O design será totalmente adaptativo com breakpoints inteligentes. Quer que eu ajuste algum aspecto específico da responsividade?`
    }
    
    if (lowerMessage.includes('banco') || lowerMessage.includes('dados') || lowerMessage.includes('database')) {
      return `Perfeito! Vou configurar a estrutura de banco de dados para seu sistema:

🗄️ **Estrutura do Banco**:
- Tabelas principais otimizadas
- Relacionamentos bem definidos
- Índices para performance
- Backup automático

🗄️ **Tecnologias**:
- MySQL/PostgreSQL para produção
- SQLite para desenvolvimento
- Migrations para controle de versão
- Seeds para dados iniciais

Quer que eu detalhe alguma tabela específica ou funcionalidade do banco?`
    }
    
    if (lowerMessage.includes('deploy') || lowerMessage.includes('hospedar') || lowerMessage.includes('servidor')) {
      return `Excelente! Vou preparar tudo para o deploy do seu sistema:

🚀 **Opções de Hospedagem**:
- **Vercel**: Deploy automático com Next.js
- **Netlify**: Hospedagem estática gratuita
- **AWS**: Infraestrutura escalável
- **DigitalOcean**: Servidores VPS acessíveis

🚀 **Processo de Deploy**:
- Build otimizado para produção
- Configuração de domínio
- SSL automático
- Monitoramento de performance

Qual opção de hospedagem prefere? Posso configurar tudo automaticamente!`
    }
    
         // Resposta padrão
     return `Interessante! Vou analisar sua solicitação e ajustar o sistema adequadamente.

💡 **Sugestões para melhorar**:
- Posso otimizar a performance
- Adicionar mais funcionalidades
- Melhorar a experiência do usuário
- Implementar recursos de segurança

Tem alguma funcionalidade específica que gostaria que eu implemente ou ajuste?

🎯 **Exemplos de comandos**:
- "Mude para tema azul"
- "Adicione sistema de chat"
- "Quero um design mais corporativo"
- "Adicione pagamentos online"`
  }

  const updateSystemBasedOnChat = (userMessage: string) => {
    if (!currentSystem) return
    
    const lowerMessage = userMessage.toLowerCase()
    let updatedSystem = { ...currentSystem }
    let updatedCustomizations = { ...customizations }
    
    // Adicionar componentes baseado na conversa
    if (lowerMessage.includes('chat') || lowerMessage.includes('mensagem')) {
      if (!updatedSystem.components.includes('ChatSystem')) {
        updatedSystem.components.push('ChatSystem', 'MessageHandler')
      }
    }
    
    if (lowerMessage.includes('pagamento') || lowerMessage.includes('payment')) {
      if (!updatedSystem.components.includes('PaymentGateway')) {
        updatedSystem.components.push('PaymentGateway', 'TransactionManager')
      }
    }
    
    if (lowerMessage.includes('email') || lowerMessage.includes('notificação')) {
      if (!updatedSystem.components.includes('EmailService')) {
        updatedSystem.components.push('EmailService', 'NotificationCenter')
      }
    }

    // Personalizações baseadas na conversa
    if (lowerMessage.includes('azul') || lowerMessage.includes('blue')) {
      updatedCustomizations.primaryColor = 'blue'
      updatedCustomizations.theme = 'blue'
    }
    
    if (lowerMessage.includes('verde') || lowerMessage.includes('green')) {
      updatedCustomizations.primaryColor = 'green'
      updatedCustomizations.theme = 'green'
    }
    
    if (lowerMessage.includes('roxo') || lowerMessage.includes('purple')) {
      updatedCustomizations.primaryColor = 'purple'
      updatedCustomizations.theme = 'purple'
    }
    
    if (lowerMessage.includes('laranja') || lowerMessage.includes('orange')) {
      updatedCustomizations.primaryColor = 'orange'
      updatedCustomizations.theme = 'orange'
    }

    if (lowerMessage.includes('escuro') || lowerMessage.includes('dark')) {
      updatedCustomizations.theme = 'dark'
    }
    
    if (lowerMessage.includes('claro') || lowerMessage.includes('light')) {
      updatedCustomizations.theme = 'light'
    }

    if (lowerMessage.includes('corporate') || lowerMessage.includes('corporativo')) {
      updatedCustomizations.style = 'corporate'
    }
    
    if (lowerMessage.includes('moderno') || lowerMessage.includes('modern')) {
      updatedCustomizations.style = 'modern'
    }
    
    if (lowerMessage.includes('minimalista')) {
      updatedCustomizations.style = 'minimalist'
    }
    
    setCurrentSystem(updatedSystem)
    setCustomizations(updatedCustomizations)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const resetSystem = () => {
    generateInitialSystem(initialDescription)
    setMessages([
      {
        id: '1',
        type: 'assistant',
        content: `Sistema resetado! Vamos começar novamente com: "${initialDescription}". Como posso ajudá-lo?`,
        timestamp: new Date()
      }
    ])
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-primary-600 transition-colors"
          >
            ← Voltar
          </button>
          <h1 className="text-2xl font-bold text-gray-800">Chat com IA - Desenvolvimento Colaborativo</h1>
          <button
            onClick={resetSystem}
            className="flex items-center text-gray-600 hover:text-primary-600 transition-colors"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Resetar
          </button>
        </div>
      </div>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Chat Section - Left Side */}
        <div className="w-1/2 bg-white border-r border-gray-200 flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-primary-50 to-secondary-50">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">SystemCodeAI Assistant</h3>
                <p className="text-sm text-gray-600">Desenvolvendo seu sistema em tempo real</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.type === 'user'
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    <div className="flex items-start space-x-2">
                      {message.type === 'assistant' && (
                        <Bot className="w-4 h-4 text-primary-600 mt-1 flex-shrink-0" />
                      )}
                      <div className="whitespace-pre-wrap">{message.content}</div>
                    </div>
                    <div className={`text-xs mt-2 ${
                      message.type === 'user' ? 'text-primary-200' : 'text-gray-500'
                    }`}>
                      {message.timestamp.toLocaleTimeString()}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="bg-gray-100 rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <Bot className="w-4 h-4 text-primary-600" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                ref={inputRef}
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Digite sua mensagem..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                disabled={isTyping}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Pressione Enter para enviar • Pode fazer perguntas sobre funcionalidades, design, etc.
            </p>
          </div>
        </div>

        {/* Preview Section - Right Side */}
        <div className="w-1/2 bg-gray-50 flex flex-col">
          {/* Preview Header */}
          <div className="p-4 border-b border-gray-200 bg-white">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800">Preview do Sistema</h3>
              <div className="flex space-x-2">
                <button
                  onClick={() => setActiveTab('preview')}
                  className={`px-3 py-1 rounded text-sm font-medium transition-all ${
                    activeTab === 'preview'
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <Eye className="w-4 h-4 inline mr-1" />
                  Preview
                </button>
                <button
                  onClick={() => setActiveTab('code')}
                  className={`px-3 py-1 rounded text-sm font-medium transition-all ${
                    activeTab === 'code'
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <Code className="w-4 h-4 inline mr-1" />
                  Código
                </button>
              </div>
            </div>
          </div>

          {/* Preview Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {currentSystem ? (
              <AnimatePresence mode="wait">
                                 {activeTab === 'preview' ? (
                   <motion.div
                     key="preview"
                     initial={{ opacity: 0, x: 20 }}
                     animate={{ opacity: 1, x: 0 }}
                     exit={{ opacity: 0, x: -20 }}
                     transition={{ duration: 0.2 }}
                     className="h-full"
                   >
                     <LiveSystem 
                       systemType={currentSystem.type} 
                       components={currentSystem.components}
                       customizations={customizations}
                     />
                   </motion.div>
                 ) : (
                  <motion.div
                    key="code"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="bg-gray-900 rounded-lg p-4 text-gray-100 text-sm overflow-x-auto"
                  >
                    <pre>
                      <code>{JSON.stringify(currentSystem, null, 2)}</code>
                    </pre>
                  </motion.div>
                )}
              </AnimatePresence>
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <Sparkles className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Gerando sistema...</p>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          {currentSystem && (
            <div className="p-4 border-t border-gray-200 bg-white">
              <div className="flex justify-center space-x-3">
                <button className="btn-primary">
                  <Download className="w-4 h-4 mr-2" />
                  Baixar Sistema
                </button>
                <button className="btn-secondary">
                  <Code className="w-4 h-4 mr-2" />
                  Ver Código Completo
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Sparkles, Code, Download, Eye, Settings, Zap, MessageCircle, Brain, Rocket, Database, Server, Globe, Key } from 'lucide-react'
// CodePreview removido - não está sendo usado
import LiveSystem from './LiveSystem'
import ChatInterface from './ChatInterface'
import IntelligentSystemBuilder from './IntelligentSystemBuilder'
import AIConfig from './AIConfig'
// Removido imports dos utilitários - agora usando API routes

interface SystemGeneratorProps {
  onBack: () => void
}

export default function SystemGenerator({ onBack }: SystemGeneratorProps) {
  const [description, setDescription] = useState('')
  const [projectName, setProjectName] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedSystem, setGeneratedSystem] = useState<any>(null)
  const [activeTab, setActiveTab] = useState<'preview' | 'code' | 'settings' | 'deploy'>('preview')
  const [showChat, setShowChat] = useState(false)
  const [showIntelligentBuilder, setShowIntelligentBuilder] = useState(false)
  const [showOpenAIConfig, setShowOpenAIConfig] = useState(false)
  const [executionResult, setExecutionResult] = useState<any>(null)
  const [isExecuting, setIsExecuting] = useState(false)

  const handleGenerate = async () => {
    if (!description.trim() || !projectName.trim()) return
    
    setIsGenerating(true)
    
    try {
      // Gerar projeto completo com IA via API
      const response = await fetch('/api/projects/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          projectName: projectName,
          description: description
        })
      })
      
      const result = await response.json()
      
      if (result.success) {
        setGeneratedSystem(result.system)
      } else {
        console.error('Erro na geração:', result.error)
      }
      
      setIsGenerating(false)
    } catch (error) {
      console.error('Erro na geração:', error)
      setIsGenerating(false)
    }
  }

  const handleExecuteProject = async () => {
    if (!generatedSystem) return
    
    setIsExecuting(true)
    
    try {
      // Executar projeto via API
      const response = await fetch('/api/projects/execute', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          projectId: generatedSystem.id || 'unknown',
          projectName: generatedSystem.name || generatedSystem.projectName || 'Sistema',
          projectPath: `./generated-projects/${generatedSystem.id || 'unknown'}`
        })
      })
      
      const result = await response.json()
      
      if (result.success) {
        setExecutionResult(result)
      } else {
        console.error('Erro na execução:', result.error)
      }
      
      setIsExecuting(false)
    } catch (error) {
      console.error('Erro na execução:', error)
      setIsExecuting(false)
    }
  }

  const handleStartChat = () => {
    setShowChat(true)
  }

  const handleStartIntelligentBuilder = () => {
    setShowIntelligentBuilder(true)
  }

  if (showChat) {
    return <ChatInterface initialDescription={description} onBack={() => setShowChat(false)} />
  }

  if (showIntelligentBuilder) {
    return <IntelligentSystemBuilder initialDescription={description} onBack={() => setShowIntelligentBuilder(false)} />
  }

  if (showOpenAIConfig) {
    return <AIConfig onClose={() => setShowOpenAIConfig(false)} />
  }

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <button
            onClick={onBack}
            className="flex items-center text-gray-600 hover:text-primary-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Voltar
          </button>
          <h1 className="text-3xl font-bold text-gray-800">🚀 Gerador de Sistemas Web Completos</h1>
                     <button
             onClick={() => setShowOpenAIConfig(true)}
             className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all"
           >
             <Brain className="w-4 h-4 mr-2" />
             Configurar Multi-IA
           </button>
        </motion.div>

        {!generatedSystem ? (
          /* Input Section */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <div className="card text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Rocket className="w-10 h-10 text-primary-600" />
              </div>
              
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Descreva o sistema web que você quer criar
              </h2>
              
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Seja específico sobre as funcionalidades, design e propósito. 
                Nossa IA analisará sua descrição e criará um sistema web completo com frontend, backend, banco de dados e deploy automático.
              </p>

              <div className="mb-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 text-left">
                    Nome do Projeto
                  </label>
                  <input
                    type="text"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="Ex: Sistema de Gerenciamento de Tarefas"
                    className="input-field w-full"
                    disabled={isGenerating}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 text-left">
                    Descrição do Sistema
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Ex: Quero um sistema web para gerenciar tarefas com login de usuários, categorias, status de tarefas, sistema de notificações e dashboard administrativo. Deve ter interface moderna e responsiva."
                    className="input-field h-32 resize-none w-full"
                    disabled={isGenerating}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleGenerate}
                  disabled={!description.trim() || !projectName.trim() || isGenerating}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Gerando Sistema...
                    </>
                  ) : (
                    <>
                      <Rocket className="w-5 h-5 mr-2" />
                      Gerar Sistema Completo
                    </>
                  )}
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleStartChat}
                  disabled={!description.trim() || !projectName.trim()}
                  className="btn-secondary"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Conversar com IA
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleStartIntelligentBuilder}
                  disabled={!description.trim() || !projectName.trim()}
                  className="btn-secondary bg-green-600 hover:bg-green-700 text-white border-green-600"
                >
                  <Brain className="w-5 h-5 mr-2" />
                  Construção Inteligente
                </motion.button>
              </div>
            </div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-12"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-6 text-center">
                🆕 Sistema Completo de Geração Web
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="card text-center border-l-4 border-blue-500">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Server className="w-6 h-6 text-blue-600" />
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2">Backend Node.js</h4>
                  <p className="text-sm text-gray-600">
                    API REST completa com Express, Sequelize, JWT e Swagger
                  </p>
                </div>
                
                <div className="card text-center border-l-4 border-green-500">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Globe className="w-6 h-6 text-green-600" />
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2">Frontend React</h4>
                  <p className="text-sm text-gray-600">
                    Interface moderna com TypeScript, Tailwind CSS e Vite
                  </p>
                </div>
                
                <div className="card text-center border-l-4 border-purple-500">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Database className="w-6 h-6 text-purple-600" />
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2">Banco PostgreSQL</h4>
                  <p className="text-sm text-gray-600">
                    Banco relacional com migrações e seeds automáticos
                  </p>
                </div>
                
                <div className="card text-center border-l-4 border-orange-500">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Rocket className="w-6 h-6 text-orange-600" />
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2">Deploy Docker</h4>
                  <p className="text-sm text-gray-600">
                    Containerização completa com docker-compose
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Examples */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-12"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-6 text-center">
                Exemplos de descrições
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="card text-left">
                  <h4 className="font-semibold text-gray-800 mb-2">Sistema de Tarefas</h4>
                  <p className="text-sm text-gray-600">
                    "Sistema web para gerenciar tarefas com login de usuários, categorias, 
                    status de tarefas, sistema de notificações e dashboard administrativo."
                  </p>
                </div>
                <div className="card text-left">
                  <h4 className="font-semibold text-gray-800 mb-2">E-commerce</h4>
                  <p className="text-sm text-gray-600">
                    "Site de vendas online com catálogo de produtos, carrinho de compras, 
                    checkout, área do cliente e painel administrativo para gestão de pedidos."
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          /* Generated System Section */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-6xl mx-auto"
          >
            {/* Tabs */}
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg mb-6">
              <button
                onClick={() => setActiveTab('preview')}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                  activeTab === 'preview'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <Eye className="w-4 h-4 inline mr-2" />
                Preview
              </button>
              <button
                onClick={() => setActiveTab('code')}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                  activeTab === 'code'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <Code className="w-4 h-4 inline mr-2" />
                Código
              </button>
              <button
                onClick={() => setActiveTab('deploy')}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                  activeTab === 'deploy'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <Rocket className="w-4 h-4 inline mr-2" />
                Deploy
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                  activeTab === 'settings'
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <Settings className="w-4 h-4 inline mr-2" />
                Configurações
              </button>
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              {activeTab === 'preview' && (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="h-full"
                >
                  <div className="card">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">
                      🎯 Sistema Gerado: {generatedSystem.projectName || generatedSystem.name || 'Sistema'}
                    </h2>
                    <p className="text-gray-600 mb-6">{generatedSystem.description || 'Descrição não disponível'}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-semibold text-blue-800 mb-2">Backend</h4>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• Framework: {generatedSystem.structure?.backend?.framework || 'N/A'}</li>
                          <li>• Porta: {generatedSystem.structure?.backend?.port || 'N/A'}</li>
                          <li>• Banco: {generatedSystem.structure?.backend?.database || 'N/A'}</li>
                          <li>• Features: {generatedSystem.structure?.backend?.features?.join(', ') || 'N/A'}</li>
                        </ul>
                      </div>
                      
                      <div className="p-4 bg-green-50 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-2">Frontend</h4>
                        <ul className="text-sm text-green-700 space-y-1">
                          <li>• Framework: {generatedSystem.structure?.frontend?.framework || 'N/A'}</li>
                          <li>• Porta: {generatedSystem.structure?.frontend?.port || 'N/A'}</li>
                          <li>• Componentes: {generatedSystem.structure?.frontend?.components?.length || 0}</li>
                        </ul>
                      </div>
                    </div>

                    <LiveSystem 
                      systemType={generatedSystem.structure?.backend?.framework || 'nodejs'} 
                      components={generatedSystem.structure?.frontend?.components || []}
                      customizations={{}}
                    />
                  </div>
                </motion.div>
              )}
              
              {activeTab === 'code' && (
                <motion.div
                  key="code"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* CodePreview removido - substituído por visualização do sistema */}
                <div className="text-center py-8">
                  <Code className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">Código Gerado</h3>
                  <p className="text-gray-500">O sistema foi gerado com sucesso!</p>
                </div>
                </motion.div>
              )}

              {activeTab === 'deploy' && (
                <motion.div
                  key="deploy"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="card">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">
                      🚀 Deploy e Execução do Sistema
                    </h3>
                    
                    {!executionResult ? (
                      <div className="text-center py-8">
                        <Rocket className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600 mb-6">
                          Clique no botão abaixo para executar e testar o sistema gerado
                        </p>
                        <button
                          onClick={handleExecuteProject}
                          disabled={isExecuting}
                          className="btn-primary text-lg px-8 py-3"
                        >
                          {isExecuting ? (
                            <>
                              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-2"></div>
                              Executando Sistema...
                            </>
                          ) : (
                            <>
                              <Rocket className="w-6 h-6 mr-2" />
                              Executar e Testar Sistema
                            </>
                          )}
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        <div className={`p-4 rounded-lg ${
                          executionResult.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
                        }`}>
                          <h4 className={`font-semibold mb-2 ${
                            executionResult.success ? 'text-green-800' : 'text-red-800'
                          }`}>
                            {executionResult.success ? '✅ Sistema Executado com Sucesso!' : '❌ Erro na Execução'}
                          </h4>
                          <p className={executionResult.success ? 'text-green-700' : 'text-red-700'}>
                            {executionResult.message}
                          </p>
                        </div>

                        {executionResult.logs && (
                          <div className="bg-gray-50 p-4 rounded-lg">
                            <h4 className="font-semibold text-gray-800 mb-2">📋 Logs de Execução</h4>
                            <div className="space-y-2">
                              {executionResult.logs.map((log: string, index: number) => (
                                <div key={index} className="text-sm text-gray-700 font-mono">
                                  {log}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {executionResult.urls && (
                          <div className="bg-blue-50 p-4 rounded-lg">
                            <h4 className="font-semibold text-blue-800 mb-2">🔗 URLs dos Serviços</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {executionResult.urls.frontend && (
                                <a 
                                  href={executionResult.urls.frontend} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="flex items-center p-3 bg-white rounded-lg border hover:border-blue-300 transition-colors"
                                >
                                  <Globe className="w-5 h-5 text-blue-600 mr-2" />
                                  <div>
                                    <div className="font-medium text-blue-800">Frontend</div>
                                    <div className="text-sm text-blue-600">{executionResult.urls.frontend}</div>
                                  </div>
                                </a>
                              )}
                              
                              {executionResult.urls.backend && (
                                <a 
                                  href={executionResult.urls.backend} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="flex items-center p-3 bg-white rounded-lg border hover:border-blue-300 transition-colors"
                                >
                                  <Server className="w-5 h-5 text-blue-600 mr-2" />
                                  <div>
                                    <div className="font-medium text-blue-800">Backend API</div>
                                    <div className="text-sm text-blue-600">{executionResult.urls.backend}</div>
                                  </div>
                                </a>
                              )}
                              
                              {executionResult.urls.swagger && (
                                <a 
                                  href={executionResult.urls.swagger} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="flex items-center p-3 bg-white rounded-lg border hover:border-blue-300 transition-colors"
                                >
                                  <Code className="w-5 h-5 text-blue-600 mr-2" />
                                  <div>
                                    <div className="font-medium text-blue-800">Documentação API</div>
                                    <div className="text-sm text-blue-600">{executionResult.urls.swagger}</div>
                                  </div>
                                </a>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
              
              {activeTab === 'settings' && (
                <motion.div
                  key="settings"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="card">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">
                      ⚙️ Configurações do Sistema
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Aqui você pode configurar detalhes específicos do seu sistema gerado.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <h4 className="font-semibold text-gray-800 mb-2">Informações do Projeto</h4>
                        <div className="space-y-2 text-sm text-gray-600">
                          <p><strong>ID:</strong> {generatedSystem.id || 'N/A'}</p>
                          <p><strong>Nome:</strong> {generatedSystem.projectName || generatedSystem.name || 'N/A'}</p>
                          <p><strong>Criado em:</strong> {generatedSystem.metadata?.createdAt ? new Date(generatedSystem.metadata.createdAt).toLocaleString() : 'N/A'}</p>
                          <p><strong>Status:</strong> {generatedSystem.metadata?.status || 'N/A'}</p>
                        </div>
                      </div>
                      
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <h4 className="font-semibold text-gray-800 mb-2">Estrutura Gerada</h4>
                        <div className="space-y-2 text-sm text-gray-600">
                          <p><strong>Arquivos:</strong> {generatedSystem.files ? Object.keys(generatedSystem.files).length : 0}</p>
                          <p><strong>Entidades DB:</strong> {generatedSystem.structure?.database?.entities?.length || 0}</p>
                          <p><strong>Endpoints API:</strong> {generatedSystem.structure?.backend?.endpoints?.length || 0}</p>
                          <p><strong>Componentes UI:</strong> {generatedSystem.structure?.frontend?.components?.length || 0}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Action Buttons */}
            <div className="flex justify-center space-x-4 mt-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
                onClick={handleExecuteProject}
                disabled={isExecuting}
              >
                {isExecuting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Executando...
                  </>
                ) : (
                  <>
                    <Rocket className="w-5 h-5 mr-2" />
                    Executar Sistema
                  </>
                )}
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary"
                onClick={() => setGeneratedSystem(null)}
              >
                Gerar Novo Sistema
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

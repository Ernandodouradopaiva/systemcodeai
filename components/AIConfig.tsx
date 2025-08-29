'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Settings, Key, TestTube, CheckCircle, AlertCircle, Loader, Brain, Zap, RefreshCw } from 'lucide-react'

interface AIConfigProps {
  onClose: () => void
}

interface ProviderStatus {
  configured: boolean
  available: boolean
  model: string
  error?: string
}

interface ProvidersStatus {
  openai: ProviderStatus
  gemini: ProviderStatus
}

export default function AIConfig({ onClose }: AIConfigProps) {
  const [openaiKey, setOpenaiKey] = useState('')
  const [geminiKey, setGeminiKey] = useState('')
  const [isTesting, setIsTesting] = useState(false)
  const [testResult, setTestResult] = useState<any>(null)
  const [configStatus, setConfigStatus] = useState<'loading' | 'configured' | 'not-configured' | 'error'>('loading')
  const [providersStatus, setProvidersStatus] = useState<ProvidersStatus | null>(null)
  const [selectedProvider, setSelectedProvider] = useState<'openai' | 'gemini' | 'auto'>('auto')

  useEffect(() => {
    checkConfigStatus()
  }, [])

  const checkConfigStatus = async () => {
    try {
      const response = await fetch('/api/projects/generate')
      const data = await response.json()
      
      if (data.success) {
        setProvidersStatus(data.providers)
        
        // Verifica se pelo menos um provedor está configurado
        const hasConfiguredProvider = data.providers.openai.configured || data.providers.gemini.configured
        setConfigStatus(hasConfiguredProvider ? 'configured' : 'not-configured')
      } else {
        setConfigStatus('error')
      }
    } catch (error) {
      setConfigStatus('error')
    }
  }

  const handleSaveOpenAIConfig = () => {
    if (openaiKey.trim()) {
      localStorage.setItem('openai_api_key', openaiKey)
      setOpenaiKey('')
      checkConfigStatus()
    }
  }

  const handleSaveGeminiConfig = () => {
    if (geminiKey.trim()) {
      localStorage.setItem('gemini_api_key', geminiKey)
      setGeminiKey('')
      checkConfigStatus()
    }
  }

  const handleTestAPI = async () => {
    setIsTesting(true)
    setTestResult(null)

    try {
      const response = await fetch('/api/projects/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          projectName: 'Teste Multi-IA',
          description: 'Sistema de teste simples para validar a integração com múltiplos provedores de IA',
          preferredProvider: selectedProvider === 'auto' ? undefined : selectedProvider
        })
      })

      const result = await response.json()
      setTestResult(result)
    } catch (error) {
      setTestResult({
        success: false,
        error: 'Erro na comunicação com a API'
      })
    } finally {
      setIsTesting(false)
    }
  }

  const getStatusIcon = (provider: 'openai' | 'gemini') => {
    const status = providersStatus?.[provider]
    if (!status) return <Loader className="w-6 h-6 text-gray-500 animate-spin" />
    
    if (status.configured && status.available) {
      return <CheckCircle className="w-6 h-6 text-green-500" />
    } else if (status.configured && !status.available) {
      return <AlertCircle className="w-6 h-6 text-yellow-500" />
    } else {
      return <AlertCircle className="w-6 h-6 text-red-500" />
    }
  }

  const getStatusText = (provider: 'openai' | 'gemini') => {
    const status = providersStatus?.[provider]
    if (!status) return 'Verificando...'
    
    if (status.configured && status.available) {
      return `${provider.toUpperCase()} Configurado e Funcionando`
    } else if (status.configured && !status.available) {
      return `${provider.toUpperCase()} Configurado mas Indisponível`
    } else {
      return `${provider.toUpperCase()} Não Configurado`
    }
  }

  const getOverallStatus = () => {
    if (!providersStatus) return 'Verificando...'
    
    const hasConfigured = providersStatus.openai.configured || providersStatus.gemini.configured
    const hasAvailable = providersStatus.openai.available || providersStatus.gemini.available
    
    if (hasConfigured && hasAvailable) {
      return 'Sistema Multi-IA Configurado e Funcionando'
    } else if (hasConfigured && !hasAvailable) {
      return 'Sistema Configurado mas Indisponível'
    } else {
      return 'Nenhum Provedor de IA Configurado'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
    >
      <motion.div
        initial={{ y: 20 }}
        animate={{ y: 0 }}
        className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <Brain className="w-6 h-6 text-primary-600" />
            <h2 className="text-xl font-bold text-gray-800">Configuração Multi-IA</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Status Geral */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center space-x-3 mb-2">
              <Zap className="w-6 h-6 text-blue-600" />
              <h3 className="font-semibold text-blue-800">Status do Sistema Multi-IA</h3>
            </div>
            <p className="text-sm text-blue-700">
              {getOverallStatus()}
            </p>
            <button
              onClick={checkConfigStatus}
              className="mt-2 flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors"
            >
              <RefreshCw className="w-4 h-4 mr-1" />
              Atualizar Status
            </button>
          </div>

          {/* Configuração OpenAI */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              {getStatusIcon('openai')}
              <h3 className="text-lg font-semibold text-gray-800">{getStatusText('openai')}</h3>
            </div>
            
            {providersStatus?.openai.error && (
              <div className="text-sm text-red-600 bg-red-50 p-2 rounded">
                Erro: {providersStatus.openai.error}
              </div>
            )}

            {!providersStatus?.openai.configured && (
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  OPENAI_API_KEY
                </label>
                <input
                  type="password"
                  value={openaiKey}
                  onChange={(e) => setOpenaiKey(e.target.value)}
                  placeholder="sk-..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500">
                  Obtenha sua chave em: <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">platform.openai.com</a>
                </p>
                <button
                  onClick={handleSaveOpenAIConfig}
                  disabled={!openaiKey.trim()}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Salvar Configuração OpenAI
                </button>
              </div>
            )}
          </div>

          {/* Configuração Gemini */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              {getStatusIcon('gemini')}
              <h3 className="text-lg font-semibold text-gray-800">{getStatusText('gemini')}</h3>
            </div>
            
            {providersStatus?.gemini.error && (
              <div className="text-sm text-red-600 bg-red-50 p-2 rounded">
                Erro: {providersStatus.gemini.error}
              </div>
            )}

            {!providersStatus?.gemini.configured && (
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  GEMINI_API_KEY
                </label>
                <input
                  type="password"
                  value={geminiKey}
                  onChange={(e) => setGeminiKey(e.target.value)}
                  placeholder="AIza..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500">
                  Obtenha sua chave em: <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">makersuite.google.com</a>
                </p>
                <button
                  onClick={handleSaveGeminiConfig}
                  disabled={!geminiKey.trim()}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Salvar Configuração Gemini
                </button>
              </div>
            )}
          </div>

          {/* Seleção de Provedor */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center space-x-2">
              <Settings className="w-5 h-5" />
              <span>Configuração de Provedor</span>
            </h3>
            
            <div className="space-y-3">
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="provider"
                  value="auto"
                  checked={selectedProvider === 'auto'}
                  onChange={(e) => setSelectedProvider(e.target.value as any)}
                  className="text-primary-600"
                />
                <span className="text-sm text-gray-700">
                  <strong>Automático</strong> - Sistema escolhe o melhor provedor disponível
                </span>
              </label>
              
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="provider"
                  value="openai"
                  checked={selectedProvider === 'openai'}
                  onChange={(e) => setSelectedProvider(e.target.value as any)}
                  className="text-primary-600"
                  disabled={!providersStatus?.openai.available}
                />
                <span className={`text-sm ${providersStatus?.openai.available ? 'text-gray-700' : 'text-gray-400'}`}>
                  <strong>OpenAI GPT-4</strong> - Usar exclusivamente OpenAI
                </span>
              </label>
              
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="provider"
                  value="gemini"
                  checked={selectedProvider === 'gemini'}
                  onChange={(e) => setSelectedProvider(e.target.value as any)}
                  className="text-primary-600"
                  disabled={!providersStatus?.gemini.available}
                />
                <span className={`text-sm ${providersStatus?.gemini.available ? 'text-gray-700' : 'text-gray-400'}`}>
                  <strong>Google Gemini</strong> - Usar exclusivamente Gemini
                </span>
              </label>
            </div>
          </div>

          {/* Teste da API */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center space-x-2">
              <TestTube className="w-5 h-5" />
              <span>Testar Integração</span>
            </h3>
            
            <p className="text-sm text-gray-600">
              Teste se a integração com os provedores de IA está funcionando corretamente.
            </p>

            <button
              onClick={handleTestAPI}
              disabled={isTesting || configStatus !== 'configured'}
              className="w-full btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isTesting ? (
                <>
                  <Loader className="w-4 h-4 mr-2 animate-spin" />
                  Testando...
                </>
              ) : (
                'Testar Sistema Multi-IA'
              )}
            </button>

            {/* Resultado do Teste */}
            {testResult && (
              <div className={`p-4 rounded-lg border ${
                testResult.success 
                  ? 'bg-green-50 border-green-200' 
                  : 'bg-red-50 border-red-200'
              }`}>
                <div className="flex items-center space-x-2 mb-2">
                  {testResult.success ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-600" />
                  )}
                  <h4 className={`font-semibold ${
                    testResult.success ? 'text-green-800' : 'text-red-800'
                  }`}>
                    {testResult.success ? 'Teste Bem-sucedido!' : 'Teste Falhou'}
                  </h4>
                </div>
                <p className={`text-sm ${
                  testResult.success ? 'text-green-700' : 'text-red-700'
                }`}>
                  {testResult.message || testResult.error}
                </p>
                {testResult.system && (
                  <div className="mt-3 p-3 bg-white rounded border">
                    <p className="text-xs text-gray-600">
                      <strong>Sistema Gerado:</strong> {testResult.system.projectName}
                    </p>
                    <p className="text-xs text-gray-600">
                      <strong>Provedor:</strong> {testResult.provider || testResult.system.metadata?.provider || 'N/A'}
                    </p>
                    <p className="text-xs text-gray-600">
                      <strong>Tokens Usados:</strong> {testResult.tokens || testResult.system.metadata?.tokens || 'N/A'}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Instruções */}
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <h3 className="font-semibold text-blue-800 mb-2">📋 Como Configurar</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-700">
              <div>
                <h4 className="font-semibold mb-1">OpenAI GPT-4:</h4>
                <ol className="list-decimal list-inside space-y-1">
                  <li>Acesse platform.openai.com</li>
                  <li>Vá para "API Keys"</li>
                  <li>Clique em "Create new secret key"</li>
                  <li>Copie a chave (sk-...)</li>
                </ol>
              </div>
              <div>
                <h4 className="font-semibold mb-1">Google Gemini:</h4>
                <ol className="list-decimal list-inside space-y-1">
                  <li>Acesse makersuite.google.com</li>
                  <li>Vá para "Get API key"</li>
                  <li>Clique em "Create API key"</li>
                  <li>Copie a chave (AIza...)</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Informações Importantes */}
          <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
            <h3 className="font-semibold text-yellow-800 mb-2">⚠️ Informações Importantes</h3>
            <ul className="text-sm text-yellow-700 space-y-1 list-disc list-inside">
              <li>Configure pelo menos um provedor de IA para usar o SystemCodeAI</li>
              <li>O modo automático escolhe o melhor provedor disponível</li>
              <li>Mantenha suas chaves seguras e não as compartilhe</li>
              <li>O uso das APIs tem custos associados</li>
              <li>Para produção, use variáveis de ambiente (.env.local)</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            Fechar
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

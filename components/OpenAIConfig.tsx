'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Settings, Key, TestTube, CheckCircle, AlertCircle, Loader } from 'lucide-react'

interface OpenAIConfigProps {
  onClose: () => void
}

export default function OpenAIConfig({ onClose }: OpenAIConfigProps) {
  const [apiKey, setApiKey] = useState('')
  const [isTesting, setIsTesting] = useState(false)
  const [testResult, setTestResult] = useState<any>(null)
  const [configStatus, setConfigStatus] = useState<'loading' | 'configured' | 'not-configured' | 'error'>('loading')

  useEffect(() => {
    checkConfigStatus()
  }, [])

  const checkConfigStatus = async () => {
    try {
      const response = await fetch('/api/projects/generate')
      const data = await response.json()
      
      if (data.success && data.openai?.configured) {
        setConfigStatus('configured')
      } else {
        setConfigStatus('not-configured')
      }
    } catch (error) {
      setConfigStatus('error')
    }
  }

  const handleSaveConfig = () => {
    if (apiKey.trim()) {
      // Em produção, você salvaria isso em um banco de dados ou variável de ambiente
      localStorage.setItem('openai_api_key', apiKey)
      setConfigStatus('configured')
      setApiKey('')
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
          projectName: 'Teste GPT-4',
          description: 'Sistema de teste simples para validar a integração com OpenAI'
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

  const getStatusIcon = () => {
    switch (configStatus) {
      case 'configured':
        return <CheckCircle className="w-6 h-6 text-green-500" />
      case 'not-configured':
        return <AlertCircle className="w-6 h-6 text-yellow-500" />
      case 'error':
        return <AlertCircle className="w-6 h-6 text-red-500" />
      default:
        return <Loader className="w-6 h-6 text-blue-500 animate-spin" />
    }
  }

  const getStatusText = () => {
    switch (configStatus) {
      case 'configured':
        return 'GPT-4 Configurado e Funcionando'
      case 'not-configured':
        return 'GPT-4 Não Configurado'
      case 'error':
        return 'Erro na Verificação'
      default:
        return 'Verificando Configuração...'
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
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <Settings className="w-6 h-6 text-primary-600" />
            <h2 className="text-xl font-bold text-gray-800">Configuração OpenAI GPT-4</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Status da Configuração */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center space-x-3 mb-2">
              {getStatusIcon()}
              <h3 className="font-semibold text-gray-800">{getStatusText()}</h3>
            </div>
            <p className="text-sm text-gray-600">
              {configStatus === 'configured' 
                ? 'Sua chave da API OpenAI está configurada e funcionando corretamente.'
                : configStatus === 'not-configured'
                ? 'Configure sua chave da API OpenAI para usar o GPT-4 no SystemCodeAI.'
                : 'Ocorreu um erro ao verificar a configuração.'
              }
            </p>
          </div>

          {/* Configuração da API Key */}
          {configStatus !== 'configured' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center space-x-2">
                <Key className="w-5 h-5" />
                <span>Chave da API OpenAI</span>
              </h3>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  OPENAI_API_KEY
                </label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="sk-..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500">
                  Obtenha sua chave em: <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">platform.openai.com</a>
                </p>
              </div>

              <button
                onClick={handleSaveConfig}
                disabled={!apiKey.trim()}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Salvar Configuração
              </button>
            </div>
          )}

          {/* Teste da API */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center space-x-2">
              <TestTube className="w-5 h-5" />
              <span>Testar Integração</span>
            </h3>
            
            <p className="text-sm text-gray-600">
              Teste se a integração com GPT-4 está funcionando corretamente.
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
                'Testar API OpenAI'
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
                      <strong>Tokens Usados:</strong> {testResult.system.metadata?.tokens || 'N/A'}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Instruções */}
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <h3 className="font-semibold text-blue-800 mb-2">📋 Como Configurar</h3>
            <ol className="text-sm text-blue-700 space-y-1 list-decimal list-inside">
              <li>Acesse <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="underline">platform.openai.com</a></li>
              <li>Faça login ou crie uma conta</li>
              <li>Vá para "API Keys" no menu lateral</li>
              <li>Clique em "Create new secret key"</li>
              <li>Copie a chave gerada (começa com "sk-")</li>
              <li>Cole a chave no campo acima e clique em "Salvar"</li>
              <li>Teste a integração clicando em "Testar API OpenAI"</li>
            </ol>
          </div>

          {/* Informações Importantes */}
          <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
            <h3 className="font-semibold text-yellow-800 mb-2">⚠️ Informações Importantes</h3>
            <ul className="text-sm text-yellow-700 space-y-1 list-disc list-inside">
              <li>A chave da API é necessária para usar o GPT-4 no SystemCodeAI</li>
              <li>Mantenha sua chave segura e não a compartilhe</li>
              <li>O uso da API OpenAI tem custos associados</li>
              <li>Configure limites de uso na plataforma OpenAI</li>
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

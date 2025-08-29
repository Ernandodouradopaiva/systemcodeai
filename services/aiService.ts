import { openaiService } from './openaiService'
import { geminiService } from './geminiService'

export type AIProvider = 'openai' | 'gemini' | 'auto'

export interface AIServiceConfig {
  defaultProvider: AIProvider
  fallbackProvider?: AIProvider
  enableHybridMode: boolean
  maxRetries: number
}

export interface SystemAnalysis {
  systemType: string
  features: string[]
  databaseEntities: string[]
  apiEndpoints: string[]
  frontendComponents: string[]
  securityRequirements: string[]
}

export interface CodeGenerationRequest {
  description: string
  projectName: string
  requirements?: string[]
  preferredProvider?: AIProvider
}

export interface GeneratedCode {
  analysis: SystemAnalysis
  code: any
  metadata: {
    generatedAt: string
    model: string
    tokens: number
    provider: string
    retryCount?: number
  }
}

export class AIService {
  private config: AIServiceConfig

  constructor(config: AIServiceConfig = {
    defaultProvider: 'auto',
    fallbackProvider: 'openai',
    enableHybridMode: true,
    maxRetries: 3
  }) {
    this.config = config
  }

  /**
   * Analisa uma descrição de sistema usando o provedor de IA configurado
   */
  async analyzeSystem(description: string, provider?: AIProvider): Promise<SystemAnalysis> {
    const selectedProvider = provider || this.config.defaultProvider
    
    try {
      if (selectedProvider === 'openai') {
        return await openaiService.analyzeSystem(description)
      } else if (selectedProvider === 'gemini') {
        return await geminiService.analyzeSystem(description)
      } else {
        // Modo auto - tenta o provedor padrão primeiro
        return await this.analyzeSystemWithFallback(description)
      }
    } catch (error) {
      console.error(`Erro na análise com ${selectedProvider}:`, error)
      
      if (this.config.fallbackProvider && selectedProvider !== this.config.fallbackProvider) {
        console.log(`Tentando com provedor alternativo: ${this.config.fallbackProvider}`)
        return await this.analyzeSystem(description, this.config.fallbackProvider)
      }
      
      throw error
    }
  }

  /**
   * Gera código completo usando o provedor de IA configurado
   */
  async generateCode(analysis: SystemAnalysis, request: CodeGenerationRequest): Promise<GeneratedCode> {
    const selectedProvider = request.preferredProvider || this.config.defaultProvider
    
    try {
      if (selectedProvider === 'openai') {
        const result = await openaiService.generateCode(analysis, request)
        return {
          ...result,
          metadata: {
            ...result.metadata,
            provider: 'openai'
          }
        }
      } else if (selectedProvider === 'gemini') {
        const result = await geminiService.generateCode(analysis, request)
        return {
          ...result,
          metadata: {
            ...result.metadata,
            provider: 'gemini'
          }
        }
      } else {
        // Modo auto - tenta o provedor padrão primeiro
        return await this.generateCodeWithFallback(analysis, request)
      }
    } catch (error) {
      console.error(`Erro na geração com ${selectedProvider}:`, error)
      
      if (this.config.fallbackProvider && selectedProvider !== this.config.fallbackProvider) {
        console.log(`Tentando com provedor alternativo: ${this.config.fallbackProvider}`)
        return await this.generateCode(analysis, {
          ...request,
          preferredProvider: this.config.fallbackProvider
        })
      }
      
      throw error
    }
  }

  /**
   * Chat assistente usando o provedor de IA configurado
   */
  async chatAssistant(messages: any[], provider?: AIProvider): Promise<string> {
    const selectedProvider = provider || this.config.defaultProvider
    
    try {
      if (selectedProvider === 'openai') {
        return await openaiService.chatAssistant(messages)
      } else if (selectedProvider === 'gemini') {
        return await geminiService.chatAssistant(messages)
      } else {
        // Modo auto - tenta o provedor padrão primeiro
        return await this.chatAssistantWithFallback(messages)
      }
    } catch (error) {
      console.error(`Erro no chat com ${selectedProvider}:`, error)
      
      if (this.config.fallbackProvider && selectedProvider !== this.config.fallbackProvider) {
        console.log(`Tentando com provedor alternativo: ${this.config.fallbackProvider}`)
        return await this.chatAssistant(messages, this.config.fallbackProvider)
      }
      
      throw error
    }
  }

  /**
   * Modo híbrido - combina resultados de ambos os provedores
   */
  async generateCodeHybrid(analysis: SystemAnalysis, request: CodeGenerationRequest): Promise<GeneratedCode> {
    if (!this.config.enableHybridMode) {
      throw new Error('Modo híbrido não está habilitado')
    }

    try {
      console.log('🔄 Iniciando geração híbrida...')
      
      // Gera código com ambos os provedores em paralelo
      const [openaiResult, geminiResult] = await Promise.allSettled([
        openaiService.generateCode(analysis, request),
        geminiService.generateCode(analysis, request)
      ])

      // Analisa os resultados
      const results = []
      if (openaiResult.status === 'fulfilled') {
        results.push({ provider: 'openai', result: openaiResult.value })
      }
      if (geminiResult.status === 'fulfilled') {
        results.push({ provider: 'gemini', result: geminiResult.value })
      }

      if (results.length === 0) {
        throw new Error('Nenhum provedor de IA conseguiu gerar código')
      }

      // Seleciona o melhor resultado baseado em critérios
      const bestResult = this.selectBestResult(results, analysis)
      
      console.log(`✅ Geração híbrida concluída. Provedor selecionado: ${bestResult.provider}`)
      
      return {
        ...bestResult.result,
        metadata: {
          ...bestResult.result.metadata,
          provider: `hybrid-${bestResult.provider}`,
          hybridMode: true,
          allProviders: results.map(r => r.provider)
        }
      }
    } catch (error) {
      console.error('Erro na geração híbrida:', error)
      throw error
    }
  }

  /**
   * Verifica o status de todos os provedores de IA
   */
  async checkProviderStatus(): Promise<{
    openai: { available: boolean; error?: string }
    gemini: { available: boolean; error?: string }
  }> {
    const status = {
      openai: { available: false, error: undefined as string | undefined },
      gemini: { available: false, error: undefined as string | undefined }
    }

    // Testa OpenAI
    try {
      await openaiService.analyzeSystem('Teste de conectividade')
      status.openai.available = true
    } catch (error) {
      status.openai.error = error instanceof Error ? error.message : 'Erro desconhecido'
    }

    // Testa Gemini
    try {
      await geminiService.analyzeSystem('Teste de conectividade')
      status.gemini.available = true
    } catch (error) {
      status.gemini.error = error instanceof Error ? error.message : 'Erro desconhecido'
    }

    return status
  }

  /**
   * Obtém estatísticas de uso dos provedores
   */
  async getUsageStats(): Promise<{
    openai: { totalTokens: number; requests: number }
    gemini: { totalTokens: number; requests: number }
  }> {
    // Implementar coleta de estatísticas de uso
    return {
      openai: { totalTokens: 0, requests: 0 },
      gemini: { totalTokens: 0, requests: 0 }
    }
  }

  // Métodos privados para fallback e seleção de resultados

  private async analyzeSystemWithFallback(description: string): Promise<SystemAnalysis> {
    try {
      return await openaiService.analyzeSystem(description)
    } catch (error) {
      console.log('Fallback para Gemini...')
      return await geminiService.analyzeSystem(description)
    }
  }

  private async generateCodeWithFallback(analysis: SystemAnalysis, request: CodeGenerationRequest): Promise<GeneratedCode> {
    try {
      const result = await openaiService.generateCode(analysis, request)
      return {
        ...result,
        metadata: {
          ...result.metadata,
          provider: 'openai'
        }
      }
    } catch (error) {
      console.log('Fallback para Gemini...')
      const result = await geminiService.generateCode(analysis, request)
      return {
        ...result,
        metadata: {
          ...result.metadata,
          provider: 'gemini'
        }
      }
    }
  }

  private async chatAssistantWithFallback(messages: any[]): Promise<string> {
    try {
      return await openaiService.chatAssistant(messages)
    } catch (error) {
      console.log('Fallback para Gemini...')
      return await geminiService.chatAssistant(messages)
    }
  }

  private selectBestResult(results: Array<{ provider: string; result: any }>, analysis: SystemAnalysis): { provider: string; result: any } {
    // Lógica para selecionar o melhor resultado
    // Por enquanto, retorna o primeiro disponível
    // Pode ser melhorada com critérios como:
    // - Qualidade do código gerado
    // - Número de tokens usados
    // - Tempo de resposta
    // - Confiança da IA
    
    return results[0]
  }

  // Configuração dinâmica
  updateConfig(newConfig: Partial<AIServiceConfig>) {
    this.config = { ...this.config, ...newConfig }
  }

  getConfig(): AIServiceConfig {
    return { ...this.config }
  }
}

// Instância singleton do serviço unificado
export const aiService = new AIService()

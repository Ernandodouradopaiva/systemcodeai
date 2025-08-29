import { geminiConfig, validateGeminiConfig, getGeminiApiUrl } from '@/config/gemini'

interface GeminiMessage {
  role: 'user' | 'model'
  parts: Array<{
    text: string
  }>
}

interface GeminiResponse {
  content: string
  usage?: {
    prompt_tokens: number
    completion_tokens: number
    total_tokens: number
  }
}

interface CodeGenerationRequest {
  description: string
  projectName: string
  requirements?: string[]
}

interface SystemAnalysis {
  systemType: string
  features: string[]
  databaseEntities: string[]
  apiEndpoints: string[]
  frontendComponents: string[]
  securityRequirements: string[]
}

export class GeminiService {
  private apiKey: string
  private model: string
  private maxTokens: number
  private temperature: number

  constructor() {
    validateGeminiConfig()
    this.apiKey = geminiConfig.apiKey
    this.model = geminiConfig.model
    this.maxTokens = geminiConfig.maxTokens
    this.temperature = geminiConfig.temperature
  }

  /**
   * Analisa uma descrição de sistema usando Gemini
   */
  async analyzeSystem(description: string): Promise<SystemAnalysis> {
    try {
      const prompt = geminiConfig.prompts.systemAnalysis.replace('{description}', description)
      
      const response = await this.makeGeminiRequest([
        {
          role: 'user',
          parts: [{ text: prompt }]
        }
      ])

      // Parse da resposta para extrair informações estruturadas
      const analysis = this.parseSystemAnalysis(response.content)
      
      return analysis
    } catch (error) {
      console.error('Erro na análise do sistema com Gemini:', error)
      throw new Error('Falha na análise do sistema com IA')
    }
  }

  /**
   * Gera código completo baseado na análise
   */
  async generateCode(analysis: SystemAnalysis, request: CodeGenerationRequest): Promise<any> {
    try {
      const prompt = `Com base na análise:
      - Tipo: ${analysis.systemType}
      - Features: ${analysis.features.join(', ')}
      - Entidades: ${analysis.databaseEntities.join(', ')}
      - Endpoints: ${analysis.apiEndpoints.join(', ')}
      - Componentes: ${analysis.frontendComponents.join(', ')}
      
      Gere o código completo para o projeto: ${request.projectName}
      Descrição: ${request.description}
      
      Inclua:
      1. Estrutura de pastas
      2. Código backend Node.js
      3. Código frontend React
      4. Configurações de banco
      5. Docker files
      6. Documentação`

      const response = await this.makeGeminiRequest([
        {
          role: 'user',
          parts: [{ text: prompt }]
        }
      ])

      // Parse da resposta para extrair código estruturado
      const generatedCode = this.parseGeneratedCode(response.content)
      
      return {
        analysis,
        code: generatedCode,
        metadata: {
          generatedAt: new Date().toISOString(),
          model: this.model,
          tokens: response.usage?.total_tokens || 0,
          provider: 'gemini'
        }
      }
    } catch (error) {
      console.error('Erro na geração de código com Gemini:', error)
      throw new Error('Falha na geração de código com IA')
    }
  }

  /**
   * Chat assistente para refinar sistemas
   */
  async chatAssistant(messages: GeminiMessage[]): Promise<string> {
    try {
      const response = await this.makeGeminiRequest([
        {
          role: 'user',
          parts: [{ text: geminiConfig.prompts.chatAssistant }]
        },
        ...messages
      ])

      return response.content
    } catch (error) {
      console.error('Erro no chat assistente Gemini:', error)
      throw new Error('Falha na comunicação com o assistente IA')
    }
  }

  /**
   * Faz requisição para a API Gemini
   */
  private async makeGeminiRequest(messages: GeminiMessage[]): Promise<GeminiResponse> {
    if (!this.apiKey || this.apiKey === 'sua_chave_api_gemini_aqui') {
      throw new Error('GEMINI_API_KEY não configurada')
    }

    const apiUrl = getGeminiApiUrl(this.model)
    
    const requestBody = {
      contents: messages,
      generationConfig: {
        temperature: this.temperature,
        maxOutputTokens: this.maxTokens,
        topP: 0.8,
        topK: 40
      },
      safetySettings: [
        {
          category: 'HARM_CATEGORY_HARASSMENT',
          threshold: 'BLOCK_MEDIUM_AND_ABOVE'
        },
        {
          category: 'HARM_CATEGORY_HATE_SPEECH',
          threshold: 'BLOCK_MEDIUM_AND_ABOVE'
        },
        {
          category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
          threshold: 'BLOCK_MEDIUM_AND_ABOVE'
        },
        {
          category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
          threshold: 'BLOCK_MEDIUM_AND_ABOVE'
        }
      ]
    }

    const response = await fetch(`${apiUrl}?key=${this.apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(`Erro Gemini: ${error.error?.message || 'Erro desconhecido'}`)
    }

    const data = await response.json()
    
    return {
      content: data.candidates[0].content.parts[0].text,
      usage: {
        prompt_tokens: data.usageMetadata?.promptTokenCount || 0,
        completion_tokens: data.usageMetadata?.candidatesTokenCount || 0,
        total_tokens: data.usageMetadata?.totalTokenCount || 0
      }
    }
  }

  /**
   * Parse da análise do sistema
   */
  private parseSystemAnalysis(content: string): SystemAnalysis {
    // Implementação básica - pode ser melhorada com parsing mais inteligente
    return {
      systemType: this.extractSystemType(content),
      features: this.extractFeatures(content),
      databaseEntities: this.extractDatabaseEntities(content),
      apiEndpoints: this.extractApiEndpoints(content),
      frontendComponents: this.extractFrontendComponents(content),
      securityRequirements: this.extractSecurityRequirements(content)
    }
  }

  /**
   * Parse do código gerado
   */
  private parseGeneratedCode(content: string): any {
    // Implementação básica - pode ser melhorada com parsing mais inteligente
    return {
      structure: this.extractProjectStructure(content),
      backend: this.extractBackendCode(content),
      frontend: this.extractFrontendCode(content),
      database: this.extractDatabaseConfig(content),
      docker: this.extractDockerConfig(content),
      documentation: this.extractDocumentation(content)
    }
  }

  // Métodos auxiliares para extração de informações
  private extractSystemType(content: string): string {
    const match = content.match(/tipo[:\s]+([^\n]+)/i)
    return match ? match[1].trim() : 'Sistema Web'
  }

  private extractFeatures(content: string): string[] {
    const features = content.match(/funcionalidades?[:\s]+([^\n]+)/gi)
    return features ? features.map(f => f.replace(/funcionalidades?[:\s]+/i, '').trim()) : []
  }

  private extractDatabaseEntities(content: string): string[] {
    const entities = content.match(/entidades?[:\s]+([^\n]+)/gi)
    return entities ? entities.map(e => e.replace(/entidades?[:\s]+/i, '').trim()) : []
  }

  private extractApiEndpoints(content: string): string[] {
    const endpoints = content.match(/endpoints?[:\s]+([^\n]+)/gi)
    return endpoints ? endpoints.map(e => e.replace(/endpoints?[:\s]+/i, '').trim()) : []
  }

  private extractFrontendComponents(content: string): string[] {
    const components = content.match(/componentes?[:\s]+([^\n]+)/gi)
    return components ? components.map(c => c.replace(/componentes?[:\s]+/i, '').trim()) : []
  }

  private extractSecurityRequirements(content: string): string[] {
    const security = content.match(/segurança[:\s]+([^\n]+)/gi)
    return security ? security.map(s => s.replace(/segurança[:\s]+/i, '').trim()) : []
  }

  private extractProjectStructure(content: string): any {
    // Implementar parsing da estrutura de pastas
    return { folders: [], files: [] }
  }

  private extractBackendCode(content: string): any {
    // Implementar parsing do código backend
    return { app: '', routes: [], controllers: [] }
  }

  private extractFrontendCode(content: string): any {
    // Implementar parsing do código frontend
    return { components: [], pages: [], styles: [] }
  }

  private extractDatabaseConfig(content: string): any {
    // Implementar parsing da configuração do banco
    return { schema: '', migrations: [] }
  }

  private extractDockerConfig(content: string): any {
    // Implementar parsing da configuração Docker
    return { dockerfile: '', compose: '' }
  }

  private extractDocumentation(content: string): any {
    // Implementar parsing da documentação
    return { readme: '', api: '' }
  }
}

// Instância singleton do serviço
export const geminiService = new GeminiService()

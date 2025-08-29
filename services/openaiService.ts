import { openaiConfig, validateOpenAIConfig } from '@/config/openai'

interface OpenAIMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

interface OpenAIResponse {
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

export class OpenAIService {
  private apiKey: string
  private model: string
  private maxTokens: number
  private temperature: number

  constructor() {
    validateOpenAIConfig()
    this.apiKey = openaiConfig.apiKey
    this.model = openaiConfig.model
    this.maxTokens = openaiConfig.maxTokens
    this.temperature = openaiConfig.temperature
  }

  /**
   * Analisa uma descrição de sistema usando GPT-4
   */
  async analyzeSystem(description: string): Promise<SystemAnalysis> {
    try {
      const prompt = openaiConfig.prompts.systemAnalysis.replace('{description}', description)
      
      const response = await this.makeOpenAIRequest([
        { role: 'system', content: openaiConfig.prompts.systemAnalysis },
        { role: 'user', content: `Analise esta descrição: ${description}` }
      ])

      // Parse da resposta para extrair informações estruturadas
      const analysis = this.parseSystemAnalysis(response.content)
      
      return analysis
    } catch (error) {
      console.error('Erro na análise do sistema:', error)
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

      const response = await this.makeOpenAIRequest([
        { role: 'system', content: openaiConfig.prompts.codeGeneration },
        { role: 'user', content: prompt }
      ])

      // Parse da resposta para extrair código estruturado
      const generatedCode = this.parseGeneratedCode(response.content)
      
      return {
        analysis,
        code: generatedCode,
        metadata: {
          generatedAt: new Date().toISOString(),
          model: this.model,
          tokens: response.usage?.total_tokens || 0
        }
      }
    } catch (error) {
      console.error('Erro na geração de código:', error)
      throw new Error('Falha na geração de código com IA')
    }
  }

  /**
   * Chat assistente para refinar sistemas
   */
  async chatAssistant(messages: OpenAIMessage[]): Promise<string> {
    try {
      const response = await this.makeOpenAIRequest([
        { role: 'system', content: openaiConfig.prompts.chatAssistant },
        ...messages
      ])

      return response.content
    } catch (error) {
      console.error('Erro no chat assistente:', error)
      throw new Error('Falha na comunicação com o assistente IA')
    }
  }

  /**
   * Faz requisição para a API OpenAI
   */
  private async makeOpenAIRequest(messages: OpenAIMessage[]): Promise<OpenAIResponse> {
    if (!this.apiKey || this.apiKey === 'sua_chave_api_aqui') {
      throw new Error('OPENAI_API_KEY não configurada')
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: this.model,
        messages,
        max_tokens: this.maxTokens,
        temperature: this.temperature,
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(`Erro OpenAI: ${error.error?.message || 'Erro desconhecido'}`)
    }

    const data = await response.json()
    
    return {
      content: data.choices[0].message.content,
      usage: data.usage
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
export const openaiService = new OpenAIService()

export const geminiConfig = {
  // Configurações da API Google Gemini
  apiKey: process.env.GEMINI_API_KEY || 'sua_chave_api_gemini_aqui',
  model: process.env.GEMINI_MODEL || 'gemini-pro',
  maxTokens: parseInt(process.env.GEMINI_MAX_TOKENS || '8000'),
  temperature: parseFloat(process.env.GEMINI_TEMPERATURE || '0.7'),
  
  // Configurações específicas para geração de código
  codeGeneration: {
    systemPrompt: `Você é o SystemCodeAI, um assistente especializado em criar sistemas web completos.
    
    Suas responsabilidades incluem:
    1. Analisar descrições de usuários para entender requisitos de sistemas
    2. Gerar código completo para frontend (React), backend (Node.js) e banco de dados
    3. Criar estruturas de arquivos organizadas e profissionais
    4. Implementar boas práticas de desenvolvimento e segurança
    5. Fornecer documentação clara e comentários no código
    
    Sempre responda em português e seja detalhado em suas explicações.
    
    IMPORTANTE: Gere código funcional e bem estruturado, seguindo padrões modernos de desenvolvimento.`,
    
    maxRetries: 3,
    timeout: 60000, // 60 segundos
  },
  
  // Configurações de prompts específicos
  prompts: {
    systemAnalysis: `Analise a seguinte descrição de sistema e identifique:
    1. Tipo de sistema (e-commerce, CMS, dashboard, etc.)
    2. Funcionalidades principais
    3. Entidades do banco de dados
    4. Endpoints da API necessários
    5. Componentes do frontend
    6. Requisitos de segurança e autenticação
    
    Descrição: {description}
    
    Responda em formato estruturado e claro.`,
    
    codeGeneration: `Com base na análise anterior, gere o código completo para:
    1. Estrutura de pastas do projeto
    2. Backend Node.js com Express
    3. Frontend React com TypeScript
    4. Configurações de banco de dados
    5. Docker e docker-compose
    6. Documentação Swagger
    
    Gere código funcional e bem comentado.`,
    
    chatAssistant: `Você é um assistente de desenvolvimento que ajuda a refinar sistemas web.
    Responda perguntas sobre funcionalidades, design, arquitetura e implementação.
    Seja técnico mas acessível, sempre em português.
    
    Forneça exemplos práticos e sugestões de melhoria quando apropriado.`
  },
  
  // Configurações de segurança e rate limiting
  security: {
    maxRequestsPerMinute: parseInt(process.env.GEMINI_RATE_LIMIT || '60'),
    requestTimeout: parseInt(process.env.GEMINI_REQUEST_TIMEOUT || '30000'),
  }
}

// Função para validar a configuração
export function validateGeminiConfig() {
  const requiredFields = ['apiKey', 'model']
  const missingFields = requiredFields.filter(field => !geminiConfig[field as keyof typeof geminiConfig])
  
  if (missingFields.length > 0) {
    throw new Error(`Campos obrigatórios do Gemini não configurados: ${missingFields.join(', ')}`)
  }
  
  if (geminiConfig.apiKey === 'sua_chave_api_gemini_aqui') {
    console.warn('⚠️  GEMINI_API_KEY não foi configurada. Configure sua chave da API Google Gemini.')
  }
  
  return true
}

// Função para obter configuração segura (sem expor a chave da API)
export function getSecureGeminiConfig() {
  const { apiKey, ...secureConfig } = geminiConfig
  return {
    ...secureConfig,
    hasApiKey: !!apiKey && apiKey !== 'sua_chave_api_gemini_aqui'
  }
}

// Função para obter URL da API baseada no modelo
export function getGeminiApiUrl(model: string = 'gemini-pro') {
  const baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models'
  return `${baseUrl}/${model}:generateContent`
}

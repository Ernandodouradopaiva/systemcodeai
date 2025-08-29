export const openaiConfig = {
  // Configurações da API OpenAI
  apiKey: process.env.OPENAI_API_KEY || 'sua_chave_api_aqui',
  model: process.env.OPENAI_MODEL || 'gpt-4',
  maxTokens: parseInt(process.env.OPENAI_MAX_TOKENS || '4000'),
  temperature: parseFloat(process.env.OPENAI_TEMPERATURE || '0.7'),
  
  // Configurações específicas para geração de código
  codeGeneration: {
    systemPrompt: `Você é o SystemCodeAI, um assistente especializado em criar sistemas web completos.
    
    Suas responsabilidades incluem:
    1. Analisar descrições de usuários para entender requisitos de sistemas
    2. Gerar código completo para frontend (React), backend (Node.js) e banco de dados
    3. Criar estruturas de arquivos organizadas e profissionais
    4. Implementar boas práticas de desenvolvimento e segurança
    5. Fornecer documentação clara e comentários no código
    
    Sempre responda em português e seja detalhado em suas explicações.`,
    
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
    
    Descrição: {description}`,
    
    codeGeneration: `Com base na análise anterior, gere o código completo para:
    1. Estrutura de pastas do projeto
    2. Backend Node.js com Express
    3. Frontend React com TypeScript
    4. Configurações de banco de dados
    5. Docker e docker-compose
    6. Documentação Swagger`,
    
    chatAssistant: `Você é um assistente de desenvolvimento que ajuda a refinar sistemas web.
    Responda perguntas sobre funcionalidades, design, arquitetura e implementação.
    Seja técnico mas acessível, sempre em português.`
  }
}

// Função para validar a configuração
export function validateOpenAIConfig() {
  const requiredFields = ['apiKey', 'model']
  const missingFields = requiredFields.filter(field => !openaiConfig[field as keyof typeof openaiConfig])
  
  if (missingFields.length > 0) {
    throw new Error(`Campos obrigatórios da OpenAI não configurados: ${missingFields.join(', ')}`)
  }
  
  if (openaiConfig.apiKey === 'sua_chave_api_aqui') {
    console.warn('⚠️  OPENAI_API_KEY não foi configurada. Configure sua chave da API OpenAI.')
  }
  
  return true
}

// Função para obter configuração segura (sem expor a chave da API)
export function getSecureConfig() {
  const { apiKey, ...secureConfig } = openaiConfig
  return {
    ...secureConfig,
    hasApiKey: !!apiKey && apiKey !== 'sua_chave_api_aqui'
  }
}

import { NextRequest, NextResponse } from 'next/server'
import { aiService, AIProvider } from '@/services/aiService'
import { validateOpenAIConfig } from '@/config/openai'
import { validateGeminiConfig } from '@/config/gemini'

export async function POST(request: NextRequest) {
  try {
    // Validar configuração de pelo menos um provedor de IA
    let hasValidProvider = false
    let providerErrors: string[] = []

    try {
      validateOpenAIConfig()
      hasValidProvider = true
    } catch (error) {
      providerErrors.push('OpenAI: ' + (error instanceof Error ? error.message : 'Erro desconhecido'))
    }

    try {
      validateGeminiConfig()
      hasValidProvider = true
    } catch (error) {
      providerErrors.push('Gemini: ' + (error instanceof Error ? error.message : 'Erro desconhecido'))
    }

    if (!hasValidProvider) {
      return NextResponse.json({
        success: false,
        error: 'Nenhum provedor de IA configurado. Configure OPENAI_API_KEY ou GEMINI_API_KEY no arquivo .env.local',
        details: providerErrors
      }, { status: 500 })
    }

    const { projectName, description, preferredProvider } = await request.json()

    if (!projectName || !description) {
      return NextResponse.json({
        success: false,
        error: 'Nome do projeto e descrição são obrigatórios'
      }, { status: 400 })
    }

    console.log(`🚀 Iniciando geração do projeto: ${projectName}`)
    console.log(`📝 Descrição: ${description}`)
    console.log(`🤖 Provedor preferido: ${preferredProvider || 'auto'}`)

    // 1. Análise do sistema com IA
    console.log('🔍 Analisando sistema com IA...')
    const analysis = await aiService.analyzeSystem(description, preferredProvider as AIProvider)
    
    console.log('✅ Análise concluída:', {
      type: analysis.systemType,
      features: analysis.features.length,
      entities: analysis.databaseEntities.length,
      endpoints: analysis.apiEndpoints.length,
      components: analysis.frontendComponents.length
    })

    // 2. Geração de código com IA
    console.log('💻 Gerando código com IA...')
    const generatedCode = await aiService.generateCode(analysis, {
      projectName,
      description,
      preferredProvider: preferredProvider as AIProvider
    })

    console.log('✅ Código gerado com sucesso')
    console.log(`🎯 Provedor utilizado: ${generatedCode.metadata.provider}`)

    // 3. Estrutura do projeto gerado
    const generatedSystem = {
      id: `project_${Date.now()}`,
      projectName,
      description,
      metadata: {
        createdAt: new Date().toISOString(),
        status: 'generated',
        model: generatedCode.metadata.model,
        tokens: generatedCode.metadata.tokens,
        provider: generatedCode.metadata.provider,
        hybridMode: (generatedCode.metadata as any).hybridMode || false
      },
      structure: {
        systemType: analysis.systemType,
        backend: {
          framework: 'nodejs',
          port: 5000,
          database: 'postgresql',
          features: analysis.features,
          endpoints: analysis.apiEndpoints
        },
        frontend: {
          framework: 'react',
          port: 3000,
          components: analysis.frontendComponents
        },
        database: {
          entities: analysis.databaseEntities,
          relationships: []
        }
      },
      files: {
        // Aqui você pode adicionar os arquivos gerados
        'README.md': '# Projeto Gerado pelo SystemCodeAI',
        'package.json': '{}',
        'docker-compose.yml': '# Docker Compose'
      },
      analysis: analysis,
      generatedCode: generatedCode
    }

    console.log('🎉 Sistema gerado com sucesso!')

    return NextResponse.json({
      success: true,
      system: generatedSystem,
      message: `Sistema "${projectName}" gerado com sucesso usando ${generatedCode.metadata.provider}!`,
      provider: generatedCode.metadata.provider,
      tokens: generatedCode.metadata.tokens
    })

  } catch (error) {
    console.error('❌ Erro na geração do projeto:', error)
    
    let errorMessage = 'Erro interno na geração do projeto'
    let statusCode = 500

    if (error instanceof Error) {
      if (error.message.includes('OPENAI_API_KEY') || error.message.includes('GEMINI_API_KEY')) {
        errorMessage = 'Chave da API não configurada'
        statusCode = 401
      } else if (error.message.includes('Falha na análise')) {
        errorMessage = 'Erro na análise do sistema com IA'
        statusCode = 422
      } else if (error.message.includes('Falha na geração')) {
        errorMessage = 'Erro na geração de código com IA'
        statusCode = 422
      } else {
        errorMessage = error.message
      }
    }

    return NextResponse.json({
      success: false,
      error: errorMessage,
      details: process.env.NODE_ENV === 'development' ? error : undefined
    }, { status: statusCode })
  }
}

export async function GET() {
  try {
    // Verificar status de todos os provedores
    const providerStatus = await aiService.checkProviderStatus()
    
    return NextResponse.json({
      success: true,
      message: 'API de geração de projetos funcionando',
      providers: {
        openai: {
          configured: process.env.OPENAI_API_KEY ? true : false,
          available: providerStatus.openai.available,
          model: process.env.OPENAI_MODEL || 'gpt-4',
          error: providerStatus.openai.error
        },
        gemini: {
          configured: process.env.GEMINI_API_KEY ? true : false,
          available: providerStatus.gemini.available,
          model: process.env.GEMINI_MODEL || 'gemini-pro',
          error: providerStatus.gemini.error
        }
      },
      config: {
        defaultProvider: 'auto',
        enableHybridMode: true,
        maxRetries: 3
      }
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Erro ao verificar status dos provedores',
      details: process.env.NODE_ENV === 'development' ? error : undefined
    }, { status: 500 })
  }
}

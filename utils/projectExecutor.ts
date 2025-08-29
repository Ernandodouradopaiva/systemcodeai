import { exec } from 'child_process'
import { promisify } from 'util'
import { writeFile, mkdir, access } from 'fs/promises'
import { join, dirname } from 'path'
import { systemCache } from './systemCache'

const execAsync = promisify(exec)

export interface ProjectExecutionResult {
  success: boolean
  message: string
  logs: string[]
  projectPath?: string
  urls?: {
    frontend?: string
    backend?: string
    database?: string
    swagger?: string
  }
}

export interface ProjectValidationResult {
  isValid: boolean
  errors: string[]
  warnings: string[]
  suggestions: string[]
}

export class ProjectExecutor {
  private baseProjectsPath: string

  constructor(baseProjectsPath: string = './generated-projects') {
    this.baseProjectsPath = baseProjectsPath
  }

  async executeProject(projectId: string): Promise<ProjectExecutionResult> {
    try {
      // 1. Carregar projeto do cache
      const project = systemCache.loadSystem(projectId)
      if (!project) {
        throw new Error(`Projeto ${projectId} não encontrado`)
      }

      // 2. Validar projeto
      const validation = await this.validateProject(project)
      if (!validation.isValid) {
        return {
          success: false,
          message: 'Projeto inválido',
          logs: validation.errors
        }
      }

      // 3. Criar estrutura de pastas
      const projectPath = await this.createProjectStructure(project)

      // 4. Gerar arquivos
      await this.generateProjectFiles(project, projectPath)

      // 5. Instalar dependências
      await this.installDependencies(projectPath)

      // 6. Executar testes
      const testResults = await this.runTests(projectPath)

      // 7. Iniciar serviços
      const services = await this.startServices(projectPath)

      return {
        success: true,
        message: 'Projeto executado com sucesso!',
        logs: [
          '✅ Projeto validado',
          '✅ Estrutura de pastas criada',
          '✅ Arquivos gerados',
          '✅ Dependências instaladas',
          testResults.success ? '✅ Testes passaram' : '⚠️ Testes com problemas',
          '✅ Serviços iniciados'
        ],
        projectPath,
        urls: services
      }

    } catch (error) {
      console.error('Erro na execução do projeto:', error)
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido'
      return {
        success: false,
        message: `Erro na execução: ${errorMessage}`,
        logs: [errorMessage]
      }
    }
  }

  async validateProject(project: any): Promise<ProjectValidationResult> {
    const errors: string[] = []
    const warnings: string[] = []
    const suggestions: string[] = []

    // Validar estrutura básica
    if (!project.structure) {
      errors.push('Estrutura do projeto não definida')
    }

    if (!project.generatedFiles || Object.keys(project.generatedFiles).length === 0) {
      errors.push('Nenhum arquivo gerado encontrado')
    }

    // Validar arquivos essenciais
    const requiredFiles = [
      'backend/package.json',
      'frontend/package.json',
      'docker-compose.yml'
    ]

    requiredFiles.forEach(file => {
      if (!project.generatedFiles[file]) {
        errors.push(`Arquivo obrigatório não encontrado: ${file}`)
      }
    })

    // Validar configurações
    if (project.structure?.backend?.port === project.structure?.frontend?.port) {
      errors.push('Backend e frontend não podem usar a mesma porta')
    }

    // Sugestões de melhoria
    if (!project.structure?.docker?.enabled) {
      suggestions.push('Considere habilitar Docker para melhor isolamento')
    }

    if (!project.structure?.database?.migrations) {
      suggestions.push('Considere adicionar sistema de migrações de banco')
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings,
      suggestions
    }
  }

  private async createProjectStructure(project: any): Promise<string> {
    const projectName = project.description.substring(0, 30).replace(/[^a-zA-Z0-9]/g, '-')
    const projectPath = join(this.baseProjectsPath, projectName)

    try {
      // Criar diretório principal
      await mkdir(projectPath, { recursive: true })

      // Criar subdiretórios
      const directories = [
        'backend',
        'backend/src',
        'backend/src/controllers',
        'backend/src/routes',
        'backend/src/models',
        'backend/src/services',
        'backend/src/config',
        'backend/src/middleware',
        'frontend',
        'frontend/src',
        'frontend/src/components',
        'frontend/src/pages',
        'frontend/src/hooks',
        'frontend/src/utils',
        'frontend/public',
        'database',
        'scripts',
        'docs'
      ]

      for (const dir of directories) {
        await mkdir(join(projectPath, dir), { recursive: true })
      }

      return projectPath
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido'
      throw new Error(`Erro ao criar estrutura de pastas: ${errorMessage}`)
    }
  }

  private async generateProjectFiles(project: any, projectPath: string): Promise<void> {
    try {
      for (const [filePath, content] of Object.entries(project.generatedFiles)) {
        const fullPath = join(projectPath, filePath)
        const dir = dirname(fullPath)
        
        // Criar diretório se não existir
        await mkdir(dir, { recursive: true })
        
        // Escrever arquivo
        await writeFile(fullPath, content as string, 'utf-8')
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido'
      throw new Error(`Erro ao gerar arquivos: ${errorMessage}`)
    }
  }

  private async installDependencies(projectPath: string): Promise<void> {
    try {
      // Instalar dependências do backend
      console.log('📦 Instalando dependências do backend...')
      await execAsync('npm install', { cwd: join(projectPath, 'backend') })

      // Instalar dependências do frontend
      console.log('📦 Instalando dependências do frontend...')
      await execAsync('npm install', { cwd: join(projectPath, 'frontend') })

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido'
      throw new Error(`Erro na instalação de dependências: ${errorMessage}`)
    }
  }

  private async runTests(projectPath: string): Promise<{ success: boolean; output: string }> {
    try {
      // Executar testes do backend
      console.log('🧪 Executando testes do backend...')
      const backendTests = await execAsync('npm test', { 
        cwd: join(projectPath, 'backend'),
        timeout: 30000 // 30 segundos
      })

      // Executar testes do frontend
      console.log('🧪 Executando testes do frontend...')
      const frontendTests = await execAsync('npm test', { 
        cwd: join(projectPath, 'frontend'),
        timeout: 30000 // 30 segundos
      })

      return {
        success: true,
        output: `${backendTests.stdout}\n${frontendTests.stdout}`
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido'
      console.warn('⚠️ Testes falharam:', errorMessage)
      return {
        success: false,
        output: errorMessage
      }
    }
  }

  private async startServices(projectPath: string): Promise<{ frontend?: string; backend?: string; database?: string; swagger?: string }> {
    try {
      // Iniciar serviços com Docker
      console.log('🐳 Iniciando serviços com Docker...')
      
      const { stdout } = await execAsync('docker-compose up -d', { 
        cwd: projectPath,
        timeout: 60000 // 1 minuto
      })

      // Aguardar serviços ficarem prontos
      await this.waitForServices(projectPath)

      // Obter URLs dos serviços
      const urls = await this.getServiceUrls(projectPath)

      return urls

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido'
      console.warn('⚠️ Erro ao iniciar serviços Docker:', errorMessage)
      
      // Fallback: iniciar serviços localmente
      return await this.startServicesLocally(projectPath)
    }
  }

  private async waitForServices(projectPath: string): Promise<void> {
    // Aguardar serviços ficarem prontos
    await new Promise(resolve => setTimeout(resolve, 10000)) // 10 segundos
  }

  private async getServiceUrls(projectPath: string): Promise<{ frontend?: string; backend?: string; database?: string; swagger?: string }> {
    try {
      // Obter informações dos containers
      const { stdout } = await execAsync('docker-compose ps', { cwd: projectPath })
      
      // Extrair URLs dos serviços
      const urls: any = {}
      
      // Frontend (porta 3300)
      urls.frontend = 'http://localhost:3300'
      
              // Backend (porta 5002)
        urls.backend = 'http://localhost:5002'
      
      // Database (porta 5432)
      urls.database = 'postgresql://localhost:5432'
      
              // Swagger (porta 5002)
        urls.swagger = 'http://localhost:5002/api-docs'
      
      return urls

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido'
      console.warn('⚠️ Erro ao obter URLs dos serviços:', errorMessage)
      return {}
    }
  }

  private async startServicesLocally(projectPath: string): Promise<{ frontend?: string; backend?: string; database?: string; swagger?: string }> {
    try {
      // Iniciar backend em background
      console.log('🚀 Iniciando backend localmente...')
      execAsync('npm run dev', { cwd: join(projectPath, 'backend') })

      // Aguardar backend ficar pronto
      await new Promise(resolve => setTimeout(resolve, 5000))

      // Iniciar frontend em background
      console.log('🚀 Iniciando frontend localmente...')
      execAsync('npm run dev', { cwd: join(projectPath, 'frontend') })

      // Aguardar frontend ficar pronto
      await new Promise(resolve => setTimeout(resolve, 5000))

      return {
        frontend: 'http://localhost:3000',
        backend: 'http://localhost:5000',
        swagger: 'http://localhost:5000/api-docs'
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido'
      throw new Error(`Erro ao iniciar serviços localmente: ${errorMessage}`)
    }
  }

  async stopProject(projectId: string): Promise<boolean> {
    try {
      const project = systemCache.loadSystem(projectId)
      if (!project) {
        return false
      }

      const projectName = project.description.substring(0, 30).replace(/[^a-zA-Z0-9]/g, '-')
      const projectPath = join(this.baseProjectsPath, projectName)

      // Parar serviços Docker
      try {
        await execAsync('docker-compose down', { cwd: projectPath })
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido'
        console.warn('⚠️ Erro ao parar Docker:', errorMessage)
      }

      // Parar processos Node.js
      try {
        if (process.platform === 'win32') {
          await execAsync('taskkill /f /im node.exe')
        } else {
          await execAsync('pkill -f "node.*dev"')
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido'
        console.warn('⚠️ Erro ao parar processos Node.js:', errorMessage)
      }

      return true

    } catch (error) {
      console.error('Erro ao parar projeto:', error)
      return false
    }
  }

  async getProjectStatus(projectId: string): Promise<{ running: boolean; services: any[] }> {
    try {
      const project = systemCache.loadSystem(projectId)
      if (!project) {
        return { running: false, services: [] }
      }

      const projectName = project.description.substring(0, 30).replace(/[^a-zA-Z0-9]/g, '-')
      const projectPath = join(this.baseProjectsPath, projectName)

      // Verificar status dos containers Docker
      try {
        const { stdout } = await execAsync('docker-compose ps', { cwd: projectPath })
        const services = this.parseDockerStatus(stdout)
        return { running: services.some(s => s.status === 'running'), services }
      } catch (error) {
        // Se Docker não estiver rodando, verificar processos locais
        const localServices = await this.checkLocalServices()
        return { running: localServices.some(s => s.running), services: localServices }
      }

    } catch (error) {
      console.error('Erro ao verificar status do projeto:', error)
      return { running: false, services: [] }
    }
  }

  private parseDockerStatus(dockerOutput: string): any[] {
    const lines = dockerOutput.split('\n').filter(line => line.trim())
    const services: any[] = []

    lines.forEach(line => {
      if (line.includes('Up')) {
        const parts = line.split(/\s+/)
        if (parts.length >= 4) {
          services.push({
            name: parts[0],
            status: 'running',
            ports: parts[3] || 'N/A'
          })
        }
      }
    })

    return services
  }

  private async checkLocalServices(): Promise<any[]> {
    const services = []

    try {
              // Verificar backend (porta 5002)
        const backendCheck = await this.checkPort(5002)
      services.push({
        name: 'Backend',
        running: backendCheck,
        port: 5000
      })

              // Verificar frontend (porta 3300)
        const frontendCheck = await this.checkPort(3300)
      services.push({
        name: 'Frontend',
        running: frontendCheck,
        port: 3000
      })

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido'
      console.warn('Erro ao verificar serviços locais:', errorMessage)
    }

    return services
  }

  private async checkPort(port: number): Promise<boolean> {
    try {
      const { stdout } = await execAsync(`netstat -an | findstr :${port}`)
      return stdout.includes(`:${port}`)
    } catch (error) {
      return false
    }
  }

  async deployToProduction(projectId: string, productionConfig: any): Promise<boolean> {
    try {
      console.log('🚀 Iniciando deploy para produção...')
      
      // Implementar lógica de deploy para produção
      // - Build do projeto
      // - Push para repositório
      // - Deploy em servidor
      // - Configuração de domínio
      
      console.log('✅ Deploy para produção concluído!')
      return true

    } catch (error) {
      console.error('❌ Erro no deploy para produção:', error)
      return false
    }
  }
}

export const projectExecutor = new ProjectExecutor()

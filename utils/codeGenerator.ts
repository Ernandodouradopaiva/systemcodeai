import { systemCache } from './systemCache'

export interface CodeGenerationRequest {
  description: string
  projectName: string
  features: string[]
  databaseSchema: any
  apiEndpoints: any[]
  uiComponents: any[]
}

export interface GeneratedProject {
  id: string
  projectName: string
  description: string
  structure: {
    backend: any
    frontend: any
    database: any
    docker: any
  }
  files: Record<string, string>
  metadata: {
    createdAt: Date
    lastModified: Date
    status: 'generating' | 'completed' | 'error'
  }
}

export class CodeGenerator {
  private openaiApiKey: string
  private projectTemplates: Map<string, any>

  constructor(openaiApiKey: string) {
    this.openaiApiKey = openaiApiKey
    this.projectTemplates = new Map()
    this.loadTemplates()
  }

  private async loadTemplates() {
    // Carregar templates do sistema
    const templates = await this.loadProjectTemplates()
    templates.forEach(template => {
      this.projectTemplates.set(template.name, template)
    })
  }

  private async loadProjectTemplates() {
    // Aqui você carregaria os templates do sistema
    return [
      {
        name: 'task-management',
        description: 'Sistema de gerenciamento de tarefas',
        backend: 'nodejs-express',
        frontend: 'react-typescript',
        database: 'postgresql'
      },
      {
        name: 'ecommerce',
        description: 'Sistema de e-commerce',
        backend: 'nodejs-express',
        frontend: 'react-typescript',
        database: 'postgresql'
      },
      {
        name: 'dashboard',
        description: 'Dashboard administrativo',
        backend: 'nodejs-express',
        frontend: 'react-typescript',
        database: 'postgresql'
      }
    ]
  }

  async generateProject(request: CodeGenerationRequest): Promise<GeneratedProject> {
    try {
      // 1. Analisar a descrição com IA
      const analysis = await this.analyzeWithAI(request.description)
      
      // 2. Determinar o template mais adequado
      const template = this.selectBestTemplate(analysis)
      
      // 3. Gerar estrutura do projeto
      const projectStructure = await this.generateProjectStructure(request, template, analysis)
      
      // 4. Gerar código usando templates
      const generatedFiles = await this.generateCodeFiles(projectStructure)
      
      // 5. Criar projeto final
      const project: GeneratedProject = {
        id: this.generateProjectId(),
        projectName: request.projectName,
        description: request.description,
        structure: projectStructure,
        files: generatedFiles,
        metadata: {
          createdAt: new Date(),
          lastModified: new Date(),
          status: 'completed'
        }
      }

      // 6. Salvar no cache (adaptando a estrutura)
      const cacheStructure = {
        header: {
          logo: request.projectName,
          menuItems: ['Home', 'Dashboard', 'Configurações'],
          actions: ['Login', 'Registrar']
        },
        body: {
          sections: [
            {
              type: 'hero' as const,
              title: `Bem-vindo ao ${request.projectName}`,
              content: request.description,
              components: ['HeroSection', 'FeatureList']
            }
          ]
        },
        footer: {
          links: ['Sobre', 'Contato', 'Termos'],
          social: ['Facebook', 'Twitter', 'LinkedIn'],
          copyright: `© 2024 ${request.projectName}`
        },
        pages: [
          {
            name: 'Home',
            path: '/',
            components: ['Header', 'Hero', 'Features', 'Footer']
          }
        ]
      }

      systemCache.saveSystem({
        description: request.description,
        structure: cacheStructure,
        generatedFiles: generatedFiles
      })

      return project
    } catch (error) {
      console.error('Erro na geração do projeto:', error)
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido'
      throw new Error(`Falha na geração do projeto: ${errorMessage}`)
    }
  }

  private async analyzeWithAI(description: string) {
    // Aqui você integraria com a API OpenAI GPT-4
    // Por enquanto, vamos simular a análise
    
    const analysis = {
      projectType: this.detectProjectType(description),
      requiredFeatures: this.extractFeatures(description),
      databaseEntities: this.extractDatabaseEntities(description),
      apiEndpoints: this.generateAPIEndpoints(description),
      uiComponents: this.generateUIComponents(description)
    }

    return analysis
  }

  private detectProjectType(description: string): string {
    const lowerDesc = description.toLowerCase()
    
    if (lowerDesc.includes('tarefa') || lowerDesc.includes('task') || lowerDesc.includes('todo')) {
      return 'task-management'
    } else if (lowerDesc.includes('ecommerce') || lowerDesc.includes('loja') || lowerDesc.includes('venda')) {
      return 'ecommerce'
    } else if (lowerDesc.includes('dashboard') || lowerDesc.includes('painel') || lowerDesc.includes('admin')) {
      return 'dashboard'
    } else {
      return 'web-application'
    }
  }

  private extractFeatures(description: string): string[] {
    const features: string[] = []
    const lowerDesc = description.toLowerCase()
    
    if (lowerDesc.includes('login') || lowerDesc.includes('autenticação')) {
      features.push('authentication')
    }
    if (lowerDesc.includes('categoria') || lowerDesc.includes('category')) {
      features.push('categories')
    }
    if (lowerDesc.includes('usuário') || lowerDesc.includes('user')) {
      features.push('user-management')
    }
    if (lowerDesc.includes('api') || lowerDesc.includes('rest')) {
      features.push('rest-api')
    }
    
    return features
  }

  private extractDatabaseEntities(description: string): any[] {
    const entities: any[] = []
    const lowerDesc = description.toLowerCase()
    
    if (lowerDesc.includes('tarefa') || lowerDesc.includes('task')) {
      entities.push({
        name: 'Task',
        fields: [
          { name: 'id', type: 'uuid', primary: true },
          { name: 'title', type: 'string', required: true },
          { name: 'description', type: 'text' },
          { name: 'status', type: 'enum', values: ['pending', 'in_progress', 'completed'] },
          { name: 'priority', type: 'enum', values: ['low', 'medium', 'high'] },
          { name: 'dueDate', type: 'date' },
          { name: 'createdAt', type: 'timestamp' },
          { name: 'updatedAt', type: 'timestamp' }
        ]
      })
    }
    
    if (lowerDesc.includes('usuário') || lowerDesc.includes('user')) {
      entities.push({
        name: 'User',
        fields: [
          { name: 'id', type: 'uuid', primary: true },
          { name: 'email', type: 'string', required: true, unique: true },
          { name: 'password', type: 'string', required: true },
          { name: 'name', type: 'string', required: true },
          { name: 'role', type: 'enum', values: ['user', 'admin'] },
          { name: 'createdAt', type: 'timestamp' },
          { name: 'updatedAt', type: 'timestamp' }
        ]
      })
    }
    
    if (lowerDesc.includes('categoria') || lowerDesc.includes('category')) {
      entities.push({
        name: 'Category',
        fields: [
          { name: 'id', type: 'uuid', primary: true },
          { name: 'name', type: 'string', required: true },
          { name: 'description', type: 'text' },
          { name: 'color', type: 'string' },
          { name: 'createdAt', type: 'timestamp' },
          { name: 'updatedAt', type: 'timestamp' }
        ]
      })
    }
    
    return entities
  }

  private generateAPIEndpoints(description: string): any[] {
    const endpoints: any[] = []
    const lowerDesc = description.toLowerCase()
    
    // Endpoints de autenticação
    if (lowerDesc.includes('login') || lowerDesc.includes('autenticação')) {
      endpoints.push(
        { method: 'POST', path: '/api/auth/login', description: 'Login do usuário' },
        { method: 'POST', path: '/api/auth/register', description: 'Registro de usuário' },
        { method: 'POST', path: '/api/auth/logout', description: 'Logout do usuário' },
        { method: 'GET', path: '/api/auth/me', description: 'Obter usuário atual' }
      )
    }
    
    // Endpoints de tarefas
    if (lowerDesc.includes('tarefa') || lowerDesc.includes('task')) {
      endpoints.push(
        { method: 'GET', path: '/api/tasks', description: 'Listar tarefas' },
        { method: 'POST', path: '/api/tasks', description: 'Criar tarefa' },
        { method: 'GET', path: '/api/tasks/:id', description: 'Obter tarefa' },
        { method: 'PUT', path: '/api/tasks/:id', description: 'Atualizar tarefa' },
        { method: 'DELETE', path: '/api/tasks/:id', description: 'Deletar tarefa' }
      )
    }
    
    // Endpoints de categorias
    if (lowerDesc.includes('categoria') || lowerDesc.includes('category')) {
      endpoints.push(
        { method: 'GET', path: '/api/categories', description: 'Listar categorias' },
        { method: 'POST', path: '/api/categories', description: 'Criar categoria' },
        { method: 'GET', path: '/api/categories/:id', description: 'Obter categoria' },
        { method: 'PUT', path: '/api/categories/:id', description: 'Atualizar categoria' },
        { method: 'DELETE', path: '/api/categories/:id', description: 'Deletar categoria' }
      )
    }
    
    return endpoints
  }

  private generateUIComponents(description: string): any[] {
    const components: any[] = []
    const lowerDesc = description.toLowerCase()
    
    // Componentes básicos
    components.push(
      { name: 'Header', type: 'layout', description: 'Cabeçalho da aplicação' },
      { name: 'Sidebar', type: 'layout', description: 'Barra lateral de navegação' },
      { name: 'Footer', type: 'layout', description: 'Rodapé da aplicação' }
    )
    
    // Componentes de autenticação
    if (lowerDesc.includes('login') || lowerDesc.includes('autenticação')) {
      components.push(
        { name: 'LoginForm', type: 'form', description: 'Formulário de login' },
        { name: 'RegisterForm', type: 'form', description: 'Formulário de registro' },
        { name: 'UserProfile', type: 'display', description: 'Perfil do usuário' }
      )
    }
    
    // Componentes de tarefas
    if (lowerDesc.includes('tarefa') || lowerDesc.includes('task')) {
      components.push(
        { name: 'TaskList', type: 'list', description: 'Lista de tarefas' },
        { name: 'TaskForm', type: 'form', description: 'Formulário de tarefa' },
        { name: 'TaskCard', type: 'card', description: 'Card de tarefa individual' },
        { name: 'TaskFilter', type: 'filter', description: 'Filtros de tarefas' }
      )
    }
    
    // Componentes de categorias
    if (lowerDesc.includes('categoria') || lowerDesc.includes('category')) {
      components.push(
        { name: 'CategoryList', type: 'list', description: 'Lista de categorias' },
        { name: 'CategoryForm', type: 'form', description: 'Formulário de categoria' },
        { name: 'CategorySelector', type: 'selector', description: 'Seletor de categoria' }
      )
    }
    
    return components
  }

  private selectBestTemplate(analysis: any): any {
    // Selecionar o template mais adequado baseado na análise
    const projectType = analysis.projectType
    
    const templates = Array.from(this.projectTemplates.values())
    for (let i = 0; i < templates.length; i++) {
      const template = templates[i]
      if (template.name === projectType) {
        return template
      }
    }
    
    // Template padrão
    return {
      name: 'web-application',
      description: 'Aplicação web genérica',
      backend: 'nodejs-express',
      frontend: 'react-typescript',
      database: 'postgresql'
    }
  }

  private async generateProjectStructure(request: CodeGenerationRequest, template: any, analysis: any) {
    return {
      backend: {
        framework: template.backend,
        port: 5000,
        database: template.database,
        features: analysis.requiredFeatures,
        entities: analysis.databaseEntities,
        endpoints: analysis.apiEndpoints
      },
      frontend: {
        framework: template.frontend,
        port: 3000,
        components: analysis.uiComponents,
        features: analysis.requiredFeatures
      },
      database: {
        type: template.database,
        entities: analysis.databaseEntities,
        migrations: true,
        seeds: true
      },
      docker: {
        enabled: true,
        services: ['postgres', 'redis', 'nginx'],
        volumes: true,
        networks: true
      }
    }
  }

  private async generateCodeFiles(structure: any): Promise<Record<string, string>> {
    const files: Record<string, string> = {}
    
    // Gerar arquivos do backend
    const backendFiles = await this.generateBackendFiles(structure.backend)
    Object.assign(files, backendFiles)
    
    // Gerar arquivos do frontend
    const frontendFiles = await this.generateFrontendFiles(structure.frontend)
    Object.assign(files, frontendFiles)
    
    // Gerar arquivos de configuração
    const configFiles = await this.generateConfigFiles(structure)
    Object.assign(files, configFiles)
    
    // Gerar arquivos Docker
    const dockerFiles = await this.generateDockerFiles(structure.docker)
    Object.assign(files, dockerFiles)
    
    return files
  }

  private async generateBackendFiles(structure: any): Promise<Record<string, string>> {
    const files: Record<string, string> = {}
    
    // Package.json
    files['backend/package.json'] = this.generateBackendPackageJson(structure)
    
    // App principal
    files['backend/src/app.js'] = this.generateBackendApp(structure)
    
    // Modelos de dados
    structure.entities.forEach((entity: any) => {
      files[`backend/src/models/${entity.name}.js`] = this.generateModel(entity)
    })
    
    // Rotas da API
    structure.endpoints.forEach((endpoint: any) => {
      const routeName = endpoint.path.split('/')[2] // /api/users -> users
      files[`backend/src/routes/${routeName}.js`] = this.generateRoute(routeName, endpoint)
    })
    
    // Configuração do banco
    files['backend/src/config/database.js'] = this.generateDatabaseConfig(structure.database)
    
    return files
  }

  private async generateFrontendFiles(structure: any): Promise<Record<string, string>> {
    const files: Record<string, string> = {}
    
    // Package.json
    files['frontend/package.json'] = this.generateFrontendPackageJson(structure)
    
    // App principal
    files['frontend/src/App.tsx'] = this.generateFrontendApp(structure)
    
    // Componentes
    structure.components.forEach((component: any) => {
      files[`frontend/src/components/${component.name}.tsx`] = this.generateComponent(component)
    })
    
    // Páginas
    files['frontend/src/pages/Home.tsx'] = this.generateHomePage(structure)
    
    // Configuração
    files['frontend/vite.config.ts'] = this.generateViteConfig()
    files['frontend/tailwind.config.js'] = this.generateTailwindConfig()
    
    return files
  }

  private async generateConfigFiles(structure: any): Promise<Record<string, string>> {
    const files: Record<string, string> = {}
    
    // README
    files['README.md'] = this.generateReadme(structure)
    
    // .env
    files['.env.example'] = this.generateEnvExample(structure)
    
    // .gitignore
    files['.gitignore'] = this.generateGitignore()
    
    return files
  }

  private async generateDockerFiles(structure: any): Promise<Record<string, string>> {
    const files: Record<string, string> = {}
    
    if (structure.enabled) {
      files['Dockerfile'] = this.generateDockerfile()
      files['docker-compose.yml'] = this.generateDockerCompose(structure)
      files['.dockerignore'] = this.generateDockerignore()
    }
    
    return files
  }

  // Métodos auxiliares para gerar conteúdo específico
  private generateBackendPackageJson(structure: any): string {
    // Implementar geração do package.json do backend
    return JSON.stringify({
      name: "backend",
      version: "1.0.0",
      // ... resto da configuração
    }, null, 2)
  }

  private generateBackendApp(structure: any): string {
    // Implementar geração do app.js principal
    return `const express = require('express');
// ... resto do código`
  }

  private generateModel(entity: any): string {
    // Implementar geração de modelos Sequelize
    return `const { DataTypes } = require('sequelize');
// ... resto do código`
  }

  private generateRoute(routeName: string, endpoint: any): string {
    // Implementar geração de rotas
    return `const express = require('express');
// ... resto do código`
  }

  private generateDatabaseConfig(databaseType: string): string {
    // Implementar configuração do banco
    return `const { Sequelize } = require('sequelize');
// ... resto do código`
  }

  private generateFrontendPackageJson(structure: any): string {
    // Implementar geração do package.json do frontend
    return JSON.stringify({
      name: "frontend",
      version: "1.0.0",
      // ... resto da configuração
    }, null, 2)
  }

  private generateFrontendApp(structure: any): string {
    // Implementar geração do App.tsx
    return `import React from 'react';
// ... resto do código`
  }

  private generateComponent(component: any): string {
    // Implementar geração de componentes React
    return `import React from 'react';
// ... resto do código`
  }

  private generateHomePage(structure: any): string {
    // Implementar geração da página inicial
    return `import React from 'react';
// ... resto do código`
  }

  private generateViteConfig(): string {
    // Implementar configuração do Vite
    return `import { defineConfig } from 'vite';
// ... resto do código`
  }

  private generateTailwindConfig(): string {
    // Implementar configuração do Tailwind
    return `module.exports = {
// ... resto do código`
  }

  private generateReadme(structure: any): string {
    // Implementar geração do README
    return `# ${structure.projectName}
// ... resto do conteúdo`
  }

  private generateEnvExample(structure: any): string {
    // Implementar geração do .env.example
    return `# Database Configuration
// ... resto das variáveis`
  }

  private generateGitignore(): string {
    // Implementar geração do .gitignore
    return `node_modules/
// ... resto dos arquivos ignorados`
  }

  private generateDockerfile(): string {
    // Implementar geração do Dockerfile
    return `FROM node:18-alpine
// ... resto da configuração`
  }

  private generateDockerCompose(structure: any): string {
    // Implementar geração do docker-compose.yml
    return `version: '3.8'
// ... resto da configuração`
  }

  private generateDockerignore(): string {
    // Implementar geração do .dockerignore
    return `node_modules
// ... resto dos arquivos ignorados`
  }

  private generateProjectId(): string {
    return `project_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }
}

export const codeGenerator = new CodeGenerator(process.env.OPENAI_API_KEY || '')

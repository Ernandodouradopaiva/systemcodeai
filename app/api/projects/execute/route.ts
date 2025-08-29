import { NextRequest, NextResponse } from 'next/server';
import { exec } from 'child_process';
import { promisify } from 'util';
import { writeFile, mkdir, access } from 'fs/promises';
import { join, dirname } from 'path';
import { existsSync } from 'fs';

const execAsync = promisify(exec);

interface ProjectExecutionRequest {
  projectId: string;
  projectName: string;
  projectPath: string;
}

interface ServiceStatus {
  name: string;
  status: 'running' | 'stopped' | 'error';
  url?: string;
  port?: number;
}

export async function POST(request: NextRequest) {
  try {
    const body: ProjectExecutionRequest = await request.json();
    const { projectId, projectName, projectPath } = body;

    // Validar projeto
    const validationResult = await validateProject(projectPath);
    if (!validationResult.isValid) {
      return NextResponse.json({
        success: false,
        error: `Projeto inválido: ${validationResult.error}`
      }, { status: 400 });
    }

    // Criar estrutura do projeto
    await createProjectStructure(projectPath);

    // Gerar arquivos do projeto
    await generateProjectFiles(projectPath, projectName);

    // Instalar dependências
    const installResult = await installDependencies(projectPath);

    // Executar testes
    const testResult = await runTests(projectPath);

    // Iniciar serviços
    const servicesResult = await startServices(projectPath);

    return NextResponse.json({
      success: true,
      projectId,
      projectName,
      installResult,
      testResult,
      servicesResult,
      message: 'Projeto executado com sucesso!'
    });

  } catch (error) {
    console.error('Erro ao executar projeto:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Erro desconhecido'
    }, { status: 500 });
  }
}

async function validateProject(projectPath: string): Promise<{ isValid: boolean; error?: string }> {
  try {
    // Verificar se o diretório existe
    if (!existsSync(projectPath)) {
      return { isValid: false, error: 'Diretório do projeto não encontrado' };
    }

    // Verificar se tem package.json
    const packageJsonPath = join(projectPath, 'package.json');
    if (!existsSync(packageJsonPath)) {
      return { isValid: false, error: 'package.json não encontrado' };
    }

    return { isValid: true };
  } catch (error) {
    return { isValid: false, error: 'Erro ao validar projeto' };
  }
}

async function createProjectStructure(projectPath: string): Promise<void> {
  const directories = [
    'src',
    'src/components',
    'src/pages',
    'src/utils',
    'public',
    'tests'
  ];

  for (const dir of directories) {
    const fullPath = join(projectPath, dir);
    try {
      await mkdir(fullPath, { recursive: true });
    } catch (error) {
      // Diretório já existe, continuar
    }
  }
}

async function generateProjectFiles(projectPath: string, projectName: string): Promise<void> {
  // Gerar package.json básico se não existir
  const packageJsonPath = join(projectPath, 'package.json');
  if (!existsSync(packageJsonPath)) {
    const packageJson = {
      name: projectName.toLowerCase().replace(/\s+/g, '-'),
      version: '1.0.0',
      description: `Sistema gerado automaticamente: ${projectName}`,
      main: 'src/index.js',
      scripts: {
        start: 'node src/index.js',
        dev: 'nodemon src/index.js',
        test: 'jest'
      },
      dependencies: {
        express: '^4.18.2',
        cors: '^2.8.5'
      },
      devDependencies: {
        nodemon: '^3.0.1',
        jest: '^29.5.0'
      }
    };

    await writeFile(packageJsonPath, JSON.stringify(packageJson, null, 2));
  }

  // Gerar arquivo principal se não existir
  const indexPath = join(projectPath, 'src/index.js');
  if (!existsSync(indexPath)) {
    const indexContent = `const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Sistema gerado automaticamente funcionando!' });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(\`Servidor rodando na porta \${PORT}\`);
});`;

    await writeFile(indexPath, indexContent);
  }
}

async function installDependencies(projectPath: string): Promise<{ success: boolean; message: string }> {
  try {
    const { stdout, stderr } = await execAsync('npm install', { cwd: projectPath });
    
    if (stderr && !stderr.includes('npm WARN')) {
      return { success: false, message: stderr };
    }

    return { success: true, message: 'Dependências instaladas com sucesso' };
  } catch (error) {
    return { success: false, message: `Erro ao instalar dependências: ${error}` };
  }
}

async function runTests(projectPath: string): Promise<{ success: boolean; message: string }> {
  try {
    // Verificar se há testes configurados
    const testPath = join(projectPath, 'tests');
    if (!existsSync(testPath)) {
      return { success: true, message: 'Nenhum teste configurado' };
    }

    const { stdout, stderr } = await execAsync('npm test', { cwd: projectPath });
    
    if (stderr && !stderr.includes('npm WARN')) {
      return { success: false, message: stderr };
    }

    return { success: true, message: 'Testes executados com sucesso' };
  } catch (error) {
    return { success: false, message: `Erro ao executar testes: ${error}` };
  }
}

async function startServices(projectPath: string): Promise<{ success: boolean; services: ServiceStatus[] }> {
  try {
    // Tentar iniciar o serviço principal
    const { stdout, stderr } = await execAsync('npm start', { 
      cwd: projectPath
    });

    if (stderr && !stderr.includes('npm WARN')) {
      return { 
        success: false, 
        services: [{ name: 'main', status: 'error' }] 
      };
    }

    // Aguardar um pouco para o serviço inicializar
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Verificar status dos serviços
    const services: ServiceStatus[] = [
      {
        name: 'main',
        status: 'running',
        url: 'http://localhost:3000',
        port: 3000
      }
    ];

    return { success: true, services };
  } catch (error) {
    return { 
      success: false, 
      services: [{ name: 'main', status: 'error' }] 
    };
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const projectPath = searchParams.get('path');

    if (!projectPath) {
      return NextResponse.json({
        success: false,
        error: 'Caminho do projeto não fornecido'
      }, { status: 400 });
    }

    const status = await getProjectStatus(projectPath);
    
    return NextResponse.json({
      success: true,
      status
    });

  } catch (error) {
    console.error('Erro ao obter status do projeto:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Erro desconhecido'
    }, { status: 500 });
  }
}

async function getProjectStatus(projectPath: string): Promise<{ isRunning: boolean; services: ServiceStatus[] }> {
  try {
    // Verificar se o processo está rodando
    const { stdout } = await execAsync('netstat -an | findstr :3000');
    const isRunning = stdout.includes('LISTENING');

    const services: ServiceStatus[] = [
      {
        name: 'main',
        status: isRunning ? 'running' : 'stopped',
        url: 'http://localhost:3000',
        port: 3000
      }
    ];

    return { isRunning, services };
  } catch (error) {
    return { isRunning: false, services: [] };
  }
}

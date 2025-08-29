'use client'

import { motion } from 'framer-motion'
import { CheckCircle, Star, TrendingUp, Users, ShoppingCart, BarChart3 } from 'lucide-react'

interface SystemPreviewProps {
  system: any
}

export default function SystemPreview({ system }: SystemPreviewProps) {
  const renderPreview = () => {
    switch (system.type) {
      case 'ecommerce':
        return <EcommercePreview />
      case 'dashboard':
        return <DashboardPreview />
      case 'cms':
        return <CMSPreview />
      case 'form':
        return <FormPreview />
      default:
        return <WebsitePreview />
    }
  }

  return (
    <div className="space-y-6">
      {/* System Info */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-800">
            Sistema Gerado: {system.type.charAt(0).toUpperCase() + system.type.slice(1)}
          </h3>
          <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
            {system.components.length} Componentes
          </span>
        </div>
        <p className="text-gray-600 mb-4">{system.description}</p>
        <div className="flex flex-wrap gap-2">
          {system.components.map((component: string, index: number) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
            >
              {component}
            </span>
          ))}
        </div>
      </div>

      {/* Preview */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Preview do Sistema</h3>
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          {renderPreview()}
        </div>
      </div>
    </div>
  )
}

function EcommercePreview() {
  return (
    <div className="bg-white p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Minha Loja</h1>
        <div className="flex items-center space-x-4">
          <ShoppingCart className="w-6 h-6 text-gray-600" />
          <span className="bg-primary-600 text-white px-2 py-1 rounded-full text-sm">3</span>
        </div>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white p-6 rounded-lg mb-6">
        <h2 className="text-xl font-semibold mb-2">Ofertas Especiais</h2>
        <p>Até 50% de desconto em produtos selecionados</p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="border border-gray-200 rounded-lg p-4">
            <div className="w-full h-32 bg-gray-200 rounded mb-3"></div>
            <h3 className="font-semibold text-gray-800 mb-2">Produto {i}</h3>
            <p className="text-gray-600 text-sm mb-2">Descrição do produto</p>
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-primary-600">R$ 99,90</span>
              <button className="bg-primary-600 text-white px-3 py-1 rounded text-sm">
                Adicionar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 pt-4 text-center text-gray-600">
        © 2024 Minha Loja - Todos os direitos reservados
      </div>
    </div>
  )
}

function DashboardPreview() {
  return (
    <div className="bg-gray-50 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <div className="flex items-center space-x-2">
          <Users className="w-5 h-5 text-gray-600" />
          <span className="text-gray-600">Admin</span>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Vendas', value: 'R$ 12.450', icon: TrendingUp, color: 'text-green-600' },
          { label: 'Usuários', value: '1.234', icon: Users, color: 'text-blue-600' },
          { label: 'Produtos', value: '89', icon: ShoppingCart, color: 'text-purple-600' },
          { label: 'Avaliações', value: '4.8', icon: Star, color: 'text-yellow-600' }
        ].map((metric, i) => (
          <div key={i} className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{metric.label}</p>
                <p className="text-2xl font-bold text-gray-800">{metric.value}</p>
              </div>
              <metric.icon className={`w-8 h-8 ${metric.color}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Chart Placeholder */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h3 className="font-semibold text-gray-800 mb-4">Gráfico de Vendas</h3>
        <div className="w-full h-48 bg-gray-100 rounded flex items-center justify-center">
          <BarChart3 className="w-16 h-16 text-gray-400" />
        </div>
      </div>
    </div>
  )
}

function CMSPreview() {
  return (
    <div className="bg-white p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">CMS - Gestão de Conteúdo</h1>
        <button className="bg-primary-600 text-white px-4 py-2 rounded text-sm">
          Novo Post
        </button>
      </div>

      {/* Content Editor */}
      <div className="border border-gray-200 rounded-lg p-4 mb-6">
        <input
          type="text"
          placeholder="Título do post..."
          className="w-full text-xl font-semibold border-none outline-none mb-4"
        />
        <textarea
          placeholder="Comece a escrever seu conteúdo..."
          className="w-full h-32 border-none outline-none resize-none"
        />
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div className="flex space-x-2">
            <button className="p-2 hover:bg-gray-100 rounded">B</button>
            <button className="p-2 hover:bg-gray-100 rounded">I</button>
            <button className="p-2 hover:bg-gray-100 rounded">U</button>
          </div>
          <button className="bg-primary-600 text-white px-4 py-2 rounded text-sm">
            Publicar
          </button>
        </div>
      </div>

      {/* Posts List */}
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center justify-between p-3 border border-gray-200 rounded">
            <div>
              <h3 className="font-semibold text-gray-800">Post {i}</h3>
              <p className="text-sm text-gray-600">Última edição: há 2 horas</p>
            </div>
            <div className="flex space-x-2">
              <button className="text-blue-600 hover:text-blue-800 text-sm">Editar</button>
              <button className="text-red-600 hover:text-red-800 text-sm">Excluir</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function FormPreview() {
  return (
    <div className="bg-white p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Formulário de Contato</h1>
      
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Nome</label>
          <input
            type="text"
            className="input-field"
            placeholder="Seu nome completo"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input
            type="email"
            className="input-field"
            placeholder="seu@email.com"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Assunto</label>
          <select className="input-field">
            <option>Selecione um assunto</option>
            <option>Dúvida</option>
            <option>Sugestão</option>
            <option>Reclamação</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Mensagem</label>
          <textarea
            className="input-field h-24"
            placeholder="Digite sua mensagem..."
          />
        </div>
        
        <button className="btn-primary w-full">
          Enviar Mensagem
        </button>
      </form>
    </div>
  )
}

function WebsitePreview() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white p-8 text-center">
        <h1 className="text-3xl font-bold mb-4">Bem-vindo ao Nosso Site</h1>
        <p className="text-xl mb-6">Uma solução moderna e elegante para suas necessidades</p>
        <button className="bg-white text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
          Saiba Mais
        </button>
      </div>

      {/* Features */}
      <div className="p-8">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-8">Nossas Funcionalidades</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Design Responsivo', description: 'Funciona perfeitamente em todos os dispositivos' },
            { title: 'Performance Otimizada', description: 'Carregamento rápido e eficiente' },
            { title: 'Segurança Avançada', description: 'Proteção completa para seus dados' }
          ].map((feature, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

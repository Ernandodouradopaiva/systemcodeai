'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ShoppingCart, 
  User, 
  Search, 
  Heart, 
  Star, 
  Plus, 
  Minus,
  Trash2,
  CreditCard,
  Package,
  Truck,
  CheckCircle,
  Eye,
  Edit,
  Settings
} from 'lucide-react'

interface LiveSystemProps {
  systemType: string
  components: string[]
  customizations: any
}

export default function LiveSystem({ systemType, components, customizations }: LiveSystemProps) {
  const [cart, setCart] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [currentView, setCurrentView] = useState('home')
  const [user, setUser] = useState<any>(null)
  const [posts, setPosts] = useState<any[]>([])
  const [formData, setFormData] = useState<any>({})
  const [dashboardData, setDashboardData] = useState<any>({})

  // Aplicar customizações em tempo real
  const getThemeColors = () => {
    if (customizations.theme === 'dark') {
      return {
        primary: 'bg-gray-800',
        secondary: 'bg-gray-700',
        text: 'text-gray-100',
        border: 'border-gray-600'
      }
    }
    
    if (customizations.primaryColor === 'blue') {
      return {
        primary: 'bg-blue-600',
        secondary: 'bg-blue-500',
        text: 'text-blue-600',
        border: 'border-blue-600'
      }
    }
    
    if (customizations.primaryColor === 'green') {
      return {
        primary: 'bg-green-600',
        secondary: 'bg-green-500',
        text: 'text-green-600',
        border: 'border-green-600'
      }
    }
    
    if (customizations.primaryColor === 'purple') {
      return {
        primary: 'bg-purple-600',
        secondary: 'bg-purple-500',
        text: 'text-purple-600',
        border: 'border-purple-600'
      }
    }
    
    if (customizations.primaryColor === 'orange') {
      return {
        primary: 'bg-orange-600',
        secondary: 'bg-orange-500',
        text: 'text-orange-600',
        border: 'border-orange-600'
      }
    }
    
    // Padrão
    return {
      primary: 'bg-blue-600',
      secondary: 'bg-blue-500',
      text: 'text-blue-600',
      border: 'border-blue-600'
    }
  }

  const colors = getThemeColors()

  useEffect(() => {
    initializeSystem()
  }, [systemType, components])

  const initializeSystem = () => {
    // Inicializar produtos para e-commerce
    if (systemType === 'ecommerce') {
      setProducts([
        {
          id: 1,
          name: 'Produto Premium',
          price: 99.90,
          image: 'https://via.placeholder.com/200x200/3B82F6/FFFFFF?text=Produto+1',
          description: 'Produto de alta qualidade com design moderno',
          rating: 4.8,
          reviews: 127
        },
        {
          id: 2,
          name: 'Solução Avançada',
          price: 149.90,
          image: 'https://via.placeholder.com/200x200/8B5CF6/FFFFFF?text=Produto+2',
          description: 'Solução completa para suas necessidades',
          rating: 4.9,
          reviews: 89
        },
        {
          id: 3,
          name: 'Kit Completo',
          price: 199.90,
          image: 'https://via.placeholder.com/200x200/10B981/FFFFFF?text=Produto+3',
          description: 'Kit completo com tudo que você precisa',
          rating: 4.7,
          reviews: 156
        }
      ])
    }

    // Inicializar posts para CMS
    if (systemType === 'cms') {
      setPosts([
        {
          id: 1,
          title: 'Como criar um sistema incrível',
          excerpt: 'Aprenda as melhores práticas para desenvolver sistemas modernos...',
          author: 'SystemCodeAI',
          date: '2024-01-15',
          readTime: '5 min'
        },
        {
          id: 2,
          title: 'Tecnologias do futuro',
          excerpt: 'Descubra as tecnologias que estão revolucionando o desenvolvimento...',
          author: 'SystemCodeAI',
          date: '2024-01-14',
          readTime: '7 min'
        }
      ])
    }

    // Inicializar dados do dashboard
    if (systemType === 'dashboard') {
      setDashboardData({
        users: 1247,
        revenue: 45678,
        orders: 89,
        growth: 23.5
      })
    }
  }

  const addToCart = (product: any) => {
    const existingItem = cart.find(item => item.id === product.id)
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const removeFromCart = (productId: number) => {
    setCart(cart.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId)
    } else {
      setCart(cart.map(item => 
        item.id === productId 
          ? { ...item, quantity: newQuantity }
          : item
      ))
    }
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const renderEcommerce = () => (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Minha Loja</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-500">
                <Search className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-500">
                <Heart className="w-5 h-5" />
              </button>
              <button 
                className="p-2 text-gray-400 hover:text-gray-500 relative"
                onClick={() => setCurrentView('cart')}
              >
                <ShoppingCart className="w-5 h-5" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-500">
                <User className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'home' && (
          <div>
            {/* Hero Section */}
                         <div className={`bg-gradient-to-r ${colors.primary} to-purple-600 rounded-lg text-white p-8 mb-8`}>
              <h2 className="text-3xl font-bold mb-4">Bem-vindo à Nossa Loja</h2>
              <p className="text-xl opacity-90">Produtos de qualidade com preços incríveis</p>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <motion.div
                  key={product.id}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-lg shadow-md overflow-hidden"
                >
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <div className="flex items-center mb-2">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} 
                          />
                        ))}
                      </div>
                      <span className="ml-2 text-sm text-gray-600">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-gray-900">
                        R$ {product.price.toFixed(2)}
                      </span>
                                             <button
                         onClick={() => addToCart(product)}
                         className={`${colors.primary} text-white px-4 py-2 rounded-lg hover:${colors.secondary} transition-colors`}
                       >
                         Adicionar
                       </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {currentView === 'cart' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Carrinho de Compras</h2>
              <button
                onClick={() => setCurrentView('home')}
                className="text-blue-600 hover:text-blue-700"
              >
                ← Continuar Comprando
              </button>
            </div>
            
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Seu carrinho está vazio</p>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center py-4 border-b border-gray-200 last:border-b-0">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1 ml-4">
                      <h3 className="font-semibold text-gray-900">{item.name}</h3>
                      <p className="text-gray-600">R$ {item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 rounded-full hover:bg-gray-100"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 rounded-full hover:bg-gray-100"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-4 text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
                
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex justify-between items-center text-xl font-bold">
                    <span>Total:</span>
                    <span>R$ {getTotalPrice().toFixed(2)}</span>
                  </div>
                                     <button className={`w-full mt-4 ${colors.primary} text-white py-3 rounded-lg hover:${colors.secondary} transition-colors`}>
                     Finalizar Compra
                   </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )

  const renderDashboard = () => (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-500">
                <Settings className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-500">
                <User className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
                             <div className={`p-2 ${colors.primary.replace('bg-', 'bg-').replace('600', '100')} rounded-lg`}>
                 <User className={`w-6 h-6 ${colors.text}`} />
               </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Usuários</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardData.users?.toLocaleString()}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <CreditCard className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Receita</p>
                <p className="text-2xl font-bold text-gray-900">R$ {dashboardData.revenue?.toLocaleString()}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Package className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pedidos</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardData.orders}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Truck className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Crescimento</p>
                <p className="text-2xl font-bold text-gray-900">{dashboardData.growth}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts and Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Vendas Mensais</h3>
            <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
              <p className="text-gray-500">Gráfico de Vendas</p>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Atividades Recentes</h3>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Atividade {i} realizada</span>
                  <span className="text-xs text-gray-400">há {i} hora{i > 1 ? 's' : ''}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )

  const renderCMS = () => (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">CMS - Gestão de Conteúdo</h1>
                         <button className={`${colors.primary} text-white px-4 py-2 rounded-lg hover:${colors.secondary}`}>
               Novo Post
             </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Editor */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <input
            type="text"
            placeholder="Título do post..."
            className="w-full text-2xl font-semibold border-none outline-none mb-4"
          />
          <textarea
            placeholder="Comece a escrever seu conteúdo..."
            className="w-full h-32 border-none outline-none resize-none text-gray-700"
          />
          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <button className="p-2 hover:bg-gray-100 rounded font-bold">B</button>
              <button className="p-2 hover:bg-gray-100 rounded italic">I</button>
              <button className="p-2 hover:bg-gray-100 rounded underline">U</button>
            </div>
                           <button className={`${colors.primary} text-white px-4 py-2 rounded-lg hover:${colors.secondary}`}>
                 Publicar
               </button>
          </div>
        </div>

        {/* Posts List */}
        <div className="space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{post.title}</h3>
                  <p className="text-gray-600 mb-2">{post.excerpt}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>Por {post.author}</span>
                    <span>{post.date}</span>
                    <span>{post.readTime} de leitura</span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="text-blue-600 hover:text-blue-800 p-2">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button className="text-green-600 hover:text-green-800 p-2">
                    <Edit className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )

  const renderForm = () => (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4">
            <h1 className="text-2xl font-bold text-gray-900">Formulário de Contato</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome Completo
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Digite seu nome completo"
                value={formData.name || ''}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="seu@email.com"
                value={formData.email || ''}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Assunto
              </label>
              <select 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={formData.subject || ''}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
              >
                <option value="">Selecione um assunto</option>
                <option value="duvida">Dúvida</option>
                <option value="sugestao">Sugestão</option>
                <option value="reclamacao">Reclamação</option>
                <option value="outro">Outro</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mensagem
              </label>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-32 resize-none"
                placeholder="Digite sua mensagem..."
                value={formData.message || ''}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              />
            </div>
            
                         <button 
               type="submit"
               className={`w-full ${colors.primary} text-white py-3 rounded-lg hover:${colors.secondary} transition-colors`}
             >
               Enviar Mensagem
             </button>
          </form>
        </div>
      </main>
    </div>
  )

  const renderWebsite = () => (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">Meu Site</h1>
            <nav className="flex space-x-6">
              <a href="#" className="text-gray-600 hover:text-gray-900">Início</a>
              <a href="#" className="text-gray-600 hover:text-gray-900">Sobre</a>
              <a href="#" className="text-gray-600 hover:text-gray-900">Serviços</a>
              <a href="#" className="text-gray-600 hover:text-gray-900">Contato</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {/* Hero Section */}
                 <section className={`bg-gradient-to-r ${colors.primary} to-purple-600 text-white py-20`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-6">Bem-vindo ao Nosso Site</h2>
            <p className="text-xl mb-8 opacity-90">
              Uma solução moderna e elegante para suas necessidades
            </p>
                         <button className={`bg-white ${colors.text} px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors`}>
               Saiba Mais
             </button>
          </div>
        </section>

        {/* Features */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-3xl font-bold text-center text-gray-900 mb-16">
              Nossas Funcionalidades
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                                 <div className={`w-16 h-16 ${colors.primary.replace('bg-', 'bg-').replace('600', '100')} rounded-full flex items-center justify-center mx-auto mb-4`}>
                   <CheckCircle className={`w-8 h-8 ${colors.text}`} />
                 </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">Design Responsivo</h4>
                <p className="text-gray-600">Funciona perfeitamente em todos os dispositivos</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">Performance Otimizada</h4>
                <p className="text-gray-600">Carregamento rápido e eficiente</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-purple-600" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-2">Segurança Avançada</h4>
                <p className="text-gray-600">Proteção completa para seus dados</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )

  const renderSystem = () => {
    switch (systemType) {
      case 'ecommerce':
        return renderEcommerce()
      case 'dashboard':
        return renderDashboard()
      case 'cms':
        return renderCMS()
      case 'form':
        return renderForm()
      default:
        return renderWebsite()
    }
  }

  return (
    <div className="h-full">
      <AnimatePresence mode="wait">
        <motion.div
          key={systemType}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="h-full"
        >
          {renderSystem()}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Code, Globe, Database, ShoppingCart, BarChart3, FileText, Zap, MessageCircle } from 'lucide-react'
import SystemGenerator from '@/components/SystemGenerator'
import FeatureCard from '@/components/FeatureCard'
import Header from '@/components/Header'

export default function Home() {
  const [showGenerator, setShowGenerator] = useState(false)

  const features = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Aplicações Web Responsivas",
      description: "Sites modernos e elegantes que funcionam perfeitamente em todos os dispositivos"
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Sistemas Personalizados",
      description: "Funcionalidades sob medida para suas necessidades específicas"
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Gestão de Conteúdo",
      description: "Sistemas CMS completos para gerenciar seu conteúdo digital"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Dashboards Interativos",
      description: "Painéis de controle com visualizações de dados avançadas"
    },
    {
      icon: <ShoppingCart className="w-8 h-8" />,
      title: "E-commerce Completo",
      description: "Lojas online com todas as funcionalidades necessárias"
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Formulários Inteligentes",
      description: "Formulários interativos com validação e automação"
    },
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: "Chat com IA",
      description: "Converse com a IA para refinar seu sistema em tempo real"
    }
  ]

  return (
    <div className="min-h-screen">
      <Header />
      
      {!showGenerator ? (
        <main className="container mx-auto px-4 py-12">
          {/* Hero Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center mb-6">
              <Sparkles className="w-12 h-12 text-primary-600 mr-3" />
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                SystemCodeAI
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              O sistema que cria sistemas automaticamente. Descreva o que você quer e converse com nossa IA para refinar seu sistema em tempo real!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowGenerator(true)}
              className="btn-primary text-lg px-8 py-4 flex items-center mx-auto"
            >
              <Zap className="w-5 h-5 mr-2" />
              Começar a Criar
            </motion.button>
          </motion.div>

          {/* Features Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          >
            {features.map((feature, index) => (
              <FeatureCard 
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={index * 0.1}
              />
            ))}
          </motion.div>

          {/* CTA Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Pronto para transformar suas ideias em realidade?
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Nossa tecnologia de IA avançada analisa sua descrição e permite que você refine o sistema através de uma conversa interativa. 
              Veja as mudanças em tempo real enquanto conversa com a IA!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowGenerator(true)}
              className="btn-primary text-lg px-8 py-4"
            >
              Criar Meu Sistema Agora
            </motion.button>
          </motion.div>
        </main>
      ) : (
        <SystemGenerator onBack={() => setShowGenerator(false)} />
      )}
    </div>
  )
}

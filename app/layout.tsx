import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SystemCodeAI - Sistema que Cria Sistemas',
  description: 'Crie aplicações web, sites, dashboards e sistemas personalizados automaticamente. Descreva o que você quer e nosso sistema irá gerar tudo para você.',
  keywords: 'gerador de sistemas, aplicações web, sites, dashboards, automação, código',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
          {children}
        </div>
      </body>
    </html>
  )
}

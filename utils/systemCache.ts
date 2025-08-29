// Sistema de cache local para armazenar informações do sistema
export interface CachedSystem {
  id: string
  description: string
  structure: {
    header: {
      logo: string
      menuItems: string[]
      actions: string[]
    }
    body: {
      sections: Array<{
        type: 'hero' | 'features' | 'content' | 'gallery' | 'contact'
        title: string
        content: string
        components: string[]
      }>
    }
    footer: {
      links: string[]
      social: string[]
      copyright: string
    }
    pages: Array<{
      name: string
      path: string
      components: string[]
    }>
  }
  generatedFiles: Record<string, string>
  timestamp: number
  lastModified: number
}

class SystemCache {
  private readonly STORAGE_KEY = 'systemcodeai_cache'
  private readonly MAX_CACHE_SIZE = 10

  // Salvar sistema no cache
  saveSystem(system: Omit<CachedSystem, 'id' | 'timestamp' | 'lastModified'>): string {
    const id = this.generateId()
    const timestamp = Date.now()
    
    const cachedSystem: CachedSystem = {
      ...system,
      id,
      timestamp,
      lastModified: timestamp
    }

    const cache = this.getCache()
    cache[id] = cachedSystem

    // Manter apenas os sistemas mais recentes
    if (Object.keys(cache).length > this.MAX_CACHE_SIZE) {
      const oldestId = Object.keys(cache).sort((a, b) => 
        cache[a].timestamp - cache[b].timestamp
      )[0]
      delete cache[oldestId]
    }

    this.saveCache(cache)
    return id
  }

  // Carregar sistema do cache
  loadSystem(id: string): CachedSystem | null {
    const cache = this.getCache()
    return cache[id] || null
  }

  // Atualizar sistema existente
  updateSystem(id: string, updates: Partial<CachedSystem>): boolean {
    const cache = this.getCache()
    if (cache[id]) {
      cache[id] = {
        ...cache[id],
        ...updates,
        lastModified: Date.now()
      }
      this.saveCache(cache)
      return true
    }
    return false
  }

  // Listar todos os sistemas em cache
  listSystems(): CachedSystem[] {
    const cache = this.getCache()
    return Object.values(cache).sort((a, b) => b.lastModified - a.lastModified)
  }

  // Remover sistema do cache
  removeSystem(id: string): boolean {
    const cache = this.getCache()
    if (cache[id]) {
      delete cache[id]
      this.saveCache(cache)
      return true
    }
    return false
  }

  // Limpar todo o cache
  clearCache(): void {
    localStorage.removeItem(this.STORAGE_KEY)
  }

  // Verificar se há sistemas salvos
  hasSystems(): boolean {
    const cache = this.getCache()
    return Object.keys(cache).length > 0
  }

  // Obter estatísticas do cache
  getCacheStats(): {
    totalSystems: number
    totalSize: number
    oldestSystem: number
    newestSystem: number
  } {
    const cache = this.getCache()
    const systems = Object.values(cache)
    
    if (systems.length === 0) {
      return {
        totalSystems: 0,
        totalSize: 0,
        oldestSystem: 0,
        newestSystem: 0
      }
    }

    const timestamps = systems.map(s => s.timestamp)
    const totalSize = JSON.stringify(cache).length

    return {
      totalSystems: systems.length,
      totalSize,
      oldestSystem: Math.min(...timestamps),
      newestSystem: Math.max(...timestamps)
    }
  }

  // Exportar cache para backup
  exportCache(): string {
    const cache = this.getCache()
    return JSON.stringify(cache, null, 2)
  }

  // Importar cache de backup
  importCache(backupData: string): boolean {
    try {
      const cache = JSON.parse(backupData)
      this.saveCache(cache)
      return true
    } catch (error) {
      console.error('Erro ao importar cache:', error)
      return false
    }
  }

  // Gerar ID único
  private generateId(): string {
    return `system_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  // Obter cache do localStorage
  private getCache(): Record<string, CachedSystem> {
    try {
      const cached = localStorage.getItem(this.STORAGE_KEY)
      return cached ? JSON.parse(cached) : {}
    } catch (error) {
      console.error('Erro ao carregar cache:', error)
      return {}
    }
  }

  // Salvar cache no localStorage
  private saveCache(cache: Record<string, CachedSystem>): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(cache))
    } catch (error) {
      console.error('Erro ao salvar cache:', error)
    }
  }
}

// Instância singleton do cache
export const systemCache = new SystemCache()

// Hooks úteis para React
export const useSystemCache = () => {
  return {
    saveSystem: systemCache.saveSystem.bind(systemCache),
    loadSystem: systemCache.loadSystem.bind(systemCache),
    updateSystem: systemCache.updateSystem.bind(systemCache),
    listSystems: systemCache.listSystems.bind(systemCache),
    removeSystem: systemCache.removeSystem.bind(systemCache),
    clearCache: systemCache.clearCache.bind(systemCache),
    hasSystems: systemCache.hasSystems.bind(systemCache),
    getCacheStats: systemCache.getCacheStats.bind(systemCache),
    exportCache: systemCache.exportCache.bind(systemCache),
    importCache: systemCache.importCache.bind(systemCache)
  }
}

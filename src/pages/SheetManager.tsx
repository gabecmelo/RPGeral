import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../contexts/AuthContext'
import { ThemeToggle } from '../components/ThemeToggle'
import { LanguageSwitcher } from '../components/LanguageSwitcher'
import { SystemSelector } from '../components/SystemSelector'
import { Search, Plus, SlidersHorizontal, ArrowUpDown, User } from 'lucide-react'
import { Link } from 'react-router-dom'

// Mock character data
interface Character {
  id: string
  name: string
  system: 'ordem' | 'dnd5e' | 'tormenta20'
  level?: number
  nex?: number
  avatar?: string
  class?: string
}

const mockCharacters: Character[] = [
  {
    id: '1',
    name: 'Dante Vasconcellos',
    system: 'ordem',
    nex: 55,
    class: 'Combatente',
  },
  {
    id: '2',
    name: 'Liz Almeida',
    system: 'ordem',
    nex: 30,
    class: 'Ocultista',
  },
  {
    id: '3',
    name: 'César Oliveira',
    system: 'ordem',
    nex: 45,
    class: 'Especialista',
  },
]

type SortOrder = 'asc' | 'desc'

export function SheetManager() {
  const { t } = useTranslation()
  const { user, signOut } = useAuth()
  const [characters] = useState<Character[]>(mockCharacters)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterSystem, setFilterSystem] = useState<string>('all')
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc')
  const [isSystemSelectorOpen, setIsSystemSelectorOpen] = useState(false)

  // Filter and sort logic
  const filteredAndSortedCharacters = useMemo(() => {
    let result = [...characters]

    // Apply search filter
    if (searchQuery.trim()) {
      result = result.filter((char) =>
        char.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Apply system filter
    if (filterSystem !== 'all') {
      result = result.filter((char) => char.system === filterSystem)
    }

    // Apply sorting
    result.sort((a, b) => {
      const comparison = a.name.localeCompare(b.name)
      return sortOrder === 'asc' ? comparison : -comparison
    })

    return result
  }, [characters, searchQuery, filterSystem, sortOrder])

  const handleSignOut = async () => {
    await signOut()
  }

  const handleSystemSelect = (systemId: string) => {
    console.log('Selected system:', systemId)
    // TODO: Navigate to character creation page for the selected system
    setIsSystemSelectorOpen(false)
  }

  const toggleSort = () => {
    setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300">
      {/* Header */}
      <header className="border-b border-slate-200 dark:border-slate-700/50 bg-white/80 dark:bg-slate-900/50 backdrop-blur-sm transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <Link
              to="/"
              className="text-lg sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:opacity-80 transition-opacity"
            >
              ⚔️ {t('common.app_name')}
            </Link>

            <div className="flex items-center gap-1.5 sm:gap-4">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <LanguageSwitcher />
                <ThemeToggle />
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <span className="hidden sm:inline text-sm text-slate-600 dark:text-slate-400">
                  {user?.user_metadata?.username || user?.email}
                </span>
                <button
                  onClick={handleSignOut}
                  className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs sm:text-sm font-medium transition-colors border border-slate-200 dark:border-slate-700 cursor-pointer"
                >
                  {t('home.sign_out')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-6 sm:py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 dark:text-white mb-2">
            {t('sheetManager.title')}
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            {t('sheetManager.subtitle')}
          </p>
        </div>

        {/* Controls Bar */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              placeholder={t('sheetManager.searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all text-sm"
            />
          </div>

          {/* Filter Dropdown */}
          <div className="relative">
            <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500 pointer-events-none" />
            <select
              value={filterSystem}
              onChange={(e) => setFilterSystem(e.target.value)}
              className="pl-10 pr-8 py-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all text-sm appearance-none cursor-pointer min-w-[180px]"
            >
              <option value="all">{t('sheetManager.allSystems')}</option>
              <option value="ordem">{t('systems.ordem')}</option>
              <option value="dnd5e">{t('systems.dnd5e')}</option>
              <option value="tormenta20">{t('systems.tormenta20')}</option>
            </select>
          </div>

          {/* Sort Button */}
          <button
            onClick={toggleSort}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-sm font-medium"
            title={sortOrder === 'asc' ? t('sheetManager.sortAZ') : t('sheetManager.sortZA')}
          >
            <ArrowUpDown className="w-4 h-4" />
            <span className="hidden sm:inline">
              {sortOrder === 'asc' ? t('sheetManager.sortAZ') : t('sheetManager.sortZA')}
            </span>
          </button>
        </div>

        {/* Characters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {/* New Character Card */}
          <button
            onClick={() => setIsSystemSelectorOpen(true)}
            className="group relative h-64 sm:h-72 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-500 bg-slate-50/50 dark:bg-slate-800/50 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 transition-all duration-200 flex flex-col items-center justify-center gap-3 cursor-pointer"
          >
            <div className="w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Plus className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="text-center px-4">
              <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-1">
                {t('sheetManager.newCharacter')}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {t('sheetManager.newCharacterDesc')}
              </p>
            </div>
          </button>

          {/* Character Cards */}
          {filteredAndSortedCharacters.map((character) => (
            <div
              key={character.id}
              className="group relative h-64 sm:h-72 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-blue-400 dark:hover:border-blue-500 transition-all duration-200 overflow-hidden cursor-pointer hover:shadow-xl dark:hover:shadow-2xl"
            >
              {/* Avatar Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 dark:from-blue-500/10 dark:via-purple-500/10 dark:to-pink-500/10" />

              {/* Content */}
              <div className="relative h-full p-6 flex flex-col">
                {/* Avatar */}
                <div className="flex-shrink-0 w-20 h-20 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <User className="w-10 h-10 text-slate-400 dark:text-slate-500" />
                </div>

                {/* Info */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 line-clamp-2">
                    {character.name}
                  </h3>
                  {character.class && (
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                      {character.class}
                    </p>
                  )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {t(`systems.${character.system}`)}
                  </span>
                  <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                    {character.nex !== undefined && `${t('sheetManager.nex')} ${character.nex}`}
                    {character.level !== undefined && `${t('sheetManager.level')} ${character.level}`}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredAndSortedCharacters.length === 0 && (
          <div className="text-center py-12">
            <div className="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
              <User className="w-10 h-10 text-slate-400 dark:text-slate-500" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-2">
              {t('sheetManager.noCharacters')}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6">
              {t('sheetManager.noCharactersDesc')}
            </p>
            <button
              onClick={() => setIsSystemSelectorOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors"
            >
              <Plus className="w-5 h-5" />
              {t('sheetManager.newCharacter')}
            </button>
          </div>
        )}
      </main>

      {/* System Selector Modal */}
      <SystemSelector
        isOpen={isSystemSelectorOpen}
        onClose={() => setIsSystemSelectorOpen(false)}
        onSelect={handleSystemSelect}
      />
    </div>
  )
}

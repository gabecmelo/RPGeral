import { useTranslation } from 'react-i18next'
import { X, Sparkles, Lock } from 'lucide-react'

interface SystemSelectorProps {
  isOpen: boolean
  onClose: () => void
  onSelect: (systemId: string) => void
}

interface RPGSystem {
  id: string
  nameKey: string
  description: string
  color: string
  bgColor: string
  borderColor: string
  icon: string
  available: boolean
}

const systems: RPGSystem[] = [
  {
    id: 'ordem',
    nameKey: 'systems.ordem',
    description: 'A modern horror RPG set in Brazil with paranormal investigations',
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    borderColor: 'border-blue-200 dark:border-blue-800/50',
    icon: '🔮',
    available: true,
  },
  {
    id: 'dnd5e',
    nameKey: 'systems.dnd5e',
    description: 'The world\'s greatest roleplaying game',
    color: 'text-red-600 dark:text-red-400',
    bgColor: 'bg-red-50 dark:bg-red-900/20',
    borderColor: 'border-red-200 dark:border-red-800/50',
    icon: '🐉',
    available: false,
  },
  {
    id: 'tormenta20',
    nameKey: 'systems.tormenta20',
    description: 'The most popular Brazilian fantasy RPG',
    color: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-purple-50 dark:bg-purple-900/20',
    borderColor: 'border-purple-200 dark:border-purple-800/50',
    icon: '⚔️',
    available: false,
  },
]

export function SystemSelector({ isOpen, onClose, onSelect }: SystemSelectorProps) {
  const { t } = useTranslation()

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
              {t('sheetManager.systemSelector.title')}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {t('sheetManager.systemSelector.subtitle')}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-slate-500 dark:text-slate-400" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {systems.map((system) => (
            <button
              key={system.id}
              onClick={() => system.available && onSelect(system.id)}
              disabled={!system.available}
              className={`relative group p-6 rounded-xl border-2 transition-all duration-200 text-left ${
                system.available
                  ? `${system.borderColor} ${system.bgColor} hover:scale-105 hover:shadow-lg cursor-pointer`
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 opacity-60 cursor-not-allowed'
              }`}
            >
              {!system.available && (
                <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-slate-200 dark:bg-slate-700 text-xs font-medium text-slate-600 dark:text-slate-400">
                  <Lock className="w-3 h-3" />
                  {t('sheetManager.systemSelector.comingSoon')}
                </div>
              )}

              <div className="text-4xl mb-3">{system.icon}</div>

              <h3 className={`text-lg font-bold mb-2 ${system.available ? system.color : 'text-slate-500 dark:text-slate-400'}`}>
                {t(system.nameKey)}
              </h3>

              <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
                {system.description}
              </p>

              {system.available && (
                <div className={`flex items-center gap-2 text-sm font-medium ${system.color}`}>
                  <Sparkles className="w-4 h-4" />
                  {t('sheetManager.systemSelector.select')}
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="flex justify-end gap-3 p-6 border-t border-slate-200 dark:border-slate-700">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium transition-colors"
          >
            {t('sheetManager.systemSelector.cancel')}
          </button>
        </div>
      </div>
    </div>
  )
}

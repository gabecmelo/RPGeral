import { useTranslation } from 'react-i18next'
import { Languages, ChevronDown } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

const languages = [
  { code: 'en', label: 'English', flag: '🇺🇸 / 🇬🇧' },
  { code: 'pt-BR', label: 'Português (BR)', flag: '🇧🇷' },
]

export function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0]

  const handleLanguageChange = (langCode: string) => {
    i18n.changeLanguage(langCode)
    setIsOpen(false)
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={dropdownRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-3 py-3 rounded-lg bg-white/80 dark:bg-slate-800/50 hover:bg-slate-100/80 dark:hover:bg-slate-700/50 border border-slate-300 dark:border-slate-600 shadow-sm transition-all duration-200 cursor-pointer"
        aria-label="Select language"
        aria-expanded={isOpen}
      >
        <Languages className="w-4 h-4 text-slate-600 dark:text-slate-400 flex-shrink-0" />
        <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
          {currentLanguage.flag} <span className='hidden sm:inline'>{currentLanguage.label}</span>
        </span>
        <ChevronDown 
          className={`w-4 h-4 text-slate-600 dark:text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      <div
        className={`absolute right-0 mt-2 w-full rounded-lg bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm border border-slate-300 dark:border-slate-600 shadow-xl overflow-hidden transition-all duration-300 origin-top ${
          isOpen 
            ? 'opacity-100 scale-y-100 translate-y-0' 
            : 'opacity-0 scale-y-0 -translate-y-2 pointer-events-none'
        }`}
        style={{ transformOrigin: 'top' }}
      >
        {languages.map((language, index) => (
          <button
            key={language.code}
            onClick={() => handleLanguageChange(language.code)}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all duration-200 ${
              i18n.language === language.code
                ? 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 border-l-4 border-amber-500'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50 border-l-4 border-transparent'
            }`}
            style={{
              animationDelay: `${index * 50}ms`,
              animation: isOpen ? 'slideDown 0.3s ease-out forwards' : 'none'
            }}
          >
            <span className="text-lg">{language.flag}</span>
            <span>{language.label}</span>
          </button>
        ))}
      </div>

      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}

import { useAuth } from '../contexts/AuthContext'
import { ThemeToggle } from '../components/ThemeToggle'
import { LanguageSwitcher } from '../components/LanguageSwitcher'
import { User, Users, Dices } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export function HomePage() {
  const { user, signOut } = useAuth()
  const { t } = useTranslation()

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300">
      <header className="border-b border-slate-200 dark:border-slate-700/50 bg-white/80 dark:bg-slate-900/50 backdrop-blur-sm transition-colors duration-300 py-4 sm:py-0">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <h1 className="text-lg sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-red-500">
              ⚔️ {t('common.app_name')}
            </h1>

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
                  className="p-3 sm:px-4 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs sm:text-sm font-medium transition-colors border border-slate-200 dark:border-slate-700 cursor-pointer"
                >
                  {t('home.sign_out')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-6 sm:py-12">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-800 dark:text-white mb-3 sm:mb-4 px-2">
            {t('home.welcome', { username: user?.user_metadata?.username || 'Adventurer' })}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-2xl mx-auto px-4">
            {t('home.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <Link
            to="/characters"
            className="bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-700/50 p-5 sm:p-6 hover:border-amber-400 dark:hover:border-amber-500/30 transition-colors group shadow-lg dark:shadow-none"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-500/10 flex items-center justify-center mb-4 group-hover:bg-amber-200 dark:group-hover:bg-amber-500/20 transition-colors">
              <User className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-slate-800 dark:text-white mb-2">{t('home.characters.title')}</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-3 sm:mb-4">
              {t('home.characters.description')}
            </p>
            <span className="text-amber-600 dark:text-amber-400 text-sm font-semibold">{t('home.characters.test_now')}</span>
          </Link>

          <div className="bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-700/50 p-6 hover:border-purple-400 dark:hover:border-purple-500/30 transition-colors group shadow-lg dark:shadow-none">
            <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-500/10 flex items-center justify-center mb-4 group-hover:bg-purple-200 dark:group-hover:bg-purple-500/20 transition-colors">
              <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-2">{t('home.sessions.title')}</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
              {t('home.sessions.description')}
            </p>
            <span className="text-purple-600 dark:text-purple-400 text-sm font-medium">{t('home.sessions.coming_soon')}</span>
          </div>

          <div className="bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-700/50 p-6 hover:border-emerald-400 dark:hover:border-emerald-500/30 transition-colors group shadow-lg dark:shadow-none">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-500/10 flex items-center justify-center mb-4 group-hover:bg-emerald-200 dark:group-hover:bg-emerald-500/20 transition-colors">
              <Dices className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-2">{t('home.dice.title')}</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
              {t('home.dice.description')}
            </p>
            <span className="text-emerald-600 dark:text-emerald-400 text-sm font-medium">{t('home.dice.coming_soon')}</span>
          </div>
        </div>
      </main>
    </div>
  )
}

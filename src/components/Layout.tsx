import { Check, MessagesSquare, Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { useApp } from '../store'

export default function Layout() {
  const { toast } = useApp()
  const [dark, setDark] = useState(() => localStorage.getItem('cp-theme') === 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('cp-theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <header className="border-b border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-8 py-4">
          <NavLink to="/" className="flex items-center gap-2">
            <MessagesSquare className="h-4 w-4 text-neutral-900 dark:text-neutral-100" />
            <span className="text-[16px] font-medium tracking-tight">Counterpart</span>
            <span className="hidden text-[11.5px] text-neutral-400 sm:inline dark:text-neutral-500">
              the questions before the spec
            </span>
          </NavLink>
          <button
            onClick={() => setDark((d) => !d)}
            title={dark ? 'Light mode' : 'Dark mode'}
            className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:text-neutral-500 dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-8 py-12">
        <Outlet />
      </main>

      <footer className="mx-auto max-w-4xl px-8 pb-14 text-[11px] leading-relaxed text-neutral-400 dark:text-neutral-600">
        Counterpart · demo environment. The company, the feature request and the generated spec are synthetic. Nothing
        here describes a real product or a real payment integration.
      </footer>

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 slide-up">
          <div className="flex items-center gap-2.5 rounded-xl bg-neutral-900 px-4 py-3 text-[13px] text-white dark:bg-neutral-100 dark:text-neutral-900">
            <Check className="h-4 w-4 shrink-0 text-emerald-400 dark:text-emerald-600" />
            {toast}
          </div>
        </div>
      )}
    </div>
  )
}

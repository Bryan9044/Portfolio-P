import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import Header from './components/Header'
import Body from './components/Body'
import Footer from './components/Footer'

function App() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-transparent text-slate-800 transition-colors dark:text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/2 -z-10 h-[34rem] w-[52rem] -translate-x-1/2 rounded-full bg-indigo-200/50 blur-3xl dark:bg-indigo-950/50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12rem] top-[36rem] -z-10 h-80 w-80 rounded-full bg-sky-100/70 blur-3xl dark:bg-sky-950/30"
      />

      <button
        type="button"
        onClick={() => setIsDark((current) => !current)}
        aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        aria-pressed={isDark}
        className="fixed right-4 top-4 z-20 flex min-h-12 min-w-12 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 dark:focus-visible:ring-indigo-700"
      >
        {isDark ? <Sun aria-hidden="true" className="h-5 w-5" /> : <Moon aria-hidden="true" className="h-5 w-5" />}
      </button>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-12 pt-20 sm:gap-16 sm:px-8 sm:pb-16 sm:pt-24">
        <nav aria-label="Main navigation" className="rounded-2xl border border-slate-200/80 bg-white/75 p-1.5 shadow-sm shadow-slate-900/5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80">
          <ul className="grid grid-cols-2 gap-1 sm:flex sm:flex-wrap sm:justify-center">
            <li><a href="#about-heading" className="flex min-h-11 items-center justify-center rounded-xl px-3 py-2 text-center text-sm font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-indigo-200 dark:focus-visible:ring-indigo-700">About me</a></li>
            <li><a href="#experience-heading" className="flex min-h-11 items-center justify-center rounded-xl px-3 py-2 text-center text-sm font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-indigo-200 dark:focus-visible:ring-indigo-700">Experience</a></li>
            <li><a href="#projects-heading" className="flex min-h-11 items-center justify-center rounded-xl px-3 py-2 text-center text-sm font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-indigo-200 dark:focus-visible:ring-indigo-700">Projects</a></li>
            <li><a href="#courses-heading" className="flex min-h-11 items-center justify-center rounded-xl px-3 py-2 text-center text-sm font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-indigo-200 dark:focus-visible:ring-indigo-700">Courses &amp; certifications</a></li>
            <li className="col-span-2 sm:col-span-1"><a href="#story-heading" className="flex min-h-11 items-center justify-center rounded-xl px-3 py-2 text-center text-sm font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-indigo-200 dark:focus-visible:ring-indigo-700">My story</a></li>
          </ul>
        </nav>
        <Header />
        <Body />
        <Footer />
      </div>
    </div>
  )
}

export default App

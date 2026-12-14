import { ArrowUpRight, FileText } from 'lucide-react'

interface CourseCardProps {
  title: string
  institution: string
  image?: string
  certificateUrl?: string
}

export default function CourseCard({ title, institution, image, certificateUrl }: CourseCardProps) {
  return (
    <article className="group relative flex min-h-36 items-center gap-4 overflow-hidden rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-sm shadow-slate-900/5 transition duration-300 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-lg hover:shadow-slate-900/10 motion-reduce:transform-none motion-reduce:transition-none dark:border-slate-800 dark:bg-slate-900/85 dark:hover:border-indigo-700 sm:gap-5 sm:p-5">
      <span aria-hidden="true" className="absolute inset-y-5 left-0 w-1 rounded-r-full bg-indigo-500/80" />
      {image && (
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-slate-50 ring-1 ring-slate-200/80 dark:bg-slate-800 dark:ring-slate-700">
          <img
            src={image}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="h-12 w-12 object-contain"
          />
        </div>
      )}
      <div className="min-w-0 flex-1 py-1">
        <p className="text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-indigo-700 dark:text-indigo-300">{institution}</p>
        <h3 className="mt-1.5 text-base font-bold leading-6 tracking-[-0.025em] text-slate-950 dark:text-white">{title}</h3>
      </div>
      {certificateUrl && (
        <a
          href={certificateUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${title} certificate from ${institution} (opens in a new tab)`}
          className="flex h-11 w-11 shrink-0 items-center justify-center gap-0.5 rounded-xl border border-slate-200 bg-white text-indigo-800 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-300 dark:hover:border-indigo-700 dark:hover:bg-slate-700 dark:focus-visible:ring-indigo-700"
        >
          <FileText aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" />
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
        </a>
      )}
    </article>
  )
}
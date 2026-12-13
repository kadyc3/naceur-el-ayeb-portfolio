import { useMemo, useState } from 'react'
import { Search, X, ExternalLink, ArrowUpDown, Award, FileText } from 'lucide-react'
import type { PublicationType } from '../data/cv'
import { useLang } from '../i18n'
import { Reveal } from './ui'

export default function Publications() {
  const { cv, t } = useLang()
  const { publications, profile } = cv

  const filters: { id: 'all' | PublicationType; label: string }[] = [
    { id: 'all', label: t.publications.all },
    { id: 'journal', label: t.publications.journal },
    { id: 'patent', label: t.publications.patent },
    { id: 'forthcoming', label: t.publications.forthcoming },
  ]

  const [query, setQuery] = useState('')
  const [type, setType] = useState<'all' | PublicationType>('all')
  const [newestFirst, setNewestFirst] = useState(true)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return publications
      .filter((pub) => (type === 'all' ? true : pub.type === type))
      .filter((pub) => {
        if (!q) return true
        return [pub.title, pub.authors, pub.venue, String(pub.year), pub.details ?? '']
          .join(' ')
          .toLowerCase()
          .includes(q)
      })
      .sort((a, b) => {
        const weight = (p: typeof a) => (p.type === 'forthcoming' ? 1 : 0)
        if (a.year !== b.year) return newestFirst ? b.year - a.year : a.year - b.year
        if (weight(a) !== weight(b)) return weight(a) - weight(b)
        return newestFirst ? b.id - a.id : a.id - b.id
      })
  }, [query, type, newestFirst])

  return (
    <section id="publications" className="bg-white" aria-labelledby="publications-title">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="label mb-4 text-gold">{t.publications.eyebrow}</p>
              <h2 id="publications-title" className="text-3xl leading-[1.15] text-navy sm:text-4xl lg:text-[2.75rem]">
                {t.publications.title}
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pl-8">
              <p className="text-[1.0625rem] leading-relaxed text-charcoal/70">
                {t.publications.intro(
                  publications.filter((p) => p.type === 'journal').length,
                  publications.filter((p) => p.type === 'patent').length,
                  publications.filter((p) => p.type === 'forthcoming').length,
                )}
              </p>
              <p className="mt-4 text-[0.8125rem] text-forest/90">{profile.researchGateScore}</p>
            </div>
          </div>
        </Reveal>

        {/* Toolbar */}
        <Reveal delay={60}>
          <div className="mt-12 flex flex-col gap-5 border-y border-navy/12 py-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-x-1 gap-y-2" role="group" aria-label={t.publications.filterAria}>
              {filters.map((filter) => {
                const active = type === filter.id
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setType(filter.id)}
                    aria-pressed={active}
                    className={`px-3.5 py-1.5 text-[0.75rem] font-medium tracking-[0.04em] transition-colors ${
                      active
                        ? 'bg-navy text-ivory'
                        : 'text-charcoal/60 hover:bg-navy/5 hover:text-navy'
                    }`}
                  >
                    {filter.label}
                  </button>
                )
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <label htmlFor="pub-search" className="sr-only">
                  {t.publications.searchLabel}
                </label>
                <Search
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-charcoal/40"
                />
                <input
                  id="pub-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.publications.searchPlaceholder}
                  className="w-full min-w-0 border border-navy/15 bg-ivory/60 py-2.5 pr-9 pl-9 text-[0.8125rem] text-charcoal placeholder:text-charcoal/40 focus:border-navy/40 focus:bg-white focus:outline-none sm:w-80"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-charcoal/40 hover:text-navy"
                    aria-label={t.publications.clear}
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() => setNewestFirst((v) => !v)}
                aria-label={t.publications.sortAria(newestFirst)}
                className="inline-flex items-center gap-2 border border-navy/15 px-3.5 py-2.5 text-[0.75rem] font-medium tracking-[0.04em] text-navy transition-colors hover:border-navy/40 hover:bg-navy/5"
              >
                <ArrowUpDown size={14} strokeWidth={1.75} aria-hidden="true" />
                {newestFirst ? t.publications.newestFirst : t.publications.oldestFirst}
              </button>
            </div>
          </div>
        </Reveal>

        <p className="mt-6 text-[0.75rem] tracking-wide text-charcoal/45" role="status" aria-live="polite">
          {t.publications.count(results.length, query)}
        </p>

        {results.length === 0 ? (
          <div className="mt-10 border border-dashed border-navy/20 px-6 py-16 text-center">
            <p className="font-serif text-xl text-navy">{t.publications.empty}</p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setType('all')
              }}
              className="mt-4 text-[0.8125rem] text-forest underline decoration-gold/60 underline-offset-4 hover:text-navy"
            >
              {t.publications.resetFilters}
            </button>
          </div>
        ) : (
          <ol className="mt-2">
            {results.map((pub, index) => (
              <Reveal as="li" key={pub.id} delay={Math.min(index, 6) * 30}>
                <article className="group grid gap-4 border-b border-navy/10 py-7 sm:grid-cols-[5.5rem_1fr] sm:gap-8">
                  <div className="flex items-center gap-3 sm:block">
                    <span className="font-serif text-2xl text-navy">{pub.year}</span>
                    <span className="label mt-0 block text-[0.5625rem] text-gold sm:mt-2">
                      {pub.type === 'patent'
                        ? t.publications.typePatent
                        : pub.type === 'forthcoming'
                          ? t.publications.typeForthcoming
                          : t.publications.typeJournal}
                    </span>
                  </div>
                  <div>
                    <h3 className="max-w-3xl text-[1.0625rem] leading-snug text-navy sm:text-[1.1rem]">
                      {pub.title}
                    </h3>
                    <p className="mt-2 max-w-3xl text-[0.8125rem] leading-relaxed text-charcoal/60">{pub.authors}</p>
                    <p className="mt-2 max-w-3xl text-[0.875rem] leading-relaxed text-charcoal/75 italic">
                      {pub.venue}
                      {pub.details ? `, ${pub.details}` : ''}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                      {pub.impactFactor && (
                        <span className="inline-flex items-center gap-1.5 text-[0.6875rem] tracking-wide text-forest/85 uppercase">
                          <FileText size={12} aria-hidden="true" />
                          IF {pub.impactFactor}
                        </span>
                      )}
                      {pub.quartile && (
                        <span className="inline-flex items-center gap-1.5 text-[0.6875rem] tracking-wide text-forest/85 uppercase">
                          <Award size={12} aria-hidden="true" />
                          {pub.quartile}
                        </span>
                      )}
                      {pub.doi && (
                        <a
                          href={pub.doi}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 text-[0.75rem] text-navy underline decoration-gold/60 decoration-1 underline-offset-4 transition-colors hover:text-forest"
                        >
                          {pub.doi.replace('https://doi.org/', 'DOI ')}
                          <ExternalLink size={12} aria-hidden="true" />
                        </a>
                      )}
                      {pub.note && !pub.doi && (
                        <span className="text-[0.6875rem] tracking-wide text-charcoal/40 italic">{pub.note}</span>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </ol>
        )}

        <p className="mt-10 max-w-3xl text-[0.8125rem] leading-relaxed text-charcoal/50">
          {t.publications.footnote}
        </p>
      </div>
    </section>
  )
}

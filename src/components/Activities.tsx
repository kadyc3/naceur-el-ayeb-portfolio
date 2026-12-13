import { useMemo, useState } from 'react'
import { useLang } from '../i18n'
import { normalize } from '../lib/search'
import { ClearButton, SearchField, SortButton, YearSelect } from './ListTools'
import { Reveal } from './ui'
export default function Activities() {
  const { cv, t } = useLang()
  const { academicActivities, memberships, oralCommunications, posters, peerReview } = cv

  const [posterQuery, setPosterQuery] = useState('')
  const [posterYear, setPosterYear] = useState<'all' | number>('all')
  const [posterNewestFirst, setPosterNewestFirst] = useState(true)

  const posterYears = useMemo(
    () => Array.from(new Set(posters.map((poster) => poster.year))).sort((a, b) => b - a),
    [posters],
  )

  const visiblePosters = useMemo(() => {
    const q = normalize(posterQuery.trim())
    return posters
      .filter((poster) => (posterYear === 'all' ? true : poster.year === posterYear))
      .filter((poster) => {
        if (!q) return true
        return normalize(
          [poster.title, poster.authors ?? '', poster.event, poster.place, String(poster.year)].join(
            ' ',
          ),
        ).includes(q)
      })
      .sort((a, b) => (posterNewestFirst ? b.year - a.year : a.year - b.year))
  }, [posters, posterQuery, posterYear, posterNewestFirst])

  const posterFiltersActive = posterQuery.trim() !== '' || posterYear !== 'all'

  const clearPosterFilters = () => {
    setPosterQuery('')
    setPosterYear('all')
  }

  return (
    <section id="activities" className="texture bg-ivory" aria-labelledby="activities-title">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <Reveal>
          <div className="grid gap-8 border-b border-navy/12 pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="label mb-4 text-gold">{t.activities.eyebrow}</p>
              <h2 id="activities-title" className="max-w-2xl text-3xl leading-[1.15] text-navy sm:text-4xl lg:text-[2.75rem]">
                {t.activities.title}
              </h2>
            </div>
            <p className="text-[0.9375rem] leading-relaxed text-charcoal/60 lg:col-span-5">
              {t.activities.intro}
            </p>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <dl className="mt-10 grid grid-cols-2 gap-y-7 sm:grid-cols-3 lg:grid-cols-6">
            {academicActivities.map((item) => (
              <div key={item.label}>
                <dt className="sr-only">{item.label}</dt>
                <dd>
                  <span className="font-serif text-[1.75rem] text-navy">{item.value}</span>
                  <span className="mt-1 block text-[0.75rem] leading-snug text-charcoal/55">{item.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <Reveal>
              <h3 className="label mb-6 flex items-baseline gap-2 text-forest">
                {t.activities.talks}
                <span className="text-charcoal/35">({oralCommunications.length})</span>
              </h3>
            </Reveal>
            <ol className="border-t border-navy/12">
              {oralCommunications.map((talk, index) => (
                <Reveal as="li" key={`${talk.year}-${index}`} delay={Math.min(index, 6) * 25}>
                  <article className="grid gap-2 border-b border-navy/10 py-5 sm:grid-cols-[3.5rem_1fr] sm:gap-5">
                    <span className="font-serif text-[0.9375rem] text-gold">{talk.year}</span>
                    <div>
                      <h4
                        className={`text-[0.9375rem] leading-snug text-navy ${
                          talk.language === 'ar' ? '[direction:rtl] text-right font-sans' : ''
                        }`}
                      >
                        {talk.title}
                      </h4>
                      <p className="mt-1 text-[0.8125rem] leading-relaxed text-charcoal/60">{talk.event}</p>
                      <p className="mt-0.5 text-[0.75rem] tracking-wide text-charcoal/40">{talk.place}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={40}>
              <h3 className="label mt-14 mb-4 flex items-baseline gap-2 text-forest">
                {t.activities.posters}
                <span className="text-charcoal/35">({posters.length})</span>
              </h3>
            </Reveal>

            <div className="flex flex-col gap-3 border-y border-navy/12 py-4 sm:flex-row sm:flex-wrap sm:items-center">
              <SearchField
                id="poster-search"
                label={t.activities.posterTools.searchLabel}
                placeholder={t.activities.posterTools.searchPlaceholder}
                value={posterQuery}
                onChange={setPosterQuery}
                clearLabel={t.activities.posterTools.clearSearch}
                className="w-full sm:w-56"
              />
              <YearSelect
                id="poster-year"
                label={t.activities.posterTools.yearLabel}
                allLabel={t.activities.posterTools.yearAll}
                value={posterYear}
                years={posterYears}
                onChange={setPosterYear}
                className="w-full sm:w-32"
              />
              <SortButton
                newestFirst={posterNewestFirst}
                onToggle={() => setPosterNewestFirst((v) => !v)}
                labelNewest={t.activities.posterTools.newestFirst}
                labelOldest={t.activities.posterTools.oldestFirst}
                ariaLabel={t.activities.posterTools.sortAria(posterNewestFirst)}
              />
              <ClearButton
                onClick={clearPosterFilters}
                label={t.activities.posterTools.clearAll}
                disabled={!posterFiltersActive}
              />
            </div>

            <p className="mt-3 mb-5 text-[0.75rem] tracking-wide text-charcoal/45" role="status" aria-live="polite">
              {t.activities.posterTools.count(visiblePosters.length, posterQuery)}
            </p>

            {visiblePosters.length === 0 ? (
              <div className="border border-dashed border-navy/20 px-6 py-12 text-center">
                <p className="font-serif text-lg text-navy">{t.activities.posterTools.empty}</p>
                <button
                  type="button"
                  onClick={clearPosterFilters}
                  className="mt-3 text-[0.8125rem] text-forest underline decoration-gold/60 underline-offset-4 hover:text-navy"
                >
                  {t.activities.posterTools.resetFilters}
                </button>
              </div>
            ) : (
            <ol className="border-t border-navy/12">
              {visiblePosters.map((poster, index) => (
                <Reveal as="li" key={`${poster.year}-${index}`} delay={Math.min(index, 6) * 20}>
                  <article className="grid gap-2 border-b border-navy/10 py-5 sm:grid-cols-[3.5rem_1fr] sm:gap-5">
                    <span className="font-serif text-[0.9375rem] text-gold">{poster.year}</span>
                    <div>
                      <h4 className="text-[0.9375rem] leading-snug text-navy">{poster.title}</h4>
                      {poster.authors && (
                        <p className="mt-1 text-[0.8125rem] leading-relaxed text-charcoal/60">
                          {poster.authors}
                        </p>
                      )}
                      <p className="mt-1 text-[0.8125rem] leading-relaxed text-charcoal/55 italic">{poster.event}</p>
                      <p className="mt-0.5 text-[0.75rem] tracking-wide text-charcoal/40">{poster.place}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </ol>
            )}
          </div>

          <div className="lg:col-span-4">
            <Reveal delay={60}>
              <h3 className="label mb-6 text-forest">{t.activities.memberships}</h3>
              <ul className="space-y-4 border-t border-navy/12 pt-5">
                {memberships.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.8125rem] leading-relaxed text-charcoal/70">
                    <span aria-hidden="true" className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={100}>
              <h3 className="label mt-10 mb-5 text-forest">{t.activities.peerReview}</h3>
              <ul className="space-y-3 border-t border-navy/12 pt-5">
                {peerReview.map((item) => (
                  <li key={item} className="text-[0.8125rem] leading-relaxed text-charcoal/70">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

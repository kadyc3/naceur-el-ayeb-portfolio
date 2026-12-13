import { useMemo, useState } from 'react'
import { useLang } from '../i18n'
import { normalize } from '../lib/search'
import { ClearButton, SearchField, SortButton, YearSelect } from './ListTools'
import { Reveal } from './ui'
export default function Activities() {
  const { cv, t } = useLang()
  const {
    academicActivities,
    eventParticipations,
    memberships,
    oralCommunications,
    organisedConferences,
    peerReview,
    posters,
    professionalTrainings,
    scientificVisits,
  } = cv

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

  const [visitQuery, setVisitQuery] = useState('')
  const [visitYear, setVisitYear] = useState<'all' | number>('all')

  const visitYears = useMemo(
    () => Array.from(new Set(scientificVisits.map((visit) => visit.year))).sort((a, b) => b - a),
    [scientificVisits],
  )

  const visibleVisits = useMemo(() => {
    const q = normalize(visitQuery.trim())
    return scientificVisits
      .filter((visit) => (visitYear === 'all' ? true : visit.year === visitYear))
      .filter((visit) => {
        if (!q) return true
        return normalize(
          [visit.title, visit.place, visit.detail, String(visit.year), visit.role].join(' '),
        ).includes(q)
      })
      .sort((a, b) => b.year - a.year)
  }, [scientificVisits, visitQuery, visitYear])

  const visitFiltersActive = visitQuery.trim() !== '' || visitYear !== 'all'

  const clearVisitFilters = () => {
    setVisitQuery('')
    setVisitYear('all')
  }

  const countVisits = (list: typeof scientificVisits) =>
    list.reduce((sum, visit) => sum + (visit.count ?? 1), 0)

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

        <div className="mt-16 border-t border-navy/12 pt-10">
          <Reveal>
            <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
              <h3 className="label flex items-baseline gap-2 text-forest lg:col-span-7">
                {t.activities.visits}
                <span className="text-charcoal/35">({countVisits(scientificVisits)})</span>
              </h3>
              <p className="text-[0.8125rem] leading-relaxed text-charcoal/55 lg:col-span-5">
                {t.activities.visitsIntro}
              </p>
            </div>
          </Reveal>

          <div className="mt-6 flex flex-col gap-3 border-y border-navy/12 py-4 sm:flex-row sm:flex-wrap sm:items-center">
            <SearchField
              id="visit-search"
              label={t.activities.visitsTools.searchLabel}
              placeholder={t.activities.visitsTools.searchPlaceholder}
              value={visitQuery}
              onChange={setVisitQuery}
              clearLabel={t.activities.visitsTools.clearSearch}
              className="w-full sm:w-64"
            />
            <YearSelect
              id="visit-year"
              label={t.activities.visitsTools.yearLabel}
              allLabel={t.activities.visitsTools.yearAll}
              value={visitYear}
              years={visitYears}
              onChange={setVisitYear}
              className="w-full sm:w-32"
            />
            <ClearButton
              onClick={clearVisitFilters}
              label={t.activities.visitsTools.clearAll}
              disabled={!visitFiltersActive}
            />
          </div>

          <p className="mt-3 mb-5 text-[0.75rem] tracking-wide text-charcoal/45" role="status" aria-live="polite">
            {t.activities.visitsTools.count(visibleVisits.length, countVisits(visibleVisits), visitQuery)}
          </p>

          {visibleVisits.length === 0 ? (
            <div className="border border-dashed border-navy/20 px-6 py-12 text-center">
              <p className="font-serif text-lg text-navy">{t.activities.visitsTools.empty}</p>
              <button
                type="button"
                onClick={clearVisitFilters}
                className="mt-3 text-[0.8125rem] text-forest underline decoration-gold/60 underline-offset-4 hover:text-navy"
              >
                {t.activities.visitsTools.resetFilters}
              </button>
            </div>
          ) : (
            <ul className="grid gap-x-12 lg:grid-cols-2">
              {visibleVisits.map((visit, index) => (
                <Reveal as="li" key={`${visit.year}-${visit.title}-${index}`} delay={Math.min(index, 8) * 20}>
                  <article className="border-b border-navy/10 py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h4 className="max-w-[26rem] text-[0.9375rem] leading-snug text-navy">{visit.title}</h4>
                      <span className="font-serif text-[0.8125rem] text-gold">{visit.year}</span>
                    </div>
                    <p className="mt-1 text-[0.6875rem] tracking-[0.08em] text-charcoal/45 uppercase">
                      {visit.role === 'organisation'
                        ? t.activities.visitOrganisation
                        : t.activities.visitParticipation}{' '}
                      · {visit.place}
                    </p>
                    <p className="mt-1 text-[0.75rem] leading-relaxed text-charcoal/55">{visit.detail}</p>
                  </article>
                </Reveal>
              ))}
            </ul>
          )}
        </div>
        <details className="group mt-16 border-t border-navy/12 pt-5">
          <summary className="flex cursor-pointer flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="label text-forest">
              {t.activities.events} <span className="text-charcoal/35">({eventParticipations.length})</span>
            </h3>
            <span className="text-[0.75rem] tracking-wide text-charcoal/45">
              <span className="group-open:hidden">{t.archive.show}</span>
              <span className="hidden group-open:inline">{t.archive.hide}</span>
            </span>
          </summary>
          <p className="mt-3 text-[0.8125rem] leading-relaxed text-charcoal/55">{t.activities.eventsIntro}</p>
          <p className="mt-1 text-[0.75rem] leading-relaxed text-charcoal/45">{t.archive.note}</p>
          <ul className="mt-4 grid gap-x-12 lg:grid-cols-2">
            {eventParticipations.map((event, index) => (
              <li key={`${event.year}-${index}`} className="border-b border-navy/10 py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="max-w-[26rem] text-[0.8125rem] leading-relaxed text-charcoal/70">
                    {event.text}
                  </p>
                  <span className="font-serif text-[0.8125rem] text-gold">{event.year}</span>
                </div>
              </li>
            ))}
          </ul>
        </details>

        <details className="group mt-12 border-t border-navy/12 pt-5">
          <summary className="flex cursor-pointer flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="label text-forest">
              {t.activities.trainings} <span className="text-charcoal/35">({professionalTrainings.length})</span>
            </h3>
            <span className="text-[0.75rem] tracking-wide text-charcoal/45">
              <span className="group-open:hidden">{t.archive.show}</span>
              <span className="hidden group-open:inline">{t.archive.hide}</span>
            </span>
          </summary>
          <p className="mt-3 text-[0.8125rem] leading-relaxed text-charcoal/55">{t.activities.trainingsIntro}</p>
          <p className="mt-1 text-[0.75rem] leading-relaxed text-charcoal/45">{t.archive.note}</p>
          <ul className="mt-4 grid gap-x-12 lg:grid-cols-2">
            {professionalTrainings.map((training, index) => (
              <li key={`${training.year}-${index}`} className="border-b border-navy/10 py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="max-w-[26rem] text-[0.8125rem] leading-relaxed text-charcoal/70">
                    {training.text}
                  </p>
                  <span className="font-serif text-[0.8125rem] text-gold">{training.year}</span>
                </div>
              </li>
            ))}
          </ul>
        </details>

        <details className="group mt-12 border-t border-navy/12 pt-5">
          <summary className="flex cursor-pointer flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="label text-forest">
              {t.activities.organised} <span className="text-charcoal/35">({organisedConferences.length})</span>
            </h3>
            <span className="text-[0.75rem] tracking-wide text-charcoal/45">
              <span className="group-open:hidden">{t.archive.show}</span>
              <span className="hidden group-open:inline">{t.archive.hide}</span>
            </span>
          </summary>
          <p className="mt-3 text-[0.8125rem] leading-relaxed text-charcoal/55">{t.activities.organisedIntro}</p>
          <p className="mt-1 text-[0.75rem] leading-relaxed text-charcoal/45">{t.archive.note}</p>
          <ul className="mt-4 grid gap-x-12 lg:grid-cols-2">
            {organisedConferences.map((item, index) => (
              <li key={`${item.year}-${index}`} className="border-b border-navy/10 py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="max-w-[26rem] text-[0.8125rem] leading-relaxed text-charcoal/70">
                    {item.text}
                  </p>
                  <span className="font-serif text-[0.8125rem] text-gold">{item.year}</span>
                </div>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  )
}

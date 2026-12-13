import { useLang } from '../i18n'
import { Reveal } from './ui'
export default function Activities() {
  const { cv, t } = useLang()
  const { academicActivities, memberships, oralCommunications, posters, peerReview } = cv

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
              <h3 className="label mt-14 mb-6 flex items-baseline gap-2 text-forest">
                {t.activities.posters}
                <span className="text-charcoal/35">({posters.length})</span>
              </h3>
            </Reveal>
            <ol className="border-t border-navy/12">
              {posters.map((poster, index) => (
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

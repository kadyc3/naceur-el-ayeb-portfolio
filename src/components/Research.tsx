import { useLang } from '../i18n'
import { Reveal } from './ui'

export default function Research() {
  const { cv, t } = useLang()
  const { researchAreas, competencies } = cv

  return (
    <section id="research" className="texture bg-ivory" aria-labelledby="research-title">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="label mb-4 text-gold">{t.research.eyebrow}</p>
              <h2 id="research-title" className="text-3xl leading-[1.15] text-navy sm:text-4xl lg:text-[2.75rem]">
                {t.research.title}
              </h2>
              <p className="mt-6 text-[1.0625rem] leading-relaxed text-charcoal/70">
                {t.research.intro}
              </p>
              <div className="mt-10 hidden border-t border-navy/12 pt-6 lg:block">
                <p className="label text-charcoal/40">{t.research.expertise}</p>
                <ul className="mt-4 space-y-2.5 text-[0.8125rem] leading-snug text-charcoal/65">
                  {competencies.slice(0, 5).map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-[0.55rem] h-px w-3 shrink-0 bg-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <ol className="border-t border-navy/12">
              {researchAreas.map((area, index) => (
                <Reveal as="li" key={area.id} delay={index * 50}>
                  <article className="group grid gap-4 border-b border-navy/12 py-8 transition-colors sm:grid-cols-[3rem_1fr] sm:gap-6 lg:py-9">
                    <span className="font-serif text-sm text-gold/80 transition-colors group-hover:text-gold">
                      {area.number}
                    </span>
                    <div>
                      <h3 className="text-xl leading-snug text-navy transition-colors group-hover:text-forest sm:text-[1.4rem]">
                        {area.title}
                      </h3>
                      <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-charcoal/70">
                        {area.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5" aria-label={`${t.research.keywordsFor} ${area.title}`}>
                        {area.keywords.map((keyword) => (
                          <li key={keyword} className="text-[0.6875rem] tracking-[0.06em] text-forest/80 uppercase">
                            {keyword}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

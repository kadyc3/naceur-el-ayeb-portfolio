import { useLang } from '../i18n'
import { Reveal } from './ui'

export default function About() {
  const { cv, t } = useLang()
  const { about, profile } = cv

  return (
    <section id="about" className="texture bg-ivory" aria-labelledby="about-title">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="label mb-4 text-gold">{t.about.eyebrow}</p>
              <h2 id="about-title" className="max-w-xl text-3xl leading-[1.15] text-navy sm:text-4xl lg:text-[2.75rem]">
                {t.about.title1}
                <em className="text-forest">{t.about.titleEm}</em>
                {t.about.title2}
              </h2>
            </Reveal>

            <div className="mt-9 space-y-6 text-[1.0625rem] leading-[1.85] text-charcoal/80">
              {about.paragraphs.map((paragraph, index) => (
                <Reveal key={index} delay={index * 60}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5 lg:pl-6">
            <Reveal delay={80}>
              <div className="border border-navy/12 bg-white/60 p-7 lg:sticky lg:top-28">
                <p className="label text-gold">{t.about.glance}</p>
                <dl className="mt-6 space-y-5">
                  {about.facts.map((fact) => (
                    <div key={fact.label} className="border-b border-navy/8 pb-4 last:border-0 last:pb-0">
                      <dt className="label text-[0.625rem] text-charcoal/45">{fact.label}</dt>
                      <dd className="mt-1.5 text-[0.9375rem] leading-snug text-navy">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
                <a
                  href={profile.orcidUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-6 inline-flex items-center gap-2 text-[0.8125rem] text-forest transition-colors hover:text-navy"
                >
                  ORCID {profile.orcid}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  )
}

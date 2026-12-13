import { useLang } from '../i18n'
import { Reveal } from './ui'
export default function Awards() {
  const { cv, t } = useLang()
  const { awards } = cv

  return (
    <section id="awards" className="bg-white" aria-labelledby="awards-title">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="label mb-4 text-gold">{t.awards.eyebrow}</p>
              <h2 id="awards-title" className="text-3xl leading-[1.15] text-navy sm:text-4xl">
                {t.awards.title}
              </h2>
              <p className="mt-5 text-[0.9375rem] leading-relaxed text-charcoal/65">
                {t.awards.intro}
              </p>
            </Reveal>
          </div>

          <ul className="lg:col-span-8">
            {awards.map((award, index) => (
              <Reveal as="li" key={award.title + award.year} delay={index * 40}>
                <div className="grid gap-2 border-t border-navy/12 py-6 sm:grid-cols-[7rem_1fr] sm:gap-8">
                  <span className="font-serif text-[0.9375rem] text-gold">{award.year}</span>
                  <div>
                    <h3 className="text-[1.05rem] leading-snug text-navy">{award.title}</h3>
                    <p className="mt-1.5 text-[0.875rem] leading-relaxed text-charcoal/65">{award.detail}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

import { Building2 } from 'lucide-react'
import { useLang } from '../i18n'
import { Reveal } from './ui'

export default function Leadership() {
  const { cv, t } = useLang()
  const { leadership, profile } = cv

  return (
    <section id="leadership" className="relative overflow-hidden bg-navy text-ivory" aria-labelledby="leadership-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(70rem 34rem at 15% 0%, rgba(67,139,108,0.38), transparent 62%), radial-gradient(50rem 30rem at 100% 100%, rgba(216,196,155,0.12), transparent 60%)',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label mb-4 text-gold-soft">{t.leadership.eyebrow}</p>
              <h2 id="leadership-title" className="text-3xl leading-[1.15] sm:text-4xl lg:text-[2.75rem]">
                {t.leadership.title}
              </h2>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-9 border border-white/15 p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="mt-1 text-gold" aria-hidden="true">
                    <Building2 size={22} strokeWidth={1.4} />
                  </span>
                  <div>
                    <p className="label text-[0.5625rem] text-ivory/50">{t.leadership.elected}</p>
                    <p className="mt-2 font-serif text-xl leading-snug">
                      {t.leadership.head}
                    </p>
                    <p className="mt-2 text-[0.8125rem] leading-relaxed text-ivory/60">
                      {profile.institution} — {profile.university}
                    </p>
                  </div>
                </div>
                <p className="mt-5 text-[0.9375rem] leading-relaxed text-ivory/70">
                  {t.leadership.paragraph}
                </p>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-8 text-[0.8125rem] leading-relaxed text-ivory/45">
                {t.leadership.note}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ol className="border-t border-white/12">
              {leadership.map((item, index) => (
                <Reveal as="li" key={item.title} delay={Math.min(index, 6) * 35}>
                  <div className="group grid gap-2 border-b border-white/12 py-5 sm:grid-cols-[7.5rem_1fr] sm:gap-6">
                    <span className="font-serif text-[0.8125rem] tracking-wide text-gold-soft/90">{item.period}</span>
                    <div>
                      <h3 className="text-[1.0625rem] leading-snug text-ivory transition-colors group-hover:text-gold-soft">
                        {item.title}
                      </h3>
                      {item.detail && (
                        <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-ivory/55">{item.detail}</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

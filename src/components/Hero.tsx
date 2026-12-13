import { ArrowRight, Download, Mail, BookOpen, ExternalLink } from 'lucide-react'
import { useLang } from '../i18n'
import { asset } from '../lib/asset'

export default function Hero() {
  const { cv, t } = useLang()
  const { profile, stats } = cv

  return (
    <section id="top" className="relative overflow-hidden bg-navy text-ivory">
      {/* restrained background: soft forest/gold light, thin vertical rule */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.9]"
        style={{
          background:
            'radial-gradient(90rem 40rem at 85% -15%, rgba(67,139,108,0.42), transparent 60%), radial-gradient(50rem 30rem at 5% 110%, rgba(216,196,155,0.16), transparent 65%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px bg-white/[0.06] lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-5 pt-32 pb-14 sm:px-8 lg:px-12 lg:pt-40">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <p className="label flex items-center gap-3 text-gold-soft">
              <span className="h-px w-10 bg-gold/70" aria-hidden="true" />
              {t.hero.eyebrow}
            </p>

            <h1 className="mt-7 font-serif text-[2.75rem] leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-[4.5rem]">
              Naceur <span className="italic text-gold-soft">El Ayeb</span>
            </h1>

            <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-ivory/80 sm:text-lg">
              <span className="font-medium text-ivory">{t.hero.role1Lead}</span> {t.hero.role1Rest}
              <br className="hidden sm:block" />
              <span className="font-medium text-ivory">{t.hero.role2Lead}</span>
              {t.hero.role2Rest}
            </p>

            <p className="mt-4 text-sm text-ivory/55">
              {profile.institution} — {profile.university}
            </p>

            <p className="mt-9 max-w-xl text-[1.0625rem] leading-[1.85] text-ivory/70">{profile.intro}</p>

            <div className="mt-11 flex flex-wrap items-center gap-3">
              <a
                href="#research"
                className="group inline-flex items-center gap-2 bg-ivory px-6 py-3.5 text-[0.8125rem] font-medium tracking-[0.04em] text-navy transition-colors hover:bg-gold-soft"
              >
                {t.hero.explore}
                <ArrowRight
                  size={16}
                  strokeWidth={1.75}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#publications"
                className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 text-[0.8125rem] font-medium tracking-[0.04em] text-ivory transition-colors hover:border-gold hover:bg-white/5"
              >
                <BookOpen size={16} strokeWidth={1.75} aria-hidden="true" />
                {t.hero.publications}
              </a>
              <a
                href={profile.cvFile}
                download
                className="inline-flex items-center gap-2 px-2 py-3.5 text-[0.8125rem] font-medium tracking-[0.04em] text-ivory/80 underline decoration-gold/60 decoration-1 underline-offset-[6px] transition-colors hover:text-ivory"
              >
                <Download size={16} strokeWidth={1.75} aria-hidden="true" />
                {t.hero.downloadCv}
              </a>
              <a
                href={profile.researchGateUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 px-2 py-3.5 text-[0.8125rem] font-medium tracking-[0.04em] text-ivory/80 underline decoration-gold/60 decoration-1 underline-offset-[6px] transition-colors hover:text-ivory"
              >
                <ExternalLink size={16} strokeWidth={1.75} aria-hidden="true" />
                {t.hero.researchGate}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-2 py-3.5 text-[0.8125rem] font-medium tracking-[0.04em] text-ivory/80 underline decoration-gold/60 decoration-1 underline-offset-[6px] transition-colors hover:text-ivory"
              >
                <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                {t.hero.contact}
              </a>
            </div>
          </div>

          {/* Professional portrait */}
          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="relative border border-white/15 p-2.5">
              <div className="relative aspect-[4/5] overflow-hidden bg-forest/25">
                <img
                  src={asset('/images/photo_naceur.jpeg')}
                  alt={t.hero.portraitAlt}
                  className="h-full w-full object-cover object-[center_18%]"
                />
              </div>

              <div className="flex items-center justify-between px-1 pt-4 pb-1">
                <span className="label text-ivory/50">ISSAT-Mahdia</span>
                <span className="label text-gold-soft">{t.hero.est}</span>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="absolute -top-3 -left-3 h-16 w-16 border-t border-l border-gold/50"
            />
            <div
              aria-hidden="true"
              className="absolute -right-3 -bottom-3 h-16 w-16 border-r border-b border-gold/50"
            />
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-y-8 border-t border-white/12 pt-9 sm:mt-20 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="lg:border-l lg:border-white/10 lg:pl-7 lg:first:border-l-0 lg:first:pl-0">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="font-serif text-3xl text-ivory sm:text-[2.1rem]">{stat.value}</span>
                <span className="mt-2 block text-[0.8125rem] leading-snug text-ivory/65">{stat.label}</span>
                <span className="mt-1 block text-[0.6875rem] tracking-wide text-ivory/35">{stat.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

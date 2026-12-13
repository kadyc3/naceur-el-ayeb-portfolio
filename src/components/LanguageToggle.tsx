import { useLang } from '../i18n'

/** Compact EN / FR switch. The active language is marked with aria-pressed. */
export default function LanguageToggle({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const { lang, setLang, t } = useLang()
  const isLightTone = tone === 'light'

  const base = 'px-2.5 py-1 text-[0.6875rem] font-semibold tracking-[0.12em] uppercase transition-colors'
  const activeClass = isLightTone ? 'bg-ivory text-navy' : 'bg-navy text-ivory'
  const idleClass = isLightTone ? 'text-ivory/60 hover:text-ivory' : 'text-charcoal/50 hover:text-navy'
  const borderClass = isLightTone ? 'border-white/25' : 'border-navy/20'

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={`inline-flex items-center border ${borderClass}`}
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        aria-label={t.nav.en}
        lang="en"
        className={`${base} ${lang === 'en' ? activeClass : idleClass}`}
      >
        EN
      </button>
      <span aria-hidden="true" className={`h-4 w-px ${isLightTone ? 'bg-white/20' : 'bg-navy/15'}`} />
      <button
        type="button"
        onClick={() => setLang('fr')}
        aria-pressed={lang === 'fr'}
        aria-label={t.nav.fr}
        lang="fr"
        className={`${base} ${lang === 'fr' ? activeClass : idleClass}`}
      >
        FR
      </button>
    </div>
  )
}

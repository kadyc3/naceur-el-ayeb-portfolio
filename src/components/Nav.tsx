import { useEffect, useState } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { useLang } from '../i18n'
import LanguageToggle from './LanguageToggle'

export default function Nav() {
  const { cv, t } = useLang()
  const { navLinks, profile } = cv
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  // Scroll spy: mark the section that the reader is in.
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((el): el is HTMLElement => Boolean(el))

    const update = () => {
      const line = window.innerHeight * 0.35
      let current = ''
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = `#${section.id}`
      }
      setActive(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [navLinks])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? 'border-b border-navy/10 bg-ivory/95 text-navy shadow-[0_1px_0_rgba(12,42,34,0.06)] backdrop-blur-md'
          : 'border-b border-white/10 bg-transparent text-ivory'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#top" className="group flex shrink-0 items-baseline gap-3" aria-label={t.nav.backToTop}>
          <span className="font-serif text-[1.35rem] tracking-tight whitespace-nowrap">N. El Ayeb</span>
          <span
            className={`hidden h-3 w-px 2xl:block ${solid ? 'bg-navy/20' : 'bg-white/25'}`}
            aria-hidden="true"
          />
          <span
            className={`label hidden pt-px whitespace-nowrap 2xl:inline-block ${solid ? 'text-charcoal/55' : 'text-ivory/60'}`}
          >
            {profile.title}
          </span>
        </a>

        <nav aria-label={t.nav.main} className="ml-8 hidden shrink-0 items-center gap-5 xl:flex xl:gap-6 2xl:gap-7">
          {navLinks.map((link) => {
            const isActive = active === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`group relative whitespace-nowrap pb-1 text-[0.8125rem] tracking-wide transition-colors ${
                  isActive
                    ? solid
                      ? 'text-navy'
                      : 'text-ivory'
                    : solid
                      ? 'text-charcoal/70 hover:text-navy'
                      : 'text-ivory/70 hover:text-ivory'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-500 ${
                    isActive ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-50'
                  }`}
                />
              </a>
            )
          })}
          <LanguageToggle tone={solid ? 'dark' : 'light'} />
          <a
            href={profile.cvFile}
            download
            className={`inline-flex items-center gap-2 border px-4 py-2 text-[0.75rem] font-medium tracking-[0.08em] uppercase transition-colors ${
              solid
                ? 'border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-ivory'
                : 'border-white/30 text-ivory hover:border-gold hover:bg-white/5'
            }`}
          >
            <Download size={14} strokeWidth={1.75} aria-hidden="true" />
            CV
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={`inline-flex items-center gap-2 xl:hidden ${solid ? 'text-navy' : 'text-ivory'}`}
        >
          <span className="label">{open ? t.nav.close : t.nav.menu}</span>
          {open ? <X size={20} strokeWidth={1.5} aria-hidden="true" /> : <Menu size={20} strokeWidth={1.5} aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-navy/10 bg-ivory transition-[max-height] duration-500 xl:hidden ${
          open ? 'max-h-[80vh]' : 'max-h-0'
        }`}
      >
        <nav aria-label={t.nav.mobile} className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
          <ul className="divide-y divide-navy/10">
            {navLinks.map((link) => {
              const isActive = active === link.href
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`flex items-center justify-between py-3.5 font-serif text-xl transition-colors ${
                      isActive ? 'text-forest' : 'text-navy'
                    }`}
                  >
                    {link.label}
                    <span className={`label ${isActive ? 'text-gold' : 'text-charcoal/25'}`}>
                      {isActive ? '—' : '→'}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-navy/10 pt-5">
            <span className="label text-charcoal/50">{t.nav.language}</span>
            <LanguageToggle />
          </div>
          <a
            href={profile.cvFile}
            download
            onClick={() => setOpen(false)}
            className="mt-5 flex items-center justify-center gap-2 bg-navy px-5 py-3.5 text-sm font-medium tracking-wide text-ivory"
          >
            <Download size={16} strokeWidth={1.75} aria-hidden="true" />
            {t.nav.downloadCv}
          </a>
        </nav>
      </div>
    </header>
  )
}

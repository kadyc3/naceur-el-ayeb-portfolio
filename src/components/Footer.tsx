import { useLang } from '../i18n'

export default function Footer() {
  const { cv, t } = useLang()
  const { navLinks, profile } = cv
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-[#081f19] text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-serif text-2xl">Naceur El Ayeb</p>
            <p className="mt-2 text-[0.875rem] leading-relaxed text-ivory/60">
              {t.footer.role}
              <br />
              {t.footer.role2}
            </p>
            <p className="mt-4 text-[0.8125rem] leading-relaxed text-ivory/45">
              {profile.institution}
              <br />
              {profile.university}
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="label text-ivory/35">{t.footer.navigate}</p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="link-underline text-[0.8125rem] text-ivory/65 hover:text-ivory">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label text-ivory/35">{t.footer.profiles}</p>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href={profile.orcidUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="link-underline text-[0.8125rem] text-ivory/65 hover:text-ivory"
                >
                  {t.footer.orcid}
                </a>
              </li>
              <li>
                <a
                  href={profile.researchGateUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="link-underline text-[0.8125rem] text-ivory/65 hover:text-ivory"
                >
                  {t.footer.researchGate}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="link-underline text-[0.8125rem] text-ivory/65 hover:text-ivory"
                >
                  {t.footer.email}
                </a>
              </li>
              <li>
                <a href={profile.cvFile} download className="link-underline text-[0.8125rem] text-ivory/65 hover:text-ivory">
                  {t.footer.downloadCv}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.75rem] text-ivory/40">
            {t.footer.rights(year)}
          </p>
          <p className="text-[0.75rem] text-ivory/30">
            {t.footer.tagline}
          </p>
        </div>
      </div>
    </footer>
  )
}

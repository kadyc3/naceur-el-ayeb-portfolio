import { Mail, MapPin, Phone, Download, ExternalLink } from 'lucide-react'
import { useLang } from '../i18n'
import { Reveal } from './ui'
export default function Contact() {
  const { cv, t } = useLang()
  const { profile } = cv

  return (
    <section id="contact" className="relative overflow-hidden bg-navy text-ivory" aria-labelledby="contact-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60rem 30rem at 90% 0%, rgba(67,139,108,0.34), transparent 60%), radial-gradient(40rem 24rem at 0% 100%, rgba(216,196,155,0.12), transparent 65%)',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="label mb-4 text-gold-soft">{t.contact.eyebrow}</p>
              <h2 id="contact-title" className="text-3xl leading-[1.12] sm:text-4xl lg:text-[3rem]">
                {t.contact.title}
              </h2>
              <p className="mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-ivory/70">
                {t.contact.intro}
              </p>

              <a
                href={`mailto:${profile.email}?subject=Academic%20enquiry`}
                className="group mt-9 inline-flex items-center gap-3 bg-ivory px-6 py-4 text-[0.875rem] font-medium text-navy transition-colors hover:bg-gold-soft"
              >
                <Mail size={17} strokeWidth={1.6} aria-hidden="true" />
                {t.contact.write}
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={80}>
              <dl className="divide-y divide-white/12 border-y border-white/12">
                <div className="flex gap-5 py-5">
                  <dt className="mt-1 text-gold" aria-hidden="true">
                    <Mail size={18} strokeWidth={1.5} />
                  </dt>
                  <div>
                    <dt className="label text-[0.5625rem] text-ivory/45">{t.contact.emailLabel}</dt>
                    <dd className="mt-1.5">
                      <a
                        href={`mailto:${profile.email}`}
                        className="link-underline text-[0.9375rem] text-ivory/90"
                      >
                        {profile.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex gap-5 py-5">
                  <dt className="mt-1 text-gold" aria-hidden="true">
                    <MapPin size={18} strokeWidth={1.5} />
                  </dt>
                  <div>
                    <dt className="label text-[0.5625rem] text-ivory/45">{t.contact.addressLabel}</dt>
                    <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-ivory/85">
                      {profile.department}
                      <br />
                      {profile.institution}
                      <br />
                      {profile.address}
                    </dd>
                  </div>
                </div>

                <div className="flex gap-5 py-5">
                  <dt className="mt-1 text-gold" aria-hidden="true">
                    <Phone size={18} strokeWidth={1.5} />
                  </dt>
                  <div>
                    <dt className="label text-[0.5625rem] text-ivory/45">{t.contact.phoneLabel}</dt>
                    <dd className="mt-1.5 text-[0.9375rem] text-ivory/85">
                      <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="link-underline">
                        {profile.phone}
                      </a>
                      <span className="ml-3 text-[0.8125rem] text-ivory/45">{t.contact.fax} {profile.fax}</span>
                    </dd>
                  </div>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
                <a
                  href={profile.orcidUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 text-[0.8125rem] text-ivory/75 transition-colors hover:text-gold-soft"
                >
                  ORCID <span className="text-ivory/40">{profile.orcid}</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
                <a
                  href={profile.cvFile}
                  download
                  className="inline-flex items-center gap-2 text-[0.8125rem] text-ivory/75 transition-colors hover:text-gold-soft"
                >
                  <Download size={13} strokeWidth={1.75} aria-hidden="true" />
                  {t.contact.cvPdf}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

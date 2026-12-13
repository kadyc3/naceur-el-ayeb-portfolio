import { useLang } from '../i18n'
import { Reveal } from './ui'

export default function Projects() {
  const { cv, t } = useLang()
  const { projects } = cv

  return (
    <section id="projects" className="texture bg-ivory" aria-labelledby="projects-title">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <Reveal>
          <div className="grid gap-8 border-b border-navy/12 pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="label mb-4 text-gold">{t.projects.eyebrow}</p>
              <h2 id="projects-title" className="max-w-2xl text-3xl leading-[1.15] text-navy sm:text-4xl lg:text-[2.75rem]">
                {t.projects.title}
              </h2>
            </div>
            <p className="text-[0.9375rem] leading-relaxed text-charcoal/60 lg:col-span-4">
              {t.projects.intro}
            </p>
          </div>
        </Reveal>

        <div className="mt-4 grid lg:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal
              key={project.title + project.period}
              delay={Math.min(index, 5) * 40}
              className={`border-b border-navy/10 py-9 ${
                index % 2 === 0 ? 'lg:pr-10' : 'lg:border-l lg:border-navy/10 lg:pl-10'
              }`}
            >
              <article>
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-serif text-sm tracking-wide text-gold">{project.period}</p>
                  <p className="label text-right text-[0.5625rem] text-forest/80">{project.role}</p>
                </div>
                <h3 className="mt-3 text-xl leading-snug text-navy">{project.title}</h3>
                <p className="mt-3 text-[0.875rem] leading-relaxed text-charcoal/70">{project.objective}</p>
                {project.outcome && (
                  <p className="mt-3 border-l-2 border-gold/50 pl-3 text-[0.8125rem] leading-relaxed text-charcoal/60">
                    <span className="font-medium text-navy/70">{t.projects.outcome}</span>
                    {project.outcome}
                  </p>
                )}
                <p className="mt-4 text-[0.75rem] leading-relaxed tracking-wide text-charcoal/45">
                  {project.partners}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

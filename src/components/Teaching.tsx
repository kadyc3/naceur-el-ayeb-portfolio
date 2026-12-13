import { useLang } from '../i18n'
import { Reveal } from './ui'
export default function Teaching() {
  const { cv, t } = useLang()
  const {
    courseHandouts,
    doctoralSupervision,
    entrepreneurship,
    examJuries,
    finalYearProjects,
    masterSupervision,
    supervision,
    taughtSubjects,
    teachingStats,
  } = cv

  return (
    <section id="teaching" className="bg-white" aria-labelledby="teaching-title">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="label mb-4 text-gold">{t.teaching.eyebrow}</p>
              <h2 id="teaching-title" className="text-3xl leading-[1.15] text-navy sm:text-4xl lg:text-[2.75rem]">
                {t.teaching.title}
              </h2>
            </div>
            <p className="text-[1.0625rem] leading-relaxed text-charcoal/70 lg:col-span-5">
              {t.teaching.intro}
            </p>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <dl className="mt-12 grid grid-cols-2 gap-y-8 border-y border-navy/12 py-8 lg:grid-cols-4">
            {teachingStats.map((stat) => (
              <div key={stat.label} className="lg:border-l lg:border-navy/10 lg:pl-7 lg:first:border-l-0 lg:first:pl-0">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="font-serif text-3xl text-navy">{stat.value}</span>
                  <span className="mt-1 block text-[0.8125rem] text-charcoal/60">{stat.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <h3 className="label mb-7 text-forest">{t.teaching.courses}</h3>
            </Reveal>
            <div className="space-y-8">
              {taughtSubjects.map((group, index) => (
                <Reveal key={group.institution} delay={index * 40}>
                  <div className="border-t border-navy/12 pt-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h4 dir="auto" className="text-[1.05rem] leading-snug text-navy">
                        {group.institution}
                      </h4>
                      <span className="font-serif text-[0.8125rem] text-gold">{group.period}</span>
                    </div>
                    <ul className="mt-3 space-y-1.5">
                      {group.courses.map((course) => (
                        <li key={course} className="flex gap-3 text-[0.875rem] leading-relaxed text-charcoal/70">
                          <span aria-hidden="true" className="mt-[0.6rem] h-px w-2.5 shrink-0 bg-gold/70" />
                          {course}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={60}>
              <h3 className="label mb-7 text-forest">{t.teaching.supervision}</h3>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border border-navy/12 bg-ivory/60 p-6">
                {supervision.map((item) => (
                  <div key={item.label}>
                    <dt className="sr-only">{item.label}</dt>
                    <dd>
                      <span className="font-serif text-[1.75rem] text-navy">{item.value}</span>
                      <span className="mt-0.5 block text-[0.75rem] leading-snug text-charcoal/60">{item.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={100}>
              <h3 className="label mt-10 mb-5 text-forest">{t.teaching.doctoral}</h3>
              <ul className="space-y-6">
                {doctoralSupervision.map((thesis) => (
                  <li key={thesis.name} className="border-l-2 border-forest/30 pl-4">
                    <p className="text-[0.9375rem] font-medium text-navy">
                      {thesis.name} <span className="font-normal text-charcoal/45">· {thesis.year}</span>
                    </p>
                    <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-charcoal/70 italic">{thesis.title}</p>
                    <p className="mt-1.5 text-[0.75rem] leading-relaxed text-charcoal/50">{thesis.detail}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <div className="mt-16">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-navy/12 pb-4">
              <h3 className="label text-forest">{t.teaching.masters}</h3>
              <span className="text-[0.75rem] tracking-wide text-charcoal/45">
                {t.teaching.mastersCount(masterSupervision.length)}
              </span>
            </div>
          </Reveal>
          <ul className="grid gap-x-12 lg:grid-cols-2">
            {masterSupervision.map((item, index) => (
              <Reveal as="li" key={`${item.name}-${item.year}-${index}`} delay={Math.min(index, 8) * 20}>
                <article className="border-b border-navy/10 py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-[0.9375rem] leading-snug text-navy">{item.name}</h4>
                    <span className="font-serif text-[0.8125rem] text-gold">{item.year}</span>
                  </div>
                  <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-charcoal/70 italic">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[0.75rem] leading-relaxed text-charcoal/50">{item.detail}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="mt-16">
          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-navy/12 pb-4">
              <h3 className="label text-forest">{t.teaching.see}</h3>
              <span className="text-[0.75rem] tracking-wide text-charcoal/45">
                {t.teaching.seeCount(entrepreneurship.length)}
              </span>
            </div>
          </Reveal>
          <ul className="grid gap-x-12 lg:grid-cols-2">
            {entrepreneurship.map((item, index) => (
              <Reveal as="li" key={`${item.title}-${item.year}-${index}`} delay={Math.min(index, 6) * 25}>
                <article className="border-b border-navy/10 py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-[0.9375rem] leading-snug text-navy">{item.title}</h4>
                    <span className="font-serif text-[0.8125rem] text-gold">{item.year}</span>
                  </div>
                  <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-charcoal/70">{item.students}</p>
                  <p className="mt-1 text-[0.75rem] leading-relaxed text-charcoal/50">{item.detail}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
        <details className="group mt-16 border-t border-navy/12 pt-5">
          <summary className="flex cursor-pointer flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="label text-forest">
              {t.teaching.projects} <span className="text-charcoal/35">({finalYearProjects.length})</span>
            </h3>
            <span className="text-[0.75rem] tracking-wide text-charcoal/45">
              <span className="group-open:hidden">{t.archive.show}</span>
              <span className="hidden group-open:inline">{t.archive.hide}</span>
            </span>
          </summary>
          <p className="mt-3 text-[0.75rem] leading-relaxed text-charcoal/45">{t.archive.note}</p>
          <ul className="mt-4 grid gap-x-12 lg:grid-cols-2">
            {finalYearProjects.map((project, index) => (
              <li key={`${project.year}-${index}`} className="border-b border-navy/10 py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="max-w-[26rem] text-[0.875rem] leading-snug text-navy">{project.text}</p>
                  <span className="font-serif text-[0.8125rem] text-gold">{project.year}</span>
                </div>
              </li>
            ))}
          </ul>
        </details>

        <details className="group mt-12 border-t border-navy/12 pt-5">
          <summary className="flex cursor-pointer flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="label text-forest">
              {t.teaching.juries} <span className="text-charcoal/35">({examJuries.length})</span>
            </h3>
            <span className="text-[0.75rem] tracking-wide text-charcoal/45">
              <span className="group-open:hidden">{t.archive.show}</span>
              <span className="hidden group-open:inline">{t.archive.hide}</span>
            </span>
          </summary>
          <p className="mt-3 text-[0.75rem] leading-relaxed text-charcoal/45">{t.archive.note}</p>
          <ul className="mt-4 grid gap-x-12 lg:grid-cols-2">
            {examJuries.map((jury, index) => (
              <li key={`${jury.date}-${index}`} className="border-b border-navy/10 py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h4 className="text-[0.9375rem] leading-snug text-navy">{jury.student}</h4>
                  <span className="font-serif text-[0.8125rem] text-gold">{jury.date}</span>
                </div>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-charcoal/70 italic">{jury.topic}</p>
                <p className="mt-1 text-[0.6875rem] tracking-[0.08em] text-charcoal/45 uppercase">
                  {jury.programme}
                </p>
                <p className="mt-1 text-[0.75rem] leading-relaxed text-charcoal/55">{jury.jury}</p>
              </li>
            ))}
          </ul>
        </details>

        <details className="group mt-12 border-t border-navy/12 pt-5">
          <summary className="flex cursor-pointer flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="label text-forest">
              {t.teaching.handouts} <span className="text-charcoal/35">({courseHandouts.length})</span>
            </h3>
            <span className="text-[0.75rem] tracking-wide text-charcoal/45">
              <span className="group-open:hidden">{t.archive.show}</span>
              <span className="hidden group-open:inline">{t.archive.hide}</span>
            </span>
          </summary>
          <p className="mt-3 text-[0.75rem] leading-relaxed text-charcoal/45">{t.archive.note}</p>
          <ul className="mt-4 grid gap-x-12 lg:grid-cols-2">
            {courseHandouts.map((item, index) => (
              <li key={`${item.year}-${index}`} className="border-b border-navy/10 py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="max-w-[26rem] text-[0.8125rem] leading-relaxed text-charcoal/70">
                    {item.text}
                  </p>
                  <span className="font-serif text-[0.8125rem] text-gold">{item.year}</span>
                </div>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  )
}

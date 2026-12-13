import { useCallback, useEffect, useState } from 'react'
import { useLang } from '../i18n'
import { Reveal, SectionHeading } from './ui'

export default function Gallery() {
  const { cv, t } = useLang()
  const { gallery } = cv
  const [open, setOpen] = useState<number | null>(null)

  const close = useCallback(() => setOpen(null), [])
  const step = useCallback(
    (direction: number) => {
      setOpen((current) =>
        current === null ? null : (current + direction + gallery.length) % gallery.length,
      )
    },
    [gallery.length],
  )

  useEffect(() => {
    if (open === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [open, close, step])

  const current = open === null ? null : gallery[open]

  return (
    <section id="gallery" className="texture-dark bg-navy" aria-labelledby="gallery-title">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow={t.gallery.eyebrow}
            title={t.gallery.title}
            intro={t.gallery.intro}
            tone="light"
          />
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {gallery.map((src, index) => (
            <Reveal as="li" key={src} delay={Math.min(index, 7) * 40}>
              <button
                type="button"
                onClick={() => setOpen(index)}
                aria-label={t.gallery.enlarge}
                className="group block w-full overflow-hidden bg-navy-soft"
              >
                <img
                  src={src}
                  alt={t.gallery.photoAlt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                />
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.gallery.photo}
          onClick={close}
          className="fixed inset-0 z-[80] flex flex-col bg-navy/95 backdrop-blur-sm"
        >
          <div className="flex items-start justify-between gap-4 px-4 py-4 sm:px-6">
            <span />
            <button
              type="button"
              onClick={close}
              autoFocus
              aria-label={t.gallery.close}
              className="shrink-0 border border-ivory/25 px-3 py-1.5 text-[0.75rem] tracking-wide text-ivory/80 transition hover:border-ivory/60 hover:text-ivory"
            >
              {t.gallery.close}
            </button>
          </div>

          <div
            className="flex flex-1 items-center justify-center gap-1 px-2 pb-6 sm:gap-4 sm:px-6"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={t.gallery.previous}
              className="shrink-0 px-2 py-4 text-2xl text-ivory/70 transition hover:text-ivory sm:text-3xl"
            >
              ‹
            </button>
            <img
              src={current}
              alt={t.gallery.photoAlt}
              className="max-h-[76vh] w-auto max-w-full object-contain shadow-2xl"
            />
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={t.gallery.next}
              className="shrink-0 px-2 py-4 text-2xl text-ivory/70 transition hover:text-ivory sm:text-3xl"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

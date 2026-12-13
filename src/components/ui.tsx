import { useEffect, useRef, useState, type ReactNode } from 'react'

/* Reveal-on-scroll wrapper. Uses IntersectionObserver, no animation library needed. */
export function Reveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li' | 'section' | 'article'
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref as never}
      className={`reveal ${visible ? 'reveal-in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  aligned = 'left',
  tone = 'dark',
}: {
  eyebrow: string
  title: string
  intro?: string
  aligned?: 'left' | 'center'
  tone?: 'dark' | 'light'
}) {
  const isLight = tone === 'light'
  return (
    <header className={aligned === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}>
      <p className={`label mb-4 ${isLight ? 'text-gold-soft' : 'text-gold'}`}>{eyebrow}</p>
      <h2
        className={`text-3xl leading-[1.15] sm:text-4xl lg:text-[2.75rem] ${
          isLight ? 'text-ivory' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-5 text-[1.0625rem] leading-relaxed ${
            isLight ? 'text-ivory/75' : 'text-charcoal/75'
          }`}
        >
          {intro}
        </p>
      )}
    </header>
  )
}

export function Section({
  id,
  children,
  className = '',
  labelledBy,
}: {
  id: string
  children: ReactNode
  className?: string
  labelledBy?: string
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`scroll-mt-24 ${className}`}>
      {children}
    </section>
  )
}

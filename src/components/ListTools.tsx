import { ArrowUpDown, ChevronDown, Search, X } from 'lucide-react'

/* Shared controls for the lists that have many entries. Design matches the existing toolbar. */

const fieldClass =
  'border border-navy/15 bg-ivory/60 text-[0.8125rem] text-charcoal placeholder:text-charcoal/40 focus:border-navy/40 focus:bg-white focus:outline-none'

const buttonClass =
  'inline-flex items-center gap-2 border border-navy/15 px-3.5 py-2.5 text-[0.75rem] font-medium tracking-[0.04em] text-navy transition-colors hover:border-navy/40 hover:bg-navy/5 disabled:cursor-not-allowed disabled:border-navy/10 disabled:text-charcoal/30 disabled:hover:border-navy/10 disabled:hover:bg-transparent'

export function SearchField({
  id,
  label,
  placeholder,
  value,
  onChange,
  clearLabel,
  className = '',
}: {
  id: string
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  clearLabel: string
  className?: string
}) {
  return (
    <div className={`relative ${className}`}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search
        size={15}
        strokeWidth={1.75}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-charcoal/40"
      />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full min-w-0 py-2.5 pr-9 pl-9 ${fieldClass}`}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute top-1/2 right-2.5 -translate-y-1/2 text-charcoal/40 hover:text-navy"
          aria-label={clearLabel}
        >
          <X size={15} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

export function YearSelect({
  id,
  label,
  allLabel,
  value,
  years,
  onChange,
  className = '',
}: {
  id: string
  label: string
  allLabel: string
  value: 'all' | number
  years: number[]
  onChange: (value: 'all' | number) => void
  className?: string
}) {
  return (
    <div className={`relative ${className}`}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={String(value)}
        onChange={(e) => onChange(e.target.value === 'all' ? 'all' : Number(e.target.value))}
        className={`w-full appearance-none py-2.5 pr-8 pl-3.5 ${fieldClass}`}
      >
        <option value="all">{allLabel}</option>
        {years.map((year) => (
          <option key={year} value={year}>
            {year}
          </option>
        ))}
      </select>
      <ChevronDown
        size={14}
        strokeWidth={1.75}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-charcoal/40"
      />
    </div>
  )
}

export function SortButton({
  newestFirst,
  onToggle,
  labelNewest,
  labelOldest,
  ariaLabel,
}: {
  newestFirst: boolean
  onToggle: () => void
  labelNewest: string
  labelOldest: string
  ariaLabel: string
}) {
  return (
    <button type="button" onClick={onToggle} aria-label={ariaLabel} className={buttonClass}>
      <ArrowUpDown size={14} strokeWidth={1.75} aria-hidden="true" />
      {newestFirst ? labelNewest : labelOldest}
    </button>
  )
}

export function ClearButton({
  onClick,
  label,
  disabled,
}: {
  onClick: () => void
  label: string
  disabled: boolean
}) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} className={buttonClass}>
      <X size={14} strokeWidth={1.75} aria-hidden="true" />
      {label}
    </button>
  )
}

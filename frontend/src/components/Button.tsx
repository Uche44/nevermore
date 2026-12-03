import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { BloodDrips } from './BloodDrips'

type Variant = 'seal' | 'plaque'

const BASE =
  'press inline-flex items-center justify-center gap-2 border-2 font-mono text-sm font-bold uppercase tracking-wider cursor-pointer select-none disabled:cursor-not-allowed disabled:opacity-50'
const VARIANTS: Record<Variant, string> = {
  seal:
    'drip-hover rounded-[1.1rem_0.8rem_1.2rem_0.7rem] border-rust bg-blood-dry px-6 py-3 text-bone shadow-cel-red hover:bg-blood-wet',
  plaque:
    'rounded-lg border-ash bg-crypt px-4 py-2 text-bone shadow-cel hover:border-smoke hover:bg-ash',
}

export function cls(variant: Variant, extra = '') {
  return `${BASE} ${VARIANTS[variant]} ${extra}`
}

export function Button({
  variant = 'seal',
  className = '',
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; children: ReactNode }) {
  return (
    <button type="button" className={cls(variant, className)} {...rest}>
      {children}
      {variant === 'seal' && <BloodDrips />}
    </button>
  )
}

export function ButtonLink({
  variant = 'seal',
  className = '',
  children,
  ...rest
}: LinkProps & { variant?: Variant; children: ReactNode }) {
  return (
    <Link className={cls(variant, className)} {...rest}>
      {children}
      {variant === 'seal' && <BloodDrips />}
    </Link>
  )
}

import type { CSSProperties } from 'react'

// Atraso da abertura (.entra*, globals.css), em ms.
export const atraso = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

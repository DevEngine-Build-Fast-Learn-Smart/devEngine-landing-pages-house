import type { TxType } from '../../data/transactions.ts'
import { money, signedMoney } from '../../lib/finance.ts'
import { useStore } from '../../state/store.tsx'

interface MoneyProps {
  value: number
  type?: TxType
  /** Ignore the global balance-visibility setting (e.g. budgets, fees). */
  alwaysVisible?: boolean
  className?: string
}

/**
 * A financial amount. Honours the demo "hide balances" setting, uses tabular figures,
 * and states direction with a sign — colour only reinforces it.
 */
export function Money({ value, type, alwaysVisible = false, className = '' }: MoneyProps) {
  const { state } = useStore()
  const hidden = state.balanceHidden && !alwaysVisible
  const text = type ? signedMoney(value, type) : money(value)
  if (hidden) {
    return (
      <span className={`num ${className}`}>
        <span aria-hidden="true">$ ••••••</span>
        <span className="sr-only">Amount hidden</span>
      </span>
    )
  }
  return <span className={`num ${className}`}>{text}</span>
}

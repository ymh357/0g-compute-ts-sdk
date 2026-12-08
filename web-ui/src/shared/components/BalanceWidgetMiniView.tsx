'use client'
import { Wallet, Plus } from 'lucide-react'

export interface BalanceWidgetMiniViewProps {
  variantStyles: { default: string; warning: string; danger: string; }
  variant: "danger" | "default" | "warning"
  onAddFunds: (() => void) | undefined
  buttonStyles: { default: string; warning: string; danger: string; }
  content: string
}

export function BalanceWidgetMiniView({ variantStyles, variant, onAddFunds, buttonStyles, content }: BalanceWidgetMiniViewProps) {
  return (<div className="flex items-center gap-1.5">
      <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md text-xs border ${variantStyles[variant]}`}>
        <Wallet className="w-3.5 h-3.5" />
        <span className="font-medium">
          {content} 0G
        </span>
      </div>
      {onAddFunds && (
        <button
          onClick={onAddFunds}
          className={`p-1.5 rounded-md text-white transition-colors ${buttonStyles[variant]}`}
          title="Add Funds"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      )}
    </div>)
}

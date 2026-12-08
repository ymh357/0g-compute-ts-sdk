"use client";
import { StateDisplay } from '@/components/ui/state-display'

export interface LedgerContentView2Props {
}

export function LedgerContentView2({}: LedgerContentView2Props) {
  return (<div className="w-full">
        <StateDisplay type="wallet-disconnected" />
      </div>)
}

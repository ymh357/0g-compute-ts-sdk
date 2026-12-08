"use client";
import { RainbowProvider } from "./src/shared/providers/RainbowProvider"
import { BrokerProvider } from "./src/shared/providers/BrokerProvider"
import { DepositGuardProvider } from "./src/shared/providers/DepositGuardProvider"

export interface ProvidersViewProps {
  viewChildren: import('react').ReactNode
}

export function ProvidersView({ viewChildren: children }: ProvidersViewProps) {
  return (<RainbowProvider>
      <BrokerProvider>
        <DepositGuardProvider>{children}</DepositGuardProvider>
      </BrokerProvider>
    </RainbowProvider>)
}

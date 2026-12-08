"use client";

import "./src/shared/providers/RainbowProvider"
import "./src/shared/providers/BrokerProvider"
import "./src/shared/providers/DepositGuardProvider"
import { ProvidersView } from './ProvidersView'

export function Providers({ children }: { children: React.ReactNode }) {
  return <ProvidersView viewChildren={children} />
}

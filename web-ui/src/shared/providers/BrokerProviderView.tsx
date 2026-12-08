"use client";

export interface BrokerProviderViewProps {
  BrokerContext: import('react').Context<import('../index').BrokerContextValue>
  value: import('../index').BrokerContextValue
  viewChildren: import('react').ReactNode
}

export function BrokerProviderView({ BrokerContext, value, viewChildren: children }: BrokerProviderViewProps) {
  return (<BrokerContext.Provider value={value}>
            {children}
        </BrokerContext.Provider>)
}

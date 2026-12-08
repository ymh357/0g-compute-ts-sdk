"use client";
import { BalanceWidget } from '@/shared/components/BalanceWidget'
import { ConnectButton } from '@rainbow-me/rainbowkit'

export interface NavbarViewProps {
  NavbarLogo: import('react').MemoExoticComponent<() => import('react').JSX.Element>
  GitHubLink: import('react').MemoExoticComponent<() => import('react').JSX.Element>
  WebsiteLink: import('react').MemoExoticComponent<() => import('react').JSX.Element>
  isConnected: boolean
  ledgerInfo: import('../../providers/BrokerProvider').LedgerInfo | null
  isInitializing: boolean
  CONNECT_BUTTON_CONFIG: { readonly chainStatus: "icon"; readonly accountStatus: { readonly smallScreen: "avatar"; readonly largeScreen: "full"; }; readonly showBalance: { readonly smallScreen: false; readonly largeScreen: false; }; }
}

export function NavbarView({ NavbarLogo, GitHubLink, WebsiteLink, isConnected, ledgerInfo, isInitializing, CONNECT_BUTTON_CONFIG }: NavbarViewProps) {
  return (<header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-border bg-card/80 backdrop-blur-sm px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <NavbarLogo />

      <div className="flex flex-1 items-center justify-end space-x-1 sm:space-x-2">
        <div className="hidden sm:flex items-center space-x-1">
          <GitHubLink />
          <WebsiteLink />
        </div>

        {isConnected && (
          <BalanceWidget
            totalBalance={ledgerInfo?.totalBalance ?? "0"}
            availableBalance={ledgerInfo?.availableBalance}
            lockedBalance={ledgerInfo?.locked}
            isLoading={isInitializing}
            compact={true}
          />
        )}

        <ConnectButton {...CONNECT_BUTTON_CONFIG} />
      </div>
    </header>)
}

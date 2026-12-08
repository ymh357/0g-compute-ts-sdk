"use client";

import React from "react";
import '@rainbow-me/rainbowkit'
import { useAccount } from 'wagmi';
import "lucide-react"
import '@/shared/components/BalanceWidget'
import { useBroker } from '@/shared/providers/BrokerProvider';
import { GitHubLinkView } from './GitHubLinkView'
import { WebsiteLinkView } from './WebsiteLinkView'
import { NavbarLogoView } from './NavbarLogoView'
import { NavbarView } from './NavbarView'

const CONNECT_BUTTON_CONFIG = {
  chainStatus: "icon" as const,
  accountStatus: {
    smallScreen: 'avatar' as const,
    largeScreen: 'full' as const,
  },
  showBalance: {
    smallScreen: false,
    largeScreen: false,  // Hide wallet balance, show ledger balance instead
  }
} as const;

const GitHubLink = React.memo(() => {
  return <GitHubLinkView />
});

const WebsiteLink = React.memo(() => {
  return <WebsiteLinkView />
});

GitHubLink.displayName = 'GitHubLink';
WebsiteLink.displayName = 'WebsiteLink';

// Use native <a> tag instead of Next.js Link to avoid RSC .txt navigation issues in static export
const NavbarLogo = React.memo(() => {
  return <NavbarLogoView />
});

NavbarLogo.displayName = 'NavbarLogo';

export const Navbar: React.FC = () => {
  const { isConnected } = useAccount();
  const { ledgerInfo, isInitializing } = useBroker();

  return <NavbarView NavbarLogo={NavbarLogo} GitHubLink={GitHubLink} WebsiteLink={WebsiteLink} isConnected={isConnected} ledgerInfo={ledgerInfo} isInitializing={isInitializing} CONNECT_BUTTON_CONFIG={CONNECT_BUTTON_CONFIG} />
};

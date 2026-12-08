"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useAccount, useChainId } from 'wagmi';
import { useBroker } from '@/shared/providers/BrokerProvider';
import { useSearchParams } from 'next/navigation';
import '@/components/ui/tabs'
import '@/components/ui/state-display'
import './components'
import { TransactionHistory, useTransactionHistory } from './components/TransactionHistory';
import 'lucide-react'
import { formatNumber } from '@/shared/utils/formatNumber';
import { useToast } from '@/hooks/use-toast';
import { zgMainnet, zgTestnet } from '@/shared/config/wagmi';
import { LedgerContentView2 } from './LedgerContentView2'
import { LedgerContentView } from './LedgerContentView'
import { LedgerPageView } from './LedgerPageView'

function LedgerContent() {
  const { isConnected, address } = useAccount();
  const chainId = useChainId();
  const searchParams = useSearchParams();
  const {
    broker,
    isInitializing,
    ledgerInfo,
    refreshLedgerInfo,
    depositFund,
  } = useBroker();

  const [activeTab, setActiveTab] = useState<'overview' | 'detail' | 'history'>('overview');
  const [expandedRefunds, setExpandedRefunds] = useState<{ [key: string]: boolean }>({});
  const { transactions, isLoading: txLoading, refreshTransactions, addTransaction } = useTransactionHistory(address);

  // Derive explorer URL from connected chain config
  const explorerBaseUrl = useMemo(() => {
    const chain = chainId === zgTestnet.id ? zgTestnet : zgMainnet;
    const url = chain.blockExplorers?.default?.url ?? 'https://chainscan.0g.ai/';
    return url.endsWith('/') ? url.slice(0, -1) : url;
  }, [chainId]);
  const [refundDetails, setRefundDetails] = useState<{ [key: string]: { amount: bigint, remainTime: bigint }[] }>({});
  const [loadingRefunds, setLoadingRefunds] = useState<{ [key: string]: boolean }>({});
  const [isRetrieving, setIsRetrieving] = useState<{ [key: string]: boolean }>({});
  const [isRetrievingAll, setIsRetrievingAll] = useState(false);
  const [retrievingProviders, setRetrievingProviders] = useState<{ [key: string]: boolean }>({});
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const { toast } = useToast();

  // Handle tab parameter from URL
  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab === 'transactions') {
      setActiveTab('detail');
    } else if (tab === 'history') {
      setActiveTab('history');
    } else {
      setActiveTab('overview');
    }
  }, [searchParams]);

  // Refresh ledger info when navigating to wallet page
  useEffect(() => {
    if (isConnected && refreshLedgerInfo) {
      refreshLedgerInfo().catch((err) => {
        console.warn('[WalletPage] Failed to refresh ledger info:', err);
      });
    }
  }, [isConnected, refreshLedgerInfo]);

  // Helper function to format time from seconds
  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hours}h ${minutes}min ${secs}s`;
  };

  // Function to fetch refund details
  const fetchRefundDetails = async (provider: string, type: 'inference' | 'fine-tuning') => {
    if (!broker) return;

    const key = `${type}-${provider}`;
    setLoadingRefunds(prev => ({ ...prev, [key]: true }));

    try {
      let refunds: { amount: bigint, remainTime: bigint }[] = [];

      if (type === 'inference') {
        const [, refundData] = await broker.inference.getAccountWithDetail(provider);
        refunds = refundData;
      } else {
        if (!broker.fineTuning) {
          throw new Error('Fine-tuning broker is not available');
        }
        const { refunds: refundData } = await broker.fineTuning.getAccountWithDetail(provider);
        refunds = refundData;
      }

      setRefundDetails(prev => ({ ...prev, [key]: refunds }));
    } catch {
      // Silently handle refund details fetching errors
    } finally {
      setLoadingRefunds(prev => ({ ...prev, [key]: false }));
    }
  };

  // Function to toggle refund details expansion
  const toggleRefundDetails = async (provider: string, type: 'inference' | 'fine-tuning') => {
    const key = `${type}-${provider}`;
    const isCurrentlyExpanded = expandedRefunds[key];

    if (!isCurrentlyExpanded && !refundDetails[key]) {
      await fetchRefundDetails(provider, type);
    }

    setExpandedRefunds(prev => ({ ...prev, [key]: !isCurrentlyExpanded }));
  };

  // Use real ledger info if available, otherwise show placeholder
  const displayLedgerInfo = ledgerInfo || {
    totalBalance: "0",
    availableBalance: "0",
    locked: "0",
    inferences: [],
    fineTunings: [],
  };

  const handleRetrieveAll = async () => {
    if (!broker || isRetrievingAll) return;
    setIsRetrievingAll(true);
    try {
      await Promise.all([
        broker.ledger.retrieveFund('inference'),
        broker.ledger.retrieveFund('fine-tuning')
      ]);
      toast({
        title: 'Retrieve Requested',
        description: 'All provider fund retrieval has been requested. Please wait for the lock period. Check the Distributed Provider Funds details section for wait times.',
      });
      addTransaction({
        type: 'retrieve',
        amount: '0',
        status: 'completed',
        description: 'Requested retrieval of all provider funds (inference + fine-tuning)',
      });
      await refreshLedgerInfo().catch(() => {});
    } catch (err: unknown) {
      toast({
        variant: 'destructive',
        title: 'Retrieve Failed',
        description: err instanceof Error ? err.message : 'Failed to retrieve all funds',
      });
    } finally {
      setIsRetrievingAll(false);
    }
  };

  const handleRetrieveInference = async () => {
    if (!broker || isRetrieving.inference) return;
    setIsRetrieving(prev => ({ ...prev, inference: true }));
    try {
      await broker.ledger.retrieveFund('inference');
      toast({
        title: 'Retrieve Requested',
        description: 'Inference funds retrieve request submitted.',
      });
      addTransaction({
        type: 'retrieve',
        amount: '0',
        status: 'completed',
        description: 'Inference funds retrieve request submitted',
      });
      await refreshLedgerInfo().catch(() => {});
    } catch (err: unknown) {
      toast({
        variant: 'destructive',
        title: 'Retrieve Failed',
        description: err instanceof Error ? err.message : 'Failed to retrieve inference funds',
      });
    } finally {
      setIsRetrieving(prev => ({ ...prev, inference: false }));
    }
  };

  const handleRetrieveFineTuning = async () => {
    if (!broker || isRetrieving['fine-tuning']) return;
    setIsRetrieving(prev => ({ ...prev, 'fine-tuning': true }));
    try {
      await broker.ledger.retrieveFund('fine-tuning');
      toast({
        title: 'Retrieve Requested',
        description: 'Fine-tuning funds retrieve request submitted.',
      });
      addTransaction({
        type: 'retrieve',
        amount: '0',
        status: 'completed',
        description: 'Fine-tuning funds retrieve request submitted',
      });
      await refreshLedgerInfo().catch(() => {});
    } catch (err: unknown) {
      toast({
        variant: 'destructive',
        title: 'Retrieve Failed',
        description: err instanceof Error ? err.message : 'Failed to retrieve fine-tuning funds',
      });
    } finally {
      setIsRetrieving(prev => ({ ...prev, 'fine-tuning': false }));
    }
  };

  const handleRetrieveProvider = async (providerAddress: string, type: 'inference' | 'fine-tuning') => {
    if (!broker) return;
    const key = `${type}-${providerAddress}`;
    if (retrievingProviders[key]) return;
    setRetrievingProviders(prev => ({ ...prev, [key]: true }));
    try {
      await broker.ledger.retrieveFundFromProvider(type, providerAddress);
      const shortAddr = `${providerAddress.slice(0, 6)}...${providerAddress.slice(-4)}`;
      toast({
        title: 'Retrieve Requested',
        description: `Retrieve request submitted for provider ${shortAddr}.`,
      });
      addTransaction({
        type: 'retrieve',
        amount: '0',
        status: 'completed',
        providerAddress,
        description: `Retrieve request submitted for ${type} provider ${shortAddr}`,
      });
      await refreshLedgerInfo().catch(() => {});
    } catch (err: unknown) {
      toast({
        variant: 'destructive',
        title: 'Retrieve Failed',
        description: err instanceof Error ? err.message : 'Failed to retrieve funds from provider',
      });
    } finally {
      setRetrievingProviders(prev => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  if (!isConnected) {
    return <LedgerContentView2 />
  }

  const amount2: string = formatNumber(displayLedgerInfo.totalBalance)
  const onSuccess2: (amount: number) => void = (amount) => {
                  addTransaction({
                    type: 'deposit',
                    amount: String(amount),
                    status: 'completed',
                    description: `Deposited ${amount} 0G to account`,
                  });
                  refreshLedgerInfo();
                }
  const onWithdraw2: () => void = () => setShowWithdrawModal(true)
  const onClose2: () => void = () => setShowWithdrawModal(false)
  const refund2: (amount: number) => Promise<void> = (amount) => {
          if (!broker) throw new Error('Broker not initialized');
          return broker.ledger.refund(amount);
        }
  const onSuccess3: (amount: number) => void = (amount) => {
          addTransaction({
            type: 'retrieve',
            amount: String(amount),
            status: 'completed',
            description: `Withdrew ${amount} 0G to wallet`,
          });
          refreshLedgerInfo();
        }
  const onDeleteSuccess2: () => string = () => window.location.href = '/'
  return <LedgerContentView activeTab={activeTab} setActiveTab={setActiveTab} isInitializing={isInitializing} depositFund={depositFund} displayLedgerInfo={displayLedgerInfo} handleRetrieveAll={handleRetrieveAll} handleRetrieveInference={handleRetrieveInference} handleRetrieveFineTuning={handleRetrieveFineTuning} isRetrievingAll={isRetrievingAll} isRetrieving={isRetrieving} expandedRefunds={expandedRefunds} toggleRefundDetails={toggleRefundDetails} refundDetails={refundDetails} loadingRefunds={loadingRefunds} handleRetrieveProvider={handleRetrieveProvider} retrievingProviders={retrievingProviders} fetchRefundDetails={fetchRefundDetails} formatTime={formatTime} transactions={transactions} txLoading={txLoading} refreshTransactions={refreshTransactions} explorerBaseUrl={explorerBaseUrl} showWithdrawModal={showWithdrawModal} amount2={amount2} onSuccess2={onSuccess2} onWithdraw2={onWithdraw2} onClose2={onClose2} refund2={refund2} onSuccess3={onSuccess3} onDeleteSuccess2={onDeleteSuccess2} />
}

export default function LedgerPage() {
  return <LedgerPageView LedgerContent={LedgerContent} />
}

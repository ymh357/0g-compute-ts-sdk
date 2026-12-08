"use client";

import React, { useState, useEffect } from "react";
import { useChainId, useBalance, useAccount } from "wagmi";
import { formatUnits } from "ethers";
import "@/components/ui/dialog"
import "@/components/ui/button"
import "@/components/ui/input"
import { useBroker } from "../providers/BrokerProvider";
import { zgTestnet } from "../config/wagmi";
import { MINIMUM_DEPOSITS } from "../constants/limits";
import { DEPOSIT_PRESETS } from "../constants/deposits";
import { formatBlockchainError } from "../utils/blockchainErrors";
import { DepositModalView } from './DepositModalView'

interface DepositModalProps {
  open: boolean;
  onDeposit: () => void;
  onCancel: () => void;
  onLoadingChange?: (loading: boolean) => void;
}

export function DepositModal({ open, onDeposit, onCancel, onLoadingChange }: DepositModalProps) {
  const chainId = useChainId();
  const { address: userAddress } = useAccount();
  const { data: balanceData } = useBalance({
    address: userAddress,
  });
  const { addLedger, depositFund, refreshLedgerInfo } = useBroker();

  const isTestnet = chainId === zgTestnet.id;
  const minimumDeposit = isTestnet
    ? MINIMUM_DEPOSITS.INITIAL_TESTNET
    : MINIMUM_DEPOSITS.INITIAL_MAINNET;
  const presets = isTestnet ? DEPOSIT_PRESETS.testnet : DEPOSIT_PRESETS.mainnet;

  const walletBalance = balanceData
    ? parseFloat(formatUnits(balanceData.value, 18))
    : 0;

  const [selectedPreset, setSelectedPreset] = useState<number | null>(
    minimumDeposit
  );
  const [customAmount, setCustomAmount] = useState(String(minimumDeposit));
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Reset state when modal opens or chain changes
  useEffect(() => {
    if (open) {
      setSelectedPreset(minimumDeposit);
      setCustomAmount(String(minimumDeposit));
      setError(null);
      setIsLoading(false);
    }
  }, [open, minimumDeposit]);

  const depositAmount = selectedPreset ?? parseFloat(customAmount);
  const isValid =
    !isNaN(depositAmount) &&
    depositAmount >= minimumDeposit &&
    depositAmount <= walletBalance;
  const isOverBalance = !isNaN(depositAmount) && depositAmount > walletBalance;

  const handlePresetClick = (value: number) => {
    setSelectedPreset(value);
    setCustomAmount(String(value));
    setError(null);
  };

  const handleCustomInput = (value: string) => {
    setCustomAmount(value);
    setSelectedPreset(null);
    setError(null);
  };

  const handleDeposit = async () => {
    if (!isValid) return;

    setIsLoading(true);
    onLoadingChange?.(true);
    setError(null);

    try {
      // Fresh check to determine if account exists
      const info = await refreshLedgerInfo();
      if (info) {
        await depositFund(depositAmount);
      } else {
        await addLedger(depositAmount);
      }
      await refreshLedgerInfo();
      onDeposit();
    } catch (err: unknown) {
      setError(formatBlockchainError(err));
    } finally {
      setIsLoading(false);
      onLoadingChange?.(false);
    }
  };

  const onOpenChange2: (v: boolean) => false | void = (v) => !v && !isLoading && onCancel()
  return <DepositModalView open={open} presets={presets} handlePresetClick={handlePresetClick} isLoading={isLoading} selectedPreset={selectedPreset} minimumDeposit={minimumDeposit} customAmount={customAmount} handleCustomInput={handleCustomInput} walletBalance={walletBalance} isOverBalance={isOverBalance} error={error} onCancel={onCancel} handleDeposit={handleDeposit} isValid={isValid} depositAmount={depositAmount} onOpenChange2={onOpenChange2} />
}

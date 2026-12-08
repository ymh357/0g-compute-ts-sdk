"use client"

import "react"
import { useState } from "react"
import { useBrokerOperations } from "@/shared/hooks/useBrokerOperations"
import { useBroker } from "@/shared/providers/BrokerProvider"
import "@/components/ui/button"
import "@/components/ui/input"
import "@/components/ui/alert"
import "@/components/ui/tooltip"
import "lucide-react"
import { MINIMUM_DEPOSITS } from "@/shared/constants/limits"
import { formatNumber } from "@/shared/utils/formatNumber"
import { TransferFundFormView } from './TransferFundFormView'

interface TransferFundFormProps {
  /** Provider address */
  provider: string

  /** Service type */
  serviceType: "inference" | "fine-tuning"

  /** Optional callback to refresh provider balance */
  onRefreshProvider?: () => Promise<void>

  /** Success callback */
  onSuccess?: () => void

  /** Error callback */
  onError?: (error: string) => void
}

/**
 * Transfer Fund Form Component
 *
 * Reuses business logic from useBrokerOperations
 * Similar to TopUpModal but more generic for use in BuildDrawer
 *
 * @example
 * ```tsx
 * <TransferFundForm
 *   provider={providerAddress}
 *   serviceType="inference"
 *   onRefreshProvider={refreshProviderBalance}
 *   onSuccess={() => toast.success('Transfer successful')}
 * />
 * ```
 */
export function TransferFundForm({
  provider,
  serviceType,
  onRefreshProvider,
  onSuccess,
  onError,
}: TransferFundFormProps) {
  const [amount, setAmount] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [successAmount, setSuccessAmount] = useState("")

  const { transferFund } = useBrokerOperations()
  const { ledgerInfo } = useBroker()

  const handleTransfer = async () => {
    // Validate amount
    const amountNum = parseFloat(amount)
    if (!amount || isNaN(amountNum) || amountNum <= 0) {
      setError("Please enter a valid amount")
      return
    }

    if (amountNum < MINIMUM_DEPOSITS.TOPUP_PROVIDER) {
      setError(`Minimum transfer amount is ${MINIMUM_DEPOSITS.TOPUP_PROVIDER} 0G`)
      return
    }

    // Check sufficient balance
    const available = parseFloat(ledgerInfo?.availableBalance || "0")
    if (amountNum > available) {
      setError("Insufficient balance")
      return
    }

    setIsLoading(true)
    setError(null)
    setSuccess(false)

    try {
      await transferFund(provider, amountNum, serviceType, onRefreshProvider)

      setSuccessAmount(amount)
      setSuccess(true)
      setAmount("")

      // Show success message briefly
      setTimeout(() => setSuccess(false), 3000)

      // Wait for blockchain to propagate, then refresh status
      // Use a longer delay to ensure blockchain state is updated
      setTimeout(async () => {
        // Call onRefreshProvider again to ensure balance is fresh
        if (onRefreshProvider) {
          await onRefreshProvider()
        }
        onSuccess?.()
      }, 1500)
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to transfer funds"
      setError(errorMessage)
      onError?.(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const available = parseFloat(ledgerInfo?.availableBalance || "0")

  const handleMaxClick = () => {
    setAmount(ledgerInfo?.availableBalance || "0")
    setError(null)
    setSuccess(false)
  }

  const onChange2: (e: import('react').ChangeEvent<HTMLInputElement, HTMLInputElement>) => void = (e) => {
              setAmount(e.target.value)
              setError(null)
              setSuccess(false)
            }
  const content: (string) | undefined = (ledgerInfo) ? (formatNumber(available)) : undefined
  return <TransferFundFormView amount={amount} isLoading={isLoading} handleMaxClick={handleMaxClick} handleTransfer={handleTransfer} ledgerInfo={ledgerInfo} success={success} successAmount={successAmount} error={error} onChange2={onChange2} content={content} />
}

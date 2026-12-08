"use client"

import "react"
import { useState } from "react"
import { useBrokerOperations } from "@/shared/hooks/useBrokerOperations"
import "@/components/ui/button"
import "@/components/ui/alert"
import "lucide-react"
import { VerifyProviderButtonView } from './VerifyProviderButtonView'

interface VerifyProviderButtonProps {
  /** Provider address */
  provider: string

  /** Button variant */
  variant?: "default" | "outline" | "secondary"

  /** Button size */
  size?: "default" | "sm" | "lg"

  /** Success callback */
  onSuccess?: (report: any) => void

  /** Error callback */
  onError?: (error: string) => void

  /** Optional custom button text */
  buttonText?: string
}

/**
 * Verify Provider Button Component
 *
 * Reuses business logic from useBrokerOperations
 * Verifies provider reliability by checking TEE quote
 *
 * @example
 * ```tsx
 * <VerifyProviderButton
 *   provider={providerAddress}
 *   onSuccess={(report) => console.log('Verified:', report)}
 * />
 * ```
 */
export function VerifyProviderButton({
  provider,
  variant = "outline",
  size = "default",
  onSuccess,
  onError,
  buttonText = "Verify Provider",
}: VerifyProviderButtonProps) {
  const [isVerifying, setIsVerifying] = useState(false)
  const [verificationResult, setVerificationResult] = useState<{
    success: boolean
    report?: any
    error?: string
  } | null>(null)

  const { verifyProvider } = useBrokerOperations()

  const handleVerify = async () => {
    setIsVerifying(true)
    setVerificationResult(null)

    try {
      const result = await verifyProvider(provider)

      setVerificationResult({
        success: result.success,
        report: result.report,
      })

      if (result.success) {
        onSuccess?.(result.report)
      } else {
        const errorMsg = "Provider verification failed"
        setVerificationResult({
          success: false,
          error: errorMsg,
        })
        onError?.(errorMsg)
      }

      // Auto-hide result after 5 seconds
      setTimeout(() => setVerificationResult(null), 5000)
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to verify provider"
      setVerificationResult({
        success: false,
        error: errorMessage,
      })
      onError?.(errorMessage)

      // Auto-hide error after 5 seconds
      setTimeout(() => setVerificationResult(null), 5000)
    } finally {
      setIsVerifying(false)
    }
  }

  return <VerifyProviderButtonView handleVerify={handleVerify} isVerifying={isVerifying} variant={variant} size={size} buttonText={buttonText} verificationResult={verificationResult} />
}

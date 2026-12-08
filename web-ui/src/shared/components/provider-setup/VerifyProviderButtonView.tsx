"use client"
import { Button } from "@/components/ui/button"
import { Loader2, ShieldCheck, ShieldAlert, AlertCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export interface VerifyProviderButtonViewProps {
  handleVerify: () => Promise<void>
  isVerifying: boolean
  variant: "default" | "outline" | "secondary"
  size: "default" | "lg" | "sm"
  buttonText: string
  verificationResult: null | { success: boolean; report?: any; error?: string; }
}

export function VerifyProviderButtonView({ handleVerify, isVerifying, variant, size, buttonText, verificationResult }: VerifyProviderButtonViewProps) {
  return (<div className="space-y-3">
      {/* Verify Button */}
      <Button onClick={handleVerify} disabled={isVerifying} variant={variant} size={size} className="w-full">
        {isVerifying ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
            Verifying...
          </>
        ) : (
          <>
            <ShieldCheck className="h-4 w-4 mr-2" />
            {buttonText}
          </>
        )}
      </Button>

      {/* Verification Info */}
      <p className="text-xs text-gray-600">
        Verifies provider reliability by checking TEE (Trusted Execution Environment) quote
      </p>

      {/* Success Result */}
      {verificationResult?.success && (
        <Alert className="bg-green-50 border-green-200">
          <ShieldCheck className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-xs text-green-800">
            <p className="font-medium mb-1">Provider is verified and reliable</p>
            {verificationResult.report && (
              <p className="text-green-700">
                TEE quote validated successfully
              </p>
            )}
          </AlertDescription>
        </Alert>
      )}

      {/* Failure Result */}
      {verificationResult && !verificationResult.success && (
        <Alert className="bg-red-50 border-red-200">
          <ShieldAlert className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-xs text-red-800">
            <p className="font-medium mb-1">Verification failed</p>
            {verificationResult.error && (
              <p className="text-red-700">{verificationResult.error}</p>
            )}
          </AlertDescription>
        </Alert>
      )}

      {/* Warning Notice */}
      <Alert className="bg-amber-50 border-amber-200">
        <AlertCircle className="h-4 w-4 text-amber-500" />
        <AlertDescription className="text-xs text-amber-800">
          Always verify providers before transferring funds to ensure service reliability
        </AlertDescription>
      </Alert>
    </div>)
}

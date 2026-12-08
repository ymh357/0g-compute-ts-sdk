"use client"
import { Button } from "@/components/ui/button"
import { Loader2, Key, AlertCircle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"

export interface ProviderApiKeyManagerViewProps {
  newlyGeneratedKeyData: import('../../index').StoredApiKey | null | undefined
  olderKeys: import('../../index').StoredApiKey[]
  showExistingKeys: boolean
  showGenerateForm: boolean
  existingKeys: import('../../index').StoredApiKey[]
  variant: "default" | "outline" | "secondary"
  size: "default" | "lg" | "sm"
  keyLabel: string
  setKeyLabel: import('react').Dispatch<import('react').SetStateAction<string>>
  expiresIn: string
  setExpiresIn: import('react').Dispatch<import('react').SetStateAction<string>>
  handleGenerate: () => Promise<void>
  isGenerating: boolean
  error: null | string
  content: (import('react').JSX.Element) | undefined
  onClick2: (() => void) | undefined
  content2: (import('react').JSX.Element[]) | undefined
  onClick3: (() => void) | undefined
  onClick4: (() => void) | undefined
}

export function ProviderApiKeyManagerView({ newlyGeneratedKeyData, olderKeys, showExistingKeys, showGenerateForm, existingKeys, variant, size, keyLabel, setKeyLabel, expiresIn, setExpiresIn, handleGenerate, isGenerating, error, content, onClick2, content2, onClick3, onClick4 }: ProviderApiKeyManagerViewProps) {
  return (<div className="space-y-3">
      {/* Newly Generated Key - always visible, independent of Hide/Show */}
      {newlyGeneratedKeyData && <div className="space-y-2">
          {content}
        </div>}

      {/* Existing Keys Section (excludes newly generated key) */}
      {olderKeys.length > 0 && <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-gray-700">
              Existing API Keys ({olderKeys.length})
            </p>
            <Button variant="ghost" size="sm" onClick={onClick2} className="h-6 text-xs">
              {showExistingKeys ? "Hide" : "Show"}
            </Button>
          </div>

          {showExistingKeys && <div className="max-h-[300px] overflow-y-auto space-y-0.5 pr-1 scrollbar-thin">
              {content2}
            </div>}
        </div>}

      {/* Generate New Key Section */}
      <div className="space-y-2">
        {!showGenerateForm && <Button onClick={onClick3} variant={existingKeys.length > 0 ? "outline" : variant} size={size} className="w-full">
            <Key className="h-4 w-4 mr-2" />
            {existingKeys.length > 0 ? "Generate New Key" : "Generate API Key"}
          </Button>}

        {showGenerateForm && <>
            <div className="space-y-2">
              <label className="text-xs font-medium text-gray-700">
                API Key Name (Optional)
              </label>
              <Input type="text" placeholder="e.g., Production Key" value={keyLabel} onChange={(e) => setKeyLabel(e.target.value)} className="text-sm" maxLength={50} />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-gray-700">
                Expiration Duration
              </label>
              <Select value={expiresIn} onValueChange={setExpiresIn}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="never">Never</SelectItem>
                  <SelectItem value="1h">1 Hour</SelectItem>
                  <SelectItem value="24h">24 Hours</SelectItem>
                  <SelectItem value="7d">7 Days</SelectItem>
                  <SelectItem value="30d">30 Days</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleGenerate} disabled={isGenerating} variant={variant} size={size} className="flex-1">
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Key className="h-4 w-4 mr-2" />
                    Generate
                  </>
                )}
              </Button>
              <Button onClick={onClick4} variant="outline" size={size}>
                Cancel
              </Button>
            </div>

            {/* Prerequisites Notice */}
            <Alert className="bg-amber-50 border-amber-200">
              <AlertCircle className="h-4 w-4 text-amber-500" />
              <AlertDescription className="text-xs text-amber-800">
                Prerequisites: Main account must exist and sub-account must have balance
              </AlertDescription>
            </Alert>
          </>}
      </div>

      {/* Error Display */}
      {error && (
        <Alert className="bg-red-50 border-red-200">
          <AlertCircle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-xs text-red-800">
            {error}
          </AlertDescription>
        </Alert>
      )}
    </div>)
}

'use client'

import { useState } from 'react'
import '@/components/ui/card'
import '@/components/ui/input'
import '@/components/ui/button'
import '@/components/ui/alert'
import 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { AddFundsFormView } from './AddFundsFormView'

// Preset amounts for quick deposit
const PRESET_AMOUNTS = [
    { value: 3, label: '3 0G' },
    { value: 5, label: '5 0G' },
    { value: 10, label: '10 0G' },
    { value: 25, label: '25 0G' },
    { value: 50, label: '50 0G' },
]

interface AddFundsFormProps {
    depositFund: (amount: number) => Promise<void>
    onSuccess?: (amount: number) => void
}

export function AddFundsForm({ depositFund, onSuccess }: AddFundsFormProps) {
    const [amount, setAmount] = useState('')
    const [selectedPreset, setSelectedPreset] = useState<number | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const { toast } = useToast()

    const handlePresetClick = (presetValue: number) => {
        setSelectedPreset(presetValue)
        setAmount(presetValue.toString())
        setError(null)
    }

    const handleCustomInput = (value: string) => {
        setAmount(value)
        setSelectedPreset(null)
        setError(null)
    }

    const handleSubmit = async () => {
        if (!amount) return

        const numAmount = parseFloat(amount)
        if (numAmount <= 0) return

        setIsLoading(true)
        setError(null)

        try {
            await depositFund(numAmount)
            toast({
                title: "Funds Added Successfully",
                description: `Added ${amount} 0G tokens to your account.`,
            })
            setAmount('')
            onSuccess?.(numAmount)
        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to add funds'
            setError(errorMessage)
            toast({
                variant: "destructive",
                title: "Failed to Add Funds",
                description: errorMessage,
            })
        } finally {
            setIsLoading(false)
        }
    }

    const disabled2: boolean = !amount || isLoading || parseFloat(amount) <= 0
    return <AddFundsFormView PRESET_AMOUNTS={PRESET_AMOUNTS} handlePresetClick={handlePresetClick} isLoading={isLoading} selectedPreset={selectedPreset} amount={amount} handleCustomInput={handleCustomInput} error={error} handleSubmit={handleSubmit} disabled2={disabled2} />
}

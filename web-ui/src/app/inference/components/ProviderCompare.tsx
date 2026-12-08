'use client'

import 'react'
import { useState, useMemo } from 'react'
import '@/components/ui/dialog'
import '@/components/ui/button'
import '@/components/ui/badge'
import '@/components/ui/tooltip'
import 'lucide-react'
import '@/lib/utils'
import type { Provider } from '@/shared/types/broker'
import { ProviderCompareView } from './ProviderCompareView'

interface ProviderCompareProps {
    isOpen: boolean
    onClose: () => void
    providers: Provider[]
    selectedProviders: string[] // Provider addresses
    onToggleProvider: (address: string) => void
    onSelectProvider: (provider: Provider) => void
    officialAddresses: string[]
}

export function ProviderCompare({
    isOpen,
    onClose,
    providers,
    selectedProviders,
    onToggleProvider,
    onSelectProvider,
    officialAddresses,
}: ProviderCompareProps) {
    const compareProviders = useMemo(() => {
        return providers.filter(p => selectedProviders.includes(p.address))
    }, [providers, selectedProviders])

    const cheapestInputPrice = useMemo(() => {
        if (compareProviders.length === 0) return null
        const prices = compareProviders.map(p => p.inputPrice).filter((p): p is number => p !== undefined)
        return prices.length > 0 ? Math.min(...prices) : null
    }, [compareProviders])

    const cheapestOutputPrice = useMemo(() => {
        if (compareProviders.length === 0) return null
        const prices = compareProviders.map(p => p.outputPrice).filter((p): p is number => p !== undefined)
        return prices.length > 0 ? Math.min(...prices) : null
    }, [compareProviders])

    const handleUseProvider = (provider: Provider) => {
        onSelectProvider(provider)
        onClose()
    }

    const onOpenChange2: (open: boolean) => false | void = (open) => !open && onClose()
    return <ProviderCompareView isOpen={isOpen} compareProviders={compareProviders} officialAddresses={officialAddresses} onToggleProvider={onToggleProvider} cheapestInputPrice={cheapestInputPrice} cheapestOutputPrice={cheapestOutputPrice} handleUseProvider={handleUseProvider} onOpenChange2={onOpenChange2} />
}

// Hook to manage comparison state
export function useProviderCompare() {
    const [isCompareOpen, setIsCompareOpen] = useState(false)
    const [selectedForCompare, setSelectedForCompare] = useState<string[]>([])

    const toggleProviderForCompare = (address: string) => {
        setSelectedForCompare(prev => {
            if (prev.includes(address)) {
                return prev.filter(a => a !== address)
            }
            // Limit to 3 providers
            if (prev.length >= 3) {
                return [...prev.slice(1), address]
            }
            return [...prev, address]
        })
    }

    const openCompare = () => {
        if (selectedForCompare.length >= 2) {
            setIsCompareOpen(true)
        }
    }

    const closeCompare = () => {
        setIsCompareOpen(false)
    }

    const clearCompare = () => {
        setSelectedForCompare([])
        setIsCompareOpen(false)
    }

    return {
        isCompareOpen,
        selectedForCompare,
        toggleProviderForCompare,
        openCompare,
        closeCompare,
        clearCompare,
    }
}

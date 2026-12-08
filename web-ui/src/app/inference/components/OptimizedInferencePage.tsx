'use client'

import * as React from 'react'
import { useState, useCallback, useMemo } from 'react'
import { useChainId } from 'wagmi'
import { useBroker } from '@/shared/providers/BrokerProvider'
import { useOptimizedDataFetching } from '@/shared/hooks/useOptimizedDataFetching'
import type { Provider, ModelSummary } from '@/shared/types/broker'
import { OFFICIAL_PROVIDERS } from '../constants/providers'
import { transformBrokerServicesToProviders } from '../utils/providerTransform'
import { aggregateProvidersByModel } from '../utils/modelAggregation'
import { useNavigation } from '@/shared/components/navigation/OptimizedNavigation'
import '@/components/ui/tooltip'
import '@/components/ui/state-display'
import { ProviderCard } from './ProviderCard'
import './ModelCard'
import './BuildDrawer'
import './ProviderFilters'
import type { VerificationFilter, SortOption } from './ProviderFilters'
import './ModelFilters'
import type { ModelServiceTypeFilter } from './ModelFilters'
import 'lucide-react'
import '@/components/ui/button'
import { OptimizedInferencePageView } from './OptimizedInferencePageView'

const getRecentlyUsedProviders = (): string[] => {
    if (typeof window === 'undefined') return []
    try {
        const stored = localStorage.getItem('recentlyUsedProviders')
        return stored ? JSON.parse(stored) : []
    } catch {
        return []
    }
}

const getSelectedModelFromUrl = (): string | null => {
    if (typeof window === 'undefined') return null
    const params = new URLSearchParams(window.location.search)
    return params.get('model')
}

export function OptimizedInferencePage() {
    const chainId = useChainId()
    const { broker, readOnlyBroker, isInitializing } = useBroker()
    const { setIsNavigating, setTargetRoute, setTargetPageType } = useNavigation()
    const [isDrawerOpen, setIsDrawerOpen] = useState(false)
    const [selectedProviderForBuild, setSelectedProviderForBuild] =
        useState<Provider | null>(null)

    // Read ?model param from URL
    const [selectedModel, setSelectedModel] = useState<string | null>(getSelectedModelFromUrl)

    // Model list filter state
    const [modelSearchQuery, setModelSearchQuery] = useState('')
    const [modelServiceTypeFilter, setModelServiceTypeFilter] = useState<ModelServiceTypeFilter>('all')

    // Provider list filter state (when viewing a specific model's providers)
    const [providerSearchQuery, setProviderSearchQuery] = useState('')
    const [verificationFilter, setVerificationFilter] = useState<VerificationFilter>('all')
    const [sortOption, setSortOption] = useState<SortOption>('name-asc')

    // Optimized providers data fetching with chain awareness
    const activeBroker = broker || readOnlyBroker
    const {
        data: providers,
        loading: providersLoading,
        error: providersError,
    } = useOptimizedDataFetching<Provider[]>({
        fetchFn: async () => {
            if (!activeBroker) throw new Error('Broker not available')

            try {
                const services = await activeBroker.inference.listServiceWithDetail()
                return transformBrokerServicesToProviders(services)
            } catch {
                return []
            }
        },
        cacheKey: 'inference-providers',
        cacheTTL: 2 * 60 * 1000,
        dependencies: [activeBroker],
        skip: !activeBroker,
        chainId,
    })

    // Aggregate providers into model summaries
    const allModelSummaries = useMemo(() => {
        return aggregateProvidersByModel(providers || [])
    }, [providers])

    // Filter model summaries
    const filteredModels = useMemo(() => {
        let result = allModelSummaries

        if (modelSearchQuery.trim()) {
            const query = modelSearchQuery.toLowerCase()
            result = result.filter(
                (m) =>
                    m.displayName.toLowerCase().includes(query) ||
                    m.model.toLowerCase().includes(query)
            )
        }

        if (modelServiceTypeFilter !== 'all') {
            result = result.filter((m) => m.serviceType === modelServiceTypeFilter)
        }

        return result
    }, [allModelSummaries, modelSearchQuery, modelServiceTypeFilter])

    // Get providers for the selected model
    const selectedModelProviders = useMemo(() => {
        if (!selectedModel || !providers) return []
        return providers.filter((p) => p.model === selectedModel)
    }, [selectedModel, providers])

    // Find display name for the selected model
    const selectedModelDisplayName = useMemo(() => {
        if (!selectedModel) return ''
        const summary = allModelSummaries.find((m) => m.model === selectedModel)
        return summary?.displayName || selectedModel
    }, [selectedModel, allModelSummaries])

    // Filter and sort providers for the selected model view
    const filteredAndSortedProviders = useMemo(() => {
        let result = selectedModelProviders

        if (providerSearchQuery.trim()) {
            const query = providerSearchQuery.toLowerCase()
            result = result.filter(
                (p) =>
                    p.name.toLowerCase().includes(query) ||
                    p.address.toLowerCase().includes(query)
            )
        }

        if (verificationFilter === 'verified') {
            result = result.filter((p) => p.teeSignerAcknowledged === true)
        } else if (verificationFilter === 'unverified') {
            result = result.filter((p) => p.teeSignerAcknowledged !== true)
        }

        // Helper to calculate total price
        const getTotalPrice = (p: Provider) => (p.inputPrice || 0) + (p.outputPrice || 0)

        const recentlyUsed = getRecentlyUsedProviders()
        result = [...result].sort((a, b) => {
            switch (sortOption) {
                case 'name-asc':
                    return a.name.localeCompare(b.name)
                case 'name-desc':
                    return b.name.localeCompare(a.name)
                case 'price-asc':
                    return getTotalPrice(a) - getTotalPrice(b)
                case 'price-desc':
                    return getTotalPrice(b) - getTotalPrice(a)
                case 'recently-used': {
                    const indexA = recentlyUsed.indexOf(a.address)
                    const indexB = recentlyUsed.indexOf(b.address)
                    if (indexA === -1 && indexB === -1) return 0
                    if (indexA === -1) return 1
                    if (indexB === -1) return -1
                    return indexA - indexB
                }
                default:
                    return 0
            }
        })

        return result
    }, [selectedModelProviders, providerSearchQuery, verificationFilter, sortOption])

    const recentlyUsedSet = new Set(getRecentlyUsedProviders())

    const cheapestProviderAddress = useMemo(() => {
        if (!filteredAndSortedProviders.length) return null

        let cheapest: Provider | null = null
        let minPrice = Infinity

        for (const provider of filteredAndSortedProviders) {
            if (provider.inputPrice !== undefined || provider.outputPrice !== undefined) {
                const totalPrice = (provider.inputPrice || 0) + (provider.outputPrice || 0)
                if (totalPrice < minPrice) {
                    minPrice = totalPrice
                    cheapest = provider
                }
            }
        }

        return cheapest?.address || null
    }, [filteredAndSortedProviders])

    // Navigation handlers
    const handleModelClick = useCallback((model: ModelSummary) => {
        const url = `/inference?model=${encodeURIComponent(model.model)}`
        setSelectedModel(model.model)
        setProviderSearchQuery('')
        setVerificationFilter('all')
        setSortOption('name-asc')
        window.history.pushState({}, '', url)
    }, [])

    const handleBackToModels = useCallback(() => {
        setSelectedModel(null)
        window.history.pushState({}, '', '/inference')
    }, [])

    // Listen to browser back/forward
    React.useEffect(() => {
        const handlePopState = () => {
            setSelectedModel(getSelectedModelFromUrl())
        }
        window.addEventListener('popstate', handlePopState)
        return () => window.removeEventListener('popstate', handlePopState)
    }, [])

    const handleChatWithProvider = useCallback(
        (provider: Provider) => {
            const chatUrl = `/inference/chat?provider=${encodeURIComponent(provider.address)}`
            setIsNavigating(true)
            setTargetRoute('Chat')
            setTargetPageType('chat')
            setTimeout(() => {
                window.location.href = chatUrl
            }, 50)
        },
        [setIsNavigating, setTargetRoute, setTargetPageType]
    )

    const handleBuildWithProvider = useCallback((provider: Provider) => {
        setSelectedProviderForBuild(provider)
        setIsDrawerOpen(true)
    }, [])

    const handleCloseDrawer = useCallback(() => {
        setIsDrawerOpen(false)
        setSelectedProviderForBuild(null)
    }, [])

    const handleImageGenWithProvider = useCallback(
        (provider: Provider) => {
            const imageGenUrl = `/inference/image-gen?provider=${encodeURIComponent(provider.address)}`
            setIsNavigating(true)
            setTargetRoute('Image Generation')
            setTargetPageType('image-gen')
            setTimeout(() => {
                window.location.href = imageGenUrl
            }, 50)
        },
        [setIsNavigating, setTargetRoute, setTargetPageType]
    )

    const handleSpeechToTextWithProvider = useCallback(
        (provider: Provider) => {
            const sttUrl = `/inference/speech-to-text?provider=${encodeURIComponent(provider.address)}`
            setIsNavigating(true)
            setTargetRoute('Speech to Text')
            setTargetPageType('speech-to-text')
            setTimeout(() => {
                window.location.href = sttUrl
            }, 50)
        },
        [setIsNavigating, setTargetRoute, setTargetPageType]
    )

    const handleImageEditWithProvider = useCallback(
        (provider: Provider) => {
            const editUrl = `/inference/image-edit?provider=${encodeURIComponent(provider.address)}`
            setIsNavigating(true)
            setTargetRoute('Image Editing')
            setTargetPageType('image-edit')
            setTimeout(() => {
                window.location.href = editUrl
            }, 50)
        },
        [setIsNavigating, setTargetRoute, setTargetPageType]
    )

    const isLoading = isInitializing && !readOnlyBroker
    const allProviders = providers || []
    const hasError = providersError && !providers

    const content: (import('react').JSX.Element[]) | undefined = !(isLoading) && (selectedModel) ? (filteredAndSortedProviders.map((provider) => {
                                const isOfficial = OFFICIAL_PROVIDERS.some(
                                    (op) => op.address === provider.address
                                )
                                const isRecentlyUsed = recentlyUsedSet.has(provider.address)
                                const isCheapest = cheapestProviderAddress === provider.address

                                return (
                                    <ProviderCard
                                        key={provider.address}
                                        provider={provider}
                                        isOfficial={isOfficial}
                                        isLoading={providersLoading}
                                        isRecentlyUsed={isRecentlyUsed}
                                        isCheapest={isCheapest}
                                        onChat={handleChatWithProvider}
                                        onBuild={handleBuildWithProvider}
                                        onImageGen={handleImageGenWithProvider}
                                        onImageEdit={handleImageEditWithProvider}
                                        onSpeechToText={handleSpeechToTextWithProvider}
                                    />
                                )
                            })) : undefined
    return <OptimizedInferencePageView hasError={hasError} isLoading={isLoading} selectedModel={selectedModel} handleBackToModels={handleBackToModels} selectedModelDisplayName={selectedModelDisplayName} selectedModelProviders={selectedModelProviders} providerSearchQuery={providerSearchQuery} setProviderSearchQuery={setProviderSearchQuery} verificationFilter={verificationFilter} setVerificationFilter={setVerificationFilter} sortOption={sortOption} setSortOption={setSortOption} filteredAndSortedProviders={filteredAndSortedProviders} modelSearchQuery={modelSearchQuery} setModelSearchQuery={setModelSearchQuery} modelServiceTypeFilter={modelServiceTypeFilter} setModelServiceTypeFilter={setModelServiceTypeFilter} filteredModels={filteredModels} allModelSummaries={allModelSummaries} handleModelClick={handleModelClick} allProviders={allProviders} selectedProviderForBuild={selectedProviderForBuild} isDrawerOpen={isDrawerOpen} handleCloseDrawer={handleCloseDrawer} content={content} />
}

export default OptimizedInferencePage

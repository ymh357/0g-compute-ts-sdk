import React, { useState, useRef, useEffect } from 'react'
import type { Provider } from '../../../shared/types/broker'
import { formatBalance } from '../../../shared/utils/currency'
import { isOfficial0GProvider } from '@/shared/config/unstableProviders'
import {
    useProviderHealth,
    getModelHealthStatus,
    getHealthStatusColor,
    getHealthStatusText,
} from '@/shared/hooks/useProviderHealth'
import { ProviderSelectorView } from './ProviderSelectorView'

interface ProviderSelectorProps {
    providers: Provider[]
    selectedProvider: Provider | null
    onProviderSelect: (provider: Provider) => void
    isLoading?: boolean
    isStreaming?: boolean
}

export const ProviderSelector: React.FC<ProviderSelectorProps> = ({
    providers,
    selectedProvider,
    onProviderSelect,
    isLoading = false,
    isStreaming = false,
}) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)

    // Get health data using SWR hook (automatically cached across components)
    const { healthData, isLoading: isLoadingHealth } = useProviderHealth()

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsDropdownOpen(false)
            }
        }

        if (isDropdownOpen) {
            document.addEventListener('mousedown', handleClickOutside)
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [isDropdownOpen])

    const handleProviderSelect = (provider: Provider) => {
        onProviderSelect(provider)
        setIsDropdownOpen(false)
    }

    const disabled = isLoading || isStreaming

    // Helper to get health info for a provider's model
    const getHealthInfo = (provider: Provider) => {
        const healthStatus = getModelHealthStatus(
            healthData,
            provider.address,
            provider.model
        )

        return {
            healthStatus,
            statusColor: getHealthStatusColor(healthStatus.status),
            statusText: getHealthStatusText(healthStatus.status),
        }
    }

    const onClick2: () => false | void = () => !disabled && setIsDropdownOpen(!isDropdownOpen)
    const content: (import('react').JSX.Element) | undefined = (selectedProvider) && !(isLoadingHealth) ? ((() => {
                                    const healthInfo =
                                        getHealthInfo(selectedProvider)
                                    return (
                                        <div
                                            className={`w-2 h-2 rounded-full flex-shrink-0 ${healthInfo.statusColor}`}
                                            title={`${healthInfo.statusText}${
                                                healthInfo.healthStatus
                                                    .uptime !== null
                                                    ? ` (${healthInfo.healthStatus.uptime.toFixed(
                                                          1
                                                      )}% uptime)`
                                                    : ''
                                            }`}
                                        />
                                    )
                                })()) : undefined
    const condition: (boolean) | undefined = (selectedProvider) ? (isOfficial0GProvider(
                                        selectedProvider.address
                                    )) : undefined
    const content2: (string) | undefined = (selectedProvider) && (selectedProvider.inputPrice &&
                                    selectedProvider.outputPrice) ? (formatBalance(
                                                selectedProvider.inputPrice
                                            )) : undefined
    const content3: (string) | undefined = (selectedProvider) && (selectedProvider.inputPrice &&
                                    selectedProvider.outputPrice) ? (formatBalance(
                                                selectedProvider.outputPrice
                                            )) : undefined
    const content4: (import('react').JSX.Element[]) | undefined = (isDropdownOpen && !disabled) && !(providers.length === 0) ? (providers.map((provider) => {
                            const healthInfo = getHealthInfo(provider)
                            return (
                                <button
                                    key={provider.address}
                                    onClick={() =>
                                        handleProviderSelect(provider)
                                    }
                                    className={`w-full p-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0 ${
                                        selectedProvider?.address ===
                                        provider.address
                                            ? 'bg-purple-50'
                                            : ''
                                    }`}
                                >
                                    <div className="font-medium text-gray-900 flex items-center gap-1.5">
                                        {provider.name}
                                        {isLoadingHealth ? (
                                            <div className="w-2 h-2 rounded-full flex-shrink-0 bg-gray-300 animate-pulse" />
                                        ) : (
                                            <div
                                                className={`w-2 h-2 rounded-full flex-shrink-0 ${healthInfo.statusColor}`}
                                                title={`${healthInfo.statusText}${
                                                    healthInfo.healthStatus
                                                        .uptime !== null
                                                        ? ` (${healthInfo.healthStatus.uptime.toFixed(
                                                              1
                                                          )}% uptime)`
                                                        : ''
                                                }`}
                                            />
                                        )}
                                    </div>
                                    <div className="text-xs text-gray-500 mt-0.5 space-y-1">
                                        <div className="flex items-center space-x-4">
                                            <span>
                                                Model:{' '}
                                                {provider.model.includes('/')
                                                    ? provider.model
                                                          .split('/')
                                                          .slice(1)
                                                          .join('/')
                                                    : provider.model}
                                            </span>
                                            <span className="flex items-center space-x-1">
                                                <span>🔒</span>
                                                <span>
                                                    {provider.verifiability}
                                                </span>
                                                {isOfficial0GProvider(
                                                    provider.address
                                                ) && (
                                                    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-purple-100 text-purple-700">
                                                        0G
                                                    </span>
                                                )}
                                            </span>
                                        </div>
                                        <div className="text-gray-600">
                                            Address:{' '}
                                            {provider.address.slice(0, 8)}...
                                            {provider.address.slice(-6)}
                                        </div>
                                        {provider.inputPrice &&
                                            provider.outputPrice && (
                                                <div className="text-green-600 font-medium">
                                                    Cost:{' '}
                                                    {formatBalance(
                                                        provider.inputPrice
                                                    )}
                                                    /
                                                    {formatBalance(
                                                        provider.outputPrice
                                                    )}{' '}
                                                    0G per 1M tokens
                                                </div>
                                            )}
                                    </div>
                                </button>
                            )
                        })) : undefined
    return <ProviderSelectorView dropdownRef={dropdownRef} disabled={disabled} selectedProvider={selectedProvider} isLoadingHealth={isLoadingHealth} isDropdownOpen={isDropdownOpen} providers={providers} onClick2={onClick2} content={content} condition={condition} content2={content2} content3={content3} content4={content4} />
}

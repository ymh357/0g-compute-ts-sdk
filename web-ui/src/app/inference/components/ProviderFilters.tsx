'use client'

import 'react'
import 'lucide-react'
import '@/components/ui/input'
import '@/components/ui/button'
import '@/components/ui/dropdown-menu'
import { ProviderFiltersView } from './ProviderFiltersView'

export type VerificationFilter = 'all' | 'verified' | 'unverified'
export type ServiceTypeFilter = 'all' | 'chatbot' | 'text-to-image' | 'image-editing' | 'speech-to-text'
export type SortOption = 'name-asc' | 'name-desc' | 'price-asc' | 'price-desc' | 'recently-used'

interface ProviderFiltersProps {
    searchQuery: string
    onSearchChange: (query: string) => void
    verificationFilter: VerificationFilter
    onVerificationFilterChange: (filter: VerificationFilter) => void
    serviceTypeFilter?: ServiceTypeFilter
    onServiceTypeFilterChange?: (filter: ServiceTypeFilter) => void
    hideServiceType?: boolean
    sortOption: SortOption
    onSortChange: (sort: SortOption) => void
    resultCount: number
    totalCount: number
}

const VERIFICATION_OPTIONS: { value: VerificationFilter; label: string }[] = [
    { value: 'all', label: 'All Providers' },
    { value: 'verified', label: 'TEE Verified' },
    { value: 'unverified', label: 'Unverified' },
]

const SERVICE_TYPE_OPTIONS: { value: ServiceTypeFilter; label: string }[] = [
    { value: 'all', label: 'All Services' },
    { value: 'chatbot', label: 'Chatbot' },
    { value: 'text-to-image', label: 'Text to Image' },
    { value: 'image-editing', label: 'Image Editing' },
    { value: 'speech-to-text', label: 'Speech to Text' },
]

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
    { value: 'name-asc', label: 'Name (A-Z)' },
    { value: 'name-desc', label: 'Name (Z-A)' },
    { value: 'price-asc', label: 'Price (Low to High)' },
    { value: 'price-desc', label: 'Price (High to Low)' },
    { value: 'recently-used', label: 'Recently Used' },
]

export function ProviderFilters({
    searchQuery,
    onSearchChange,
    verificationFilter,
    onVerificationFilterChange,
    serviceTypeFilter = 'all',
    onServiceTypeFilterChange,
    hideServiceType = false,
    sortOption,
    onSortChange,
    resultCount,
    totalCount,
}: ProviderFiltersProps) {
    const hasActiveFilters = verificationFilter !== 'all' || serviceTypeFilter !== 'all' || searchQuery.length > 0

    const clearAllFilters = () => {
        onSearchChange('')
        onVerificationFilterChange('all')
        onServiceTypeFilterChange?.('all')
        onSortChange('name-asc')
    }

    const getVerificationLabel = () => {
        return VERIFICATION_OPTIONS.find(o => o.value === verificationFilter)?.label || 'Verification'
    }

    const getServiceTypeLabel = () => {
        return SERVICE_TYPE_OPTIONS.find(o => o.value === serviceTypeFilter)?.label || 'Service Type'
    }

    const getSortLabel = () => {
        return SORT_OPTIONS.find(o => o.value === sortOption)?.label || 'Sort'
    }

    const onClick2: (() => void) | undefined = (searchQuery) ? (() => onSearchChange('')) : undefined
    const content: string = getVerificationLabel()
    const content2: (string) | undefined = (!hideServiceType && onServiceTypeFilterChange) ? (getServiceTypeLabel()) : undefined
    const content3: string = getSortLabel()
    return <ProviderFiltersView searchQuery={searchQuery} onSearchChange={onSearchChange} verificationFilter={verificationFilter} VERIFICATION_OPTIONS={VERIFICATION_OPTIONS} onVerificationFilterChange={onVerificationFilterChange} hideServiceType={hideServiceType} onServiceTypeFilterChange={onServiceTypeFilterChange} serviceTypeFilter={serviceTypeFilter} SERVICE_TYPE_OPTIONS={SERVICE_TYPE_OPTIONS} SORT_OPTIONS={SORT_OPTIONS} onSortChange={onSortChange} sortOption={sortOption} resultCount={resultCount} totalCount={totalCount} hasActiveFilters={hasActiveFilters} clearAllFilters={clearAllFilters} onClick2={onClick2} content={content} content2={content2} content3={content3} />
}

'use client'

import 'react'
import 'lucide-react'
import '@/components/ui/input'
import '@/components/ui/button'
import '@/components/ui/dropdown-menu'
import { ModelFiltersView } from './ModelFiltersView'

export type ModelServiceTypeFilter = 'all' | 'chatbot' | 'text-to-image' | 'speech-to-text' | 'image-editing'

interface ModelFiltersProps {
    searchQuery: string
    onSearchChange: (query: string) => void
    serviceTypeFilter: ModelServiceTypeFilter
    onServiceTypeFilterChange: (filter: ModelServiceTypeFilter) => void
    resultCount: number
    totalCount: number
}

const SERVICE_TYPE_OPTIONS: { value: ModelServiceTypeFilter; label: string }[] = [
    { value: 'all', label: 'All Types' },
    { value: 'chatbot', label: 'Chatbot' },
    { value: 'text-to-image', label: 'Text to Image' },
    { value: 'image-editing', label: 'Image Editing' },
    { value: 'speech-to-text', label: 'Speech to Text' },
]

export function ModelFilters({
    searchQuery,
    onSearchChange,
    serviceTypeFilter,
    onServiceTypeFilterChange,
    resultCount,
    totalCount,
}: ModelFiltersProps) {
    const hasActiveFilters = serviceTypeFilter !== 'all' || searchQuery.length > 0

    const clearAllFilters = () => {
        onSearchChange('')
        onServiceTypeFilterChange('all')
    }

    const getServiceTypeLabel = () => {
        return SERVICE_TYPE_OPTIONS.find(o => o.value === serviceTypeFilter)?.label || 'All Types'
    }

    const onClick2: (() => void) | undefined = (searchQuery) ? (() => onSearchChange('')) : undefined
    const content: string = getServiceTypeLabel()
    return <ModelFiltersView searchQuery={searchQuery} onSearchChange={onSearchChange} serviceTypeFilter={serviceTypeFilter} SERVICE_TYPE_OPTIONS={SERVICE_TYPE_OPTIONS} onServiceTypeFilterChange={onServiceTypeFilterChange} resultCount={resultCount} totalCount={totalCount} hasActiveFilters={hasActiveFilters} clearAllFilters={clearAllFilters} onClick2={onClick2} content={content} />
}

'use client'

import 'react'
import type * as React from 'react'
import '@/components/ui/card'
import '@/components/ui/badge'
import {
    MessageCircle,
    Image,
    Mic,
    Wand2,
    Users,
    Shield,
    ChevronRight,
} from 'lucide-react'
import '@/lib/utils'
import type { ModelSummary } from '@/shared/types/broker'
import { ModelCardView } from './ModelCardView'

interface ModelCardProps {
    model: ModelSummary
    onClick: (model: ModelSummary) => void
}

const SERVICE_TYPE_CONFIG: Record<string, { label: string; icon: React.ElementType; color: string; hoverColor: string }> = {
    chatbot: { label: 'Chatbot', icon: MessageCircle, color: 'bg-blue-100 text-blue-700', hoverColor: 'hover:bg-blue-100 hover:text-blue-700' },
    'text-to-image': { label: 'Text to Image', icon: Image, color: 'bg-purple-100 text-purple-700', hoverColor: 'hover:bg-purple-100 hover:text-purple-700' },
    'image-editing': { label: 'Image Editing', icon: Wand2, color: 'bg-pink-100 text-pink-700', hoverColor: 'hover:bg-pink-100 hover:text-pink-700' },
    'speech-to-text': { label: 'Speech to Text', icon: Mic, color: 'bg-amber-100 text-amber-700', hoverColor: 'hover:bg-amber-100 hover:text-amber-700' },
}

function formatPrice(value: number): string {
    // Per-second prices (speech-to-text) can be far below 0.01 0G;
    // fall back to more decimals so they don't render as "0.00"
    if (value > 0 && value < 0.01) {
        return parseFloat(value.toFixed(6)).toString()
    }
    return value.toFixed(2)
}

function formatPriceRange(range: { min: number; max: number } | null): string | null {
    if (!range) return null
    if (range.min === range.max) {
        return formatPrice(range.min)
    }
    return `${formatPrice(range.min)} - ${formatPrice(range.max)}`
}

export function ModelCard({ model, onClick }: ModelCardProps) {
    const typeConfig = SERVICE_TYPE_CONFIG[model.serviceType] || SERVICE_TYPE_CONFIG.chatbot
    const TypeIcon = typeConfig.icon
    const isImageService = model.serviceType === 'text-to-image' || model.serviceType === 'image-editing'
    const isSpeechService = model.serviceType === 'speech-to-text'

    const priceDisplay = isImageService
        ? formatPriceRange(model.outputPriceRange)
        : formatPriceRange(model.inputPriceRange)

    const priceUnit = isImageService
        ? '0G/image'
        : isSpeechService
          ? '0G/second'
          : '0G/1M tokens'

    const onClick2: () => void = () => onClick(model)
    return <ModelCardView model={model} typeConfig={typeConfig} TypeIcon={TypeIcon} priceDisplay={priceDisplay} priceUnit={priceUnit} onClick2={onClick2} />
}

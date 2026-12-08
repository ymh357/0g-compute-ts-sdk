import 'react'
import type * as React from 'react'
import '@/lib/utils'
import {
    AlertTriangle,
    Loader2,
    WalletCards,
    ServerOff,
    type LucideIcon,
} from 'lucide-react'
import './card'
import { StateDisplayView } from './StateDisplayView'
import { NoticeBarView } from './NoticeBarView'

type StateType = 'loading' | 'error' | 'empty' | 'wallet-disconnected' | 'custom'

interface StateDisplayProps {
    type: StateType
    title?: string
    description?: string
    icon?: LucideIcon
    className?: string
    children?: React.ReactNode
}

const defaultConfigs: Record<
    Exclude<StateType, 'custom'>,
    { icon: LucideIcon; title: string; description: string; iconClassName: string }
> = {
    loading: {
        icon: Loader2,
        title: 'Initializing...',
        description: 'Please wait while we set things up.',
        iconClassName: 'animate-spin text-purple-600',
    },
    error: {
        icon: AlertTriangle,
        title: 'Something went wrong',
        description: 'An error occurred. Please try again later.',
        iconClassName: 'text-yellow-500',
    },
    empty: {
        icon: ServerOff,
        title: 'No Data Available',
        description: 'There is no data to display at this time.',
        iconClassName: 'text-gray-400',
    },
    'wallet-disconnected': {
        icon: WalletCards,
        title: 'Wallet Not Connected',
        description: 'Please connect your wallet to access this feature.',
        iconClassName: 'text-purple-600',
    },
}

export function StateDisplay({
    type,
    title,
    description,
    icon: CustomIcon,
    className,
    children,
}: StateDisplayProps) {
    const config = type !== 'custom' ? defaultConfigs[type] : null
    const Icon = CustomIcon || config?.icon || AlertTriangle
    const displayTitle = title || config?.title || 'Notice'
    const displayDescription = description || config?.description || ''
    const iconClassName = config?.iconClassName || 'text-gray-500'

    return <StateDisplayView className={className} Icon={Icon} iconClassName={iconClassName} displayTitle={displayTitle} displayDescription={displayDescription} viewChildren={children} />
}

interface NoticeBarProps {
    variant?: 'warning' | 'error' | 'info'
    title: string
    description: string
    className?: string
}

export function NoticeBar({
    variant = 'warning',
    title,
    description,
    className,
}: NoticeBarProps) {
    const variantStyles = {
        warning: {
            container: 'bg-yellow-50 border-yellow-200',
            icon: 'text-yellow-500',
            title: 'text-yellow-800',
            description: 'text-yellow-700',
        },
        error: {
            container: 'bg-red-50 border-red-200',
            icon: 'text-red-500',
            title: 'text-red-800',
            description: 'text-red-700',
        },
        info: {
            container: 'bg-blue-50 border-blue-200',
            icon: 'text-blue-500',
            title: 'text-blue-800',
            description: 'text-blue-700',
        },
    }

    const styles = variantStyles[variant]

    return <NoticeBarView styles={styles} className={className} title={title} description={description} />
}

'use client'

import 'react'
import type * as React from 'react'
import 'lucide-react'
import { ResourceCardView } from './ResourceCardView'

interface ResourceCardProps {
    icon: React.ComponentType<{ className?: string }>
    title: string
    description: string
    href: string
    buttonText?: string // Made optional since we're using the whole card as link
}

export function ResourceCard({
    icon: Icon,
    title,
    description,
    href,
}: ResourceCardProps) {
    return <ResourceCardView href={href} Icon={Icon} title={title} description={description} />
}

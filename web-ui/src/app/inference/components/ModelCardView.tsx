'use client'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { Users, Shield, ChevronRight } from 'lucide-react'

export interface ModelCardViewProps {
  model: import('../../../shared/index').ModelSummary
  typeConfig: { label: string; icon: import('react').ElementType; color: string; hoverColor: string; }
  TypeIcon: import('react').ElementType<any, keyof import('react').JSX.IntrinsicElements>
  priceDisplay: null | string
  priceUnit: "0G/1M tokens" | "0G/image" | "0G/second"
  onClick2: () => void
}

export function ModelCardView({ model, typeConfig, TypeIcon, priceDisplay, priceUnit, onClick2 }: ModelCardViewProps) {
  return (<Card className="relative group cursor-pointer hover:shadow-glow" onClick={onClick2}>
            <CardContent className="p-5">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                        <h3 className="text-base font-semibold text-foreground truncate mb-2">
                            {model.displayName}
                        </h3>
                        <Badge className={cn(
                                'border-0 px-2 py-0.5 text-xs font-medium flex items-center gap-1 w-fit',
                                typeConfig.color,
                                typeConfig.hoverColor,
                            )}>
                            <TypeIcon className="h-3 w-3" />
                            {typeConfig.label}
                        </Badge>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-1" />
                </div>

                {/* Stats */}
                <div className="flex items-center gap-3 mt-4 text-sm">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Users className="h-3.5 w-3.5" />
                        <span>
                            {model.providerCount} provider{model.providerCount !== 1 ? 's' : ''}
                        </span>
                    </div>
                    {model.verifiedCount > 0 && (
                        <div className="flex items-center gap-1.5 text-green-600">
                            <Shield className="h-3.5 w-3.5" />
                            <span>{model.verifiedCount} verified</span>
                        </div>
                    )}
                </div>

                {/* Price range */}
                {priceDisplay && (
                    <div className="mt-3 flex items-center gap-2 text-xs bg-secondary px-2.5 py-1.5 rounded-lg font-mono">
                        <span className="text-muted-foreground">Price:</span>
                        <span className="font-semibold text-foreground">
                            {priceDisplay}
                        </span>
                        <span className="text-muted-foreground">{priceUnit}</span>
                    </div>
                )}
            </CardContent>
        </Card>)
}

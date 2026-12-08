import { Card, CardContent } from './card'
import { cn } from '@/lib/utils'

export interface StateDisplayViewProps {
  className: string | undefined
  Icon: import('lucide-react').LucideIcon
  iconClassName: string
  displayTitle: string
  displayDescription: string
  viewChildren: import('react').ReactNode
}

export function StateDisplayView({ className, Icon, iconClassName, displayTitle, displayDescription, viewChildren: children }: StateDisplayViewProps) {
  return (<Card className={cn('w-full', className)}>
            <CardContent className="p-8 text-center">
                <div className="flex items-center justify-center mb-6">
                    <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center border border-purple-200">
                        <Icon className={cn('w-8 h-8', iconClassName)} />
                    </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {displayTitle}
                </h3>
                {displayDescription && (
                    <p className="text-gray-600">{displayDescription}</p>
                )}
                {children}
            </CardContent>
        </Card>)
}

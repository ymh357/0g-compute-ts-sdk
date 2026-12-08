import { cn } from '@/lib/utils'
import { AlertTriangle } from 'lucide-react'

export interface NoticeBarViewProps {
  styles: { container: string; icon: string; title: string; description: string; } | { container: string; icon: string; title: string; description: string; } | { container: string; icon: string; title: string; description: string; }
  className: string | undefined
  title: string
  description: string
}

export function NoticeBarView({ styles, className, title, description }: NoticeBarViewProps) {
  return (<div className={cn(
                'rounded-xl border p-4 mb-6',
                styles.container,
                className
            )}>
            <div className="flex items-start">
                <AlertTriangle className={cn('w-5 h-5 mr-3 mt-0.5 flex-shrink-0', styles.icon)} />
                <div className="flex-1 min-w-0">
                    <h3 className={cn('text-sm font-medium', styles.title)}>
                        {title}
                    </h3>
                    <p className={cn('text-sm mt-1', styles.description)}>
                        {description}
                    </p>
                </div>
            </div>
        </div>)
}

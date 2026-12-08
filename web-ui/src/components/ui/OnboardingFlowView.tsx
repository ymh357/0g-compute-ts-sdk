'use client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { Sparkles } from 'lucide-react'

export interface OnboardingFlowViewProps {
  className: string | undefined
  currentStep: 1 | 2 | 3 | 4
  content: import('react').JSX.Element[]
}

export function OnboardingFlowView({ className, currentStep, content }: OnboardingFlowViewProps) {
  return (<Card className={cn("border-border", className)}>
            <CardHeader className="pb-4">
                <CardTitle className="text-lg flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    Get Started with 0G Compute
                </CardTitle>
                <CardDescription>
                    Complete these steps to start using decentralized AI
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                    {content}
                </div>

                {/* Progress indicator */}
                <div className="mt-6 pt-4 border-t border-border">
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                        <span>Progress</span>
                        <span className="font-mono">{Math.round(((currentStep - 1) / 4) * 100)}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                        <div className="bg-gradient-brand h-2 rounded-full transition-all duration-500" style={{ width: `${((currentStep - 1) / 4) * 100}%` }} />
                    </div>
                </div>
            </CardContent>
        </Card>)
}

'use client'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { MessageSquare, Check, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export interface OnboardingFlowView2Props {
  className: string | undefined
  onStartChatClick: (() => void) | undefined
}

export function OnboardingFlowView2({ className, onStartChatClick }: OnboardingFlowView2Props) {
  return (<Card className={cn("bg-gradient-subtle border-primary/20", className)}>
                <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                                <Check className="h-5 w-5 text-green-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-foreground">You&apos;re all set!</h3>
                                <p className="text-sm text-muted-foreground">Ready to use decentralized AI services</p>
                            </div>
                        </div>
                        <Button onClick={onStartChatClick} variant="gradient">
                            <MessageSquare className="h-4 w-4 mr-2" />
                            Go to Chat
                            <ArrowRight className="h-4 w-4 ml-2" />
                        </Button>
                    </div>
                </CardContent>
            </Card>)
}

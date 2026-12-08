'use client'

import * as React from 'react'
import '../CodeBlock'
import 'lucide-react'
import '@/components/ui/button'
import '@/components/ui/tooltip'
import { SetupStepView } from './SetupStepView'

interface SetupStepProps {
    step: number
    title: string
    code?: string
    description?: string
    alert?: {
        type: 'info' | 'warning'
        message: string
    }
    packageManagerOptions?: Array<{ key: string; label: string; command: string }>
}

export function SetupStep({
    step,
    title,
    code,
    description,
    alert,
    packageManagerOptions
}: SetupStepProps) {
    const [selectedPkgManager, setSelectedPkgManager] = React.useState(
        packageManagerOptions?.[0]?.key || 'npm'
    )

    const currentCommand = packageManagerOptions
        ? packageManagerOptions.find(pm => pm.key === selectedPkgManager)?.command || code
        : code

    const onClick2: (() => void) | undefined = (packageManagerOptions && packageManagerOptions.length > 0) ? (() => {
                                        navigator.clipboard.writeText(currentCommand || '')
                                    }) : undefined
    return <SetupStepView step={step} title={title} alert={alert} packageManagerOptions={packageManagerOptions} setSelectedPkgManager={setSelectedPkgManager} selectedPkgManager={selectedPkgManager} currentCommand={currentCommand} code={code} description={description} onClick2={onClick2} />
}

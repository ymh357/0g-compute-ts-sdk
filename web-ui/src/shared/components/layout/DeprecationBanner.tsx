'use client'

import { useState } from 'react'
import 'lucide-react'
import { DeprecationBannerView } from './DeprecationBannerView'

const NEW_UI_URL = 'https://pc.0g.ai/sdk'

/**
 * Deprecation notice for the CLI-embedded web UI. New features are only
 * added to the hosted UI at pc.0g.ai/sdk.
 * See https://github.com/0gfoundation/0g-compute-ts-sdk/issues/207
 */
export function DeprecationBanner() {
    const [dismissed, setDismissed] = useState(false)

    if (dismissed) {
        return null
    }

    const onClick2: () => void = () => setDismissed(true)
    return <DeprecationBannerView NEW_UI_URL={NEW_UI_URL} onClick2={onClick2} />
}

import * as React from "react"

import "@/lib/utils"
import { TextareaView } from './TextareaView'

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => {
  return <TextareaView className={className} viewRef={ref} props={props} />
})
Textarea.displayName = "Textarea"

export { Textarea }

import * as React from "react"

import "@/lib/utils"
import { InputView } from './InputView'

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return <InputView type={type} className={className} viewRef={ref} props={props} />
  }
)
Input.displayName = "Input"

export { Input }

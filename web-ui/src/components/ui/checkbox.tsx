"use client"

import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import "lucide-react"

import "@/lib/utils"
import { CheckboxView } from './CheckboxView'

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(({ className, ...props }, ref) => {
  return <CheckboxView viewRef={ref} className={className} props={props} />
})
Checkbox.displayName = CheckboxPrimitive.Root.displayName

export { Checkbox }

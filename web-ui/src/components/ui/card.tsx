import * as React from "react"

import "@/lib/utils"
import { CardView } from './CardView'
import { CardHeaderView } from './CardHeaderView'
import { CardTitleView } from './CardTitleView'
import { CardDescriptionView } from './CardDescriptionView'
import { CardContentView } from './CardContentView'
import { CardFooterView } from './CardFooterView'

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return <CardView viewRef={ref} className={className} props={props} />
})
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return <CardHeaderView viewRef={ref} className={className} props={props} />
})
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return <CardTitleView viewRef={ref} className={className} props={props} />
})
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return <CardDescriptionView viewRef={ref} className={className} props={props} />
})
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return <CardContentView viewRef={ref} className={className} props={props} />
})
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return <CardFooterView viewRef={ref} className={className} props={props} />
})
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }

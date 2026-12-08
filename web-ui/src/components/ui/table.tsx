import * as React from "react"

import "@/lib/utils"
import { TableView } from './TableView'
import { TableHeaderView } from './TableHeaderView'
import { TableBodyView } from './TableBodyView'
import { TableFooterView } from './TableFooterView'
import { TableRowView } from './TableRowView'
import { TableHeadView } from './TableHeadView'
import { TableCellView } from './TableCellView'
import { TableCaptionView } from './TableCaptionView'

const Table = React.forwardRef<
  HTMLTableElement,
  React.HTMLAttributes<HTMLTableElement>
>(({ className, ...props }, ref) => {
  return <TableView viewRef={ref} className={className} props={props} />
})
Table.displayName = "Table"

const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => {
  return <TableHeaderView viewRef={ref} className={className} props={props} />
})
TableHeader.displayName = "TableHeader"

const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => {
  return <TableBodyView viewRef={ref} className={className} props={props} />
})
TableBody.displayName = "TableBody"

const TableFooter = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => {
  return <TableFooterView viewRef={ref} className={className} props={props} />
})
TableFooter.displayName = "TableFooter"

const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement>
>(({ className, ...props }, ref) => {
  return <TableRowView viewRef={ref} className={className} props={props} />
})
TableRow.displayName = "TableRow"

const TableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => {
  return <TableHeadView viewRef={ref} className={className} props={props} />
})
TableHead.displayName = "TableHead"

const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => {
  return <TableCellView viewRef={ref} className={className} props={props} />
})
TableCell.displayName = "TableCell"

const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.HTMLAttributes<HTMLTableCaptionElement>
>(({ className, ...props }, ref) => {
  return <TableCaptionView viewRef={ref} className={className} props={props} />
})
TableCaption.displayName = "TableCaption"

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}

import * as React from "react"
import { cn } from "@/lib/utils"

const Table = React.forwardRef<
  HTMLTableElement,
  React.HTMLAttributes<HTMLTableElement>
>(({ className, ...props }, ref) => (
  <div className="relative w-full overflow-auto rounded-lg border border-line">
    <table
      ref={ref}
      className={cn("w-full caption-bottom text-sm", className)}
      {...props}
    />
  </div>
))
Table.displayName = "Table"

const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead ref={ref} className={cn("[&_tr]:border-b", className)} {...props} />
))
TableHeader.displayName = "TableHeader"

const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tbody
    ref={ref}
    className={cn("[&_tr:last-child]:border-0", className)}
    {...props}
  />
))
TableBody.displayName = "TableBody"

const TableFooter = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tfoot
    ref={ref}
    className={cn("bg-primary-subtle font-medium text-primary", className)}
    {...props}
  />
))
TableFooter.displayName = "TableFooter"

const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement>
>(({ className, ...props }, ref) => (
  <tr
    ref={ref}
    className={cn(
      "border-b border-line-light transition-colors hover:bg-paper-dim data-[state=selected]:bg-primary-subtle",
      className
    )}
    {...props}
  />
))
TableRow.displayName = "TableRow"

const TableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <th
    ref={ref}
    className={cn(
      "h-10 px-3 text-left align-middle font-medium text-ink-muted text-xs uppercase tracking-wide [&:has([role=checkbox])]:pr-0",
      className
    )}
    {...props}
  />
))
TableHead.displayName = "TableHead"

const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <td
    ref={ref}
    className={cn("p-3 align-middle [&:has([role=checkbox])]:pr-0", className)}
    {...props}
  />
))
TableCell.displayName = "TableCell"

const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.HTMLAttributes<HTMLTableCaptionElement>
>(({ className, ...props }, ref) => (
  <caption
    ref={ref}
    className={cn("mt-4 text-sm text-ink-muted", className)}
    {...props}
  />
))
TableCaption.displayName = "TableCaption"

// Compact table variant for dense data
interface CompactTableProps extends React.HTMLAttributes<HTMLTableElement> {
  striped?: boolean
  hover?: boolean
  borderless?: boolean
}

const CompactTable = React.forwardRef<HTMLTableElement, CompactTableProps>(
  ({ className, striped = false, hover = true, borderless = false, ...props }, ref) => (
    <div className={cn(
      "relative w-full overflow-auto",
      !borderless && "rounded border border-line"
    )}>
      <table
        ref={ref}
        className={cn(
          "w-full caption-bottom text-sm",
          striped && "[&_tbody_tr:nth-child(odd)]:bg-paper-dim",
          hover && "[&_tbody_tr:hover]:bg-paper-hover",
          className
        )}
        {...props}
      />
    </div>
  )
)
CompactTable.displayName = "CompactTable"

const CompactTableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <th
    ref={ref}
    className={cn(
      "h-8 px-2 text-left align-middle font-semibold text-ink-muted text-xs uppercase tracking-wide border-b border-line [&:has([role=checkbox])]:pr-0",
      className
    )}
    {...props}
  />
))
CompactTableHead.displayName = "CompactTableHead"

const CompactTableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <td
    ref={ref}
    className={cn("p-2 align-middle border-b border-line-light [&:has([role=checkbox])]:pr-0", className)}
    {...props}
  />
))
CompactTableCell.displayName = "CompactTableCell"

// Data table with actions
interface DataTableProps<T> {
  data: T[]
  columns: {
    header: string
    accessor: keyof T | ((row: T) => React.ReactNode)
    className?: string
  }[]
  keyExtractor: (row: T) => string
  onRowClick?: (row: T) => void
  emptyMessage?: string
  compact?: boolean
}

function DataTable<T>({
  data,
  columns,
  keyExtractor,
  onRowClick,
  emptyMessage = "Aucune donnée disponible",
  compact = true,
}: DataTableProps<T>) {
  const TableComponent = compact ? CompactTable : Table
  const HeadComponent = compact ? CompactTableHead : TableHead
  const CellComponent = compact ? CompactTableCell : TableCell

  if (data.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-line p-8 text-center">
        <p className="text-ink-muted text-sm">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <TableComponent>
      <TableHeader>
        <TableRow>
          {columns.map((column, index) => (
            <HeadComponent key={index} className={column.className}>
              {column.header}
            </HeadComponent>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row) => (
          <TableRow
            key={keyExtractor(row)}
            className={onRowClick ? "cursor-pointer" : undefined}
            onClick={() => onRowClick?.(row)}
          >
            {columns.map((column, colIndex) => (
              <CellComponent key={colIndex} className={column.className}>
                {typeof column.accessor === "function"
                  ? column.accessor(row)
                  : row[column.accessor] as React.ReactNode}
              </CellComponent>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </TableComponent>
  )
}

// Session table for trainings/matches
interface SessionTableRow {
  id: string
  player: {
    name: string
    number?: number
    position?: string
  }
  status: "present" | "absent" | "excused" | "injured" | "late"
  stats?: Record<string, any>
  notes?: string
}

interface SessionTableProps {
  rows: SessionTableRow[]
  onStatusChange?: (id: string, status: string) => void
  onStatChange?: (id: string, stat: string, value: any) => void
  compact?: boolean
}

const SessionTable = ({
  rows,
  onStatusChange,
  onStatChange,
  compact = true,
}: SessionTableProps) => {
  const statusOptions = [
    { value: "present", label: "Présent", color: "success" },
    { value: "absent", label: "Absent", color: "danger" },
    { value: "excused", label: "Excusé", color: "info" },
    { value: "injured", label: "Blessé", color: "warning" },
    { value: "late", label: "En retard", color: "warning" },
  ]

  const statusColor = {
    present: "text-success",
    absent: "text-danger",
    excused: "text-info",
    injured: "text-warning",
    late: "text-warning",
  }

  return (
    <CompactTable>
      <TableHeader>
        <TableRow>
          <CompactTableHead className="w-[200px]">Joueur</CompactTableHead>
          <CompactTableHead className="w-[120px]">Statut</CompactTableHead>
          <CompactTableHead className="w-[100px]">Buts</CompactTableHead>
          <CompactTableHead className="w-[100px]">Tirs</CompactTableHead>
          <CompactTableHead className="w-[100px]">% réussite</CompactTableHead>
          <CompactTableHead>Notes</CompactTableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => {
          const shots = row.stats?.shots || 0
          const goals = row.stats?.goals || 0
          const percentage = shots > 0 ? Math.round((goals / shots) * 100) : 0

          return (
            <TableRow key={row.id}>
              <CompactTableCell>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                    {row.player.number || "?"}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{row.player.name}</div>
                    <div className="text-xs text-ink-muted">{row.player.position}</div>
                  </div>
                </div>
              </CompactTableCell>
              <CompactTableCell>
                <select
                  className={cn(
                    "w-full text-xs border border-line rounded px-2 py-1 bg-transparent",
                    statusColor[row.status]
                  )}
                  value={row.status}
                  onChange={(e) => onStatusChange?.(row.id, e.target.value)}
                >
                  {statusOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </CompactTableCell>
              <CompactTableCell>
                <input
                  type="number"
                  className="w-full text-xs border border-line rounded px-2 py-1 text-center"
                  value={row.stats?.goals || 0}
                  onChange={(e) => onStatChange?.(row.id, "goals", parseInt(e.target.value) || 0)}
                  min="0"
                />
              </CompactTableCell>
              <CompactTableCell>
                <input
                  type="number"
                  className="w-full text-xs border border-line rounded px-2 py-1 text-center"
                  value={row.stats?.shots || 0}
                  onChange={(e) => onStatChange?.(row.id, "shots", parseInt(e.target.value) || 0)}
                  min="0"
                />
              </CompactTableCell>
              <CompactTableCell>
                <div className="text-center font-medium">
                  {percentage}%
                </div>
              </CompactTableCell>
              <CompactTableCell>
                <input
                  type="text"
                  className="w-full text-xs border border-line rounded px-2 py-1"
                  placeholder="Ajouter une note..."
                  value={row.notes || ""}
                  onChange={(e) => onStatChange?.(row.id, "notes", e.target.value)}
                />
              </CompactTableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </CompactTable>
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
  CompactTable,
  CompactTableHead,
  CompactTableCell,
  DataTable,
  SessionTable,
}

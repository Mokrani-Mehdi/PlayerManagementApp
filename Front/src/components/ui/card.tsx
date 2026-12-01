import * as React from "react"
import { cn } from "@/lib/utils"

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-lg border border-line bg-paper text-ink shadow-sm transition-all hover:shadow-md",
      className
    )}
    {...props}
  />
))
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-4 pb-2", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-lg font-semibold leading-none tracking-tight text-ink-strong",
      className
    )}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-ink-muted", className)}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-4 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-4 pt-0", className)}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

// Compact card variant for dense layouts
interface CompactCardProps extends React.HTMLAttributes<HTMLDivElement> {
  clickable?: boolean
  elevated?: boolean
}

const CompactCard = React.forwardRef<HTMLDivElement, CompactCardProps>(
  ({ className, clickable = false, elevated = false, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-lg border border-line bg-paper p-3 transition-all",
        clickable && "cursor-pointer hover:border-primary hover:shadow-md active:scale-[0.995]",
        elevated && "shadow-sm hover:shadow-md",
        className
      )}
      {...props}
    />
  )
)
CompactCard.displayName = "CompactCard"

// Stat card for dashboard/metrics
interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  value: string | number
  change?: string
  trend?: "up" | "down" | "neutral"
  icon?: React.ReactNode
}

const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
  ({ className, title, value, change, trend, icon, ...props }, ref) => {
    const trendColor = {
      up: "text-success",
      down: "text-danger",
      neutral: "text-ink-muted",
    }[trend || "neutral"]

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-lg border border-line bg-paper p-3 transition-all hover:shadow-sm",
          className
        )}
        {...props}
      >
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-xs font-medium text-ink-muted uppercase tracking-wide">
              {title}
            </p>
            <div className="flex items-baseline gap-2">
              <p className="text-2xl font-bold text-ink-strong">{value}</p>
              {change && (
                <span className={cn("text-xs font-semibold", trendColor)}>
                  {trend === "up" ? "↗" : trend === "down" ? "↘" : "→"} {change}
                </span>
              )}
            </div>
          </div>
          {icon && (
            <div className="rounded-lg bg-primary-subtle p-2 text-primary">
              {icon}
            </div>
          )}
        </div>
      </div>
    )
  }
)
StatCard.displayName = "StatCard"

// Player card component (specific to player management)
interface PlayerCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string
  number?: number
  position?: string
  division?: string
  status?: "available" | "injured" | "suspended" | "absent"
  age?: number
  height?: number
  onClick?: () => void
}

const PlayerCard = React.forwardRef<HTMLDivElement, PlayerCardProps>(
  (
    {
      className,
      name,
      number,
      position,
      division,
      status = "available",
      age,
      height,
      onClick,
      ...props
    },
    ref
  ) => {
    const statusColor = {
      available: "bg-success",
      injured: "bg-danger",
      suspended: "bg-warning",
      absent: "bg-ink-muted",
    }[status]

    const initials = name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2)

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-lg border border-line bg-paper p-3 transition-all cursor-pointer hover:border-primary hover:shadow-md active:scale-[0.995]",
          className
        )}
        onClick={onClick}
        {...props}
      >
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm">
                {initials}
              </div>
              <div
                className={cn(
                  "absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-white",
                  statusColor
                )}
              />
            </div>
            <div>
              <h3 className="font-semibold text-ink-strong text-sm">{name}</h3>
              <p className="text-xs text-ink-muted">{position || "Position non définie"}</p>
            </div>
          </div>
          {number !== undefined && (
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">{number}</div>
              <div className="text-[10px] text-ink-faint uppercase tracking-wide">N°</div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between text-xs">
          {division && (
            <span className="px-2 py-1 rounded bg-primary-subtle text-primary font-medium">
              {division}
            </span>
          )}
          <div className="flex items-center gap-3 text-ink-muted">
            {age !== undefined && (
              <span className="flex items-center gap-1">
                <span className="text-[10px]">🎂</span>
                {age} ans
              </span>
            )}
            {height !== undefined && (
              <span className="flex items-center gap-1">
                <span className="text-[10px]">📏</span>
                {height}cm
              </span>
            )}
          </div>
        </div>
      </div>
    )
  }
)
PlayerCard.displayName = "PlayerCard"

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
  CompactCard,
  StatCard,
  PlayerCard,
}

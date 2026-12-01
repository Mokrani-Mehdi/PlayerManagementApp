import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { LoaderCircle } from "lucide-react"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-white shadow-sm hover:bg-primary-dark active:bg-primary-dark active:scale-[0.98]",
        destructive: "bg-danger text-white shadow-sm hover:bg-danger-dark active:bg-danger-dark active:scale-[0.98]",
        success: "bg-success text-white shadow-sm hover:bg-success-dark active:bg-success-dark active:scale-[0.98]",
        warning: "bg-warning text-white shadow-sm hover:bg-warning-dark active:bg-warning-dark active:scale-[0.98]",
        outline: "border border-line bg-transparent text-ink hover:bg-paper-dim hover:border-line-strong active:bg-paper-hover",
        secondary: "bg-paper-dim text-ink border border-line hover:bg-paper-hover hover:border-line-strong active:bg-paper-hover",
        ghost: "text-ink-muted hover:bg-paper-dim hover:text-ink active:bg-paper-hover",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        xs: "h-7 px-2 text-xs gap-1.5 rounded-md [&_svg]:size-3",
        sm: "h-8 px-3 text-sm gap-1.5 rounded-md [&_svg]:size-3.5",
        md: "h-9 px-4 text-sm gap-2 rounded-md",
        lg: "h-10 px-5 text-base gap-2.5 rounded-lg",
        xl: "h-11 px-6 text-base gap-2.5 rounded-lg",
        icon: {
          xs: "h-7 w-7 rounded-md [&_svg]:size-3.5",
          sm: "h-8 w-8 rounded-md [&_svg]:size-4",
          md: "h-9 w-9 rounded-md [&_svg]:size-4",
          lg: "h-10 w-10 rounded-lg [&_svg]:size-5",
          xl: "h-11 w-11 rounded-lg [&_svg]:size-5",
        },
      },
      fullWidth: {
        true: "w-full",
      },
      loading: {
        true: "relative text-transparent [&>*:not(.loader)]:opacity-0",
      },
    },
    compoundVariants: [
      {
        variant: ["outline", "secondary", "ghost"],
        className: "shadow-none",
      },
      {
        loading: true,
        className: "cursor-wait",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  icon?: React.ReactNode
  iconPosition?: "left" | "right"
  loading?: boolean
  children?: React.ReactNode
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size = "md",
      fullWidth,
      loading = false,
      asChild = false,
      icon,
      iconPosition = "left",
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button"

    const content = (
      <>
        {loading && (
          <div className="loader absolute inset-0 flex items-center justify-center">
            <LoaderCircle className="h-4 w-4 animate-spin" />
          </div>
        )}
        {icon && iconPosition === "left" && !loading && icon}
        {children && <span>{children}</span>}
        {icon && iconPosition === "right" && !loading && icon}
      </>
    )

    return (
      <Comp
        className={cn(
          buttonVariants({ variant, size, fullWidth, loading, className }),
          loading && "cursor-wait"
        )}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {content}
      </Comp>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }

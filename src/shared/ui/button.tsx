import { ButtonHTMLAttributes, forwardRef } from "react"
import { cn } from "@/lib/utils"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
  isLoading?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", isLoading, disabled, children, ...props }, ref) => {
    const variants = {
      primary: "bg-[rgb(var(--primary))] text-[rgb(var(--primary-foreground))] hover:opacity-90",
      secondary: "bg-[rgb(var(--secondary))] text-white hover:opacity-90",
      outline: "bg-transparent border-4 border-[rgb(var(--border))] text-[rgb(var(--foreground))] hover:bg-[rgb(var(--muted))]",
      ghost: "bg-transparent text-[rgb(var(--foreground))] hover:bg-[rgb(var(--muted))]",
    }
    
    const sizes = {
      sm: "px-5 py-2 text-[9px]",
      md: "px-7 py-3 text-[10px]",
      lg: "px-10 py-4 text-xs",
    }
    
    return (
      <button
        ref={ref}
        className={cn(
          "pixel-btn font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2",
          variants[variant],
          sizes[size],
          className
        )}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <span className="pixel-spinner w-4 h-4 border-2 border-current border-t-transparent rounded-full"></span>
        )}
        {children}
      </button>
    )
  }
)

Button.displayName = "Button"

import { ButtonHTMLAttributes, forwardRef } from "react"
import { cn } from "../lib/utils"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline"
  size?: "sm" | "md" | "lg"
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const variants = {
      primary: "bg-[rgb(var(--primary))] text-[rgb(var(--primary-foreground))] hover:opacity-90",
      secondary: "bg-[rgb(var(--secondary))] text-white hover:opacity-90",
      outline: "bg-transparent border-4 border-[rgb(var(--border))] text-[rgb(var(--foreground))]",
    }
    
    const sizes = {
      sm: "px-4 py-2 text-xs",
      md: "px-6 py-3 text-sm",
      lg: "px-8 py-4 text-base",
    }
    
    return (
      <button
        ref={ref}
        className={cn(
          "pixel-btn font-bold transition-all",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    )
  }
)

Button.displayName = "Button"

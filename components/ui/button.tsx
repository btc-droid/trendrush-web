import * as React from "react"
import { clsx } from "clsx"

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "secondary" | "destructive" | "outline"
}

export function Button({
  className,
  variant = "default",
  ...props
}: ButtonProps) {
  const variants = {
    default: "bg-black text-white hover:bg-opacity-80",
    secondary: "bg-gray-200 text-black hover:bg-gray-300",
    destructive: "bg-red-600 text-white hover:bg-red-700",
    outline: "border border-black text-black hover:bg-gray-100"
  }

  return (
    <button
      className={clsx(
        "px-4 py-2 rounded-md transition",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}
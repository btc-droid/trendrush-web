import * as React from "react"
import { clsx } from "clsx"

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={clsx(
          "border rounded-md px-3 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-black",
          className
        )}
        {...props}
      />
    )
  }
)

Input.displayName = "Input"
"use client"

import { forwardRef, useCallback, useEffect, useRef, useState, useTransition } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

interface SubmitButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean
  loadingText?: string
  children: React.ReactNode
}

export const SubmitButton = forwardRef<HTMLButtonElement, SubmitButtonProps>(
  ({ isLoading, loadingText, children, className, disabled, ...props }, ref) => {
    return (
      <Button
        ref={ref}
        type="submit"
        disabled={isLoading || disabled}
        className={cn(className)}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {loadingText || "Guardando..."}
          </>
        ) : (
          children
        )}
      </Button>
    )
  }
)
SubmitButton.displayName = "SubmitButton"

interface ConfirmButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  confirmText?: string
  onConfirm: () => void | Promise<void>
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  children: React.ReactNode
}

export function ConfirmButton({
  confirmText = "¿Confirmar?",
  onConfirm,
  variant = "default",
  children,
  className,
  ...props
}: ConfirmButtonProps) {
  const [isConfirming, setIsConfirming] = useState(false)
  const [isPending, startTransition] = useTransition()
  const resetTimeout = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    return () => clearTimeout(resetTimeout.current)
  }, [])

  const handleClick = useCallback(() => {
    if (isConfirming) {
      startTransition(async () => {
        await onConfirm()
        setIsConfirming(false)
      })
    } else {
      setIsConfirming(true)
      clearTimeout(resetTimeout.current)
      resetTimeout.current = setTimeout(() => setIsConfirming(false), 3000)
    }
  }, [isConfirming, onConfirm])

  return (
    <Button
      type="button"
      variant={isConfirming ? "destructive" : variant}
      disabled={isPending}
      onClick={handleClick}
      className={cn(className)}
      {...props}
    >
      {isPending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : null}
      {isConfirming ? confirmText : children}
    </Button>
  )
}

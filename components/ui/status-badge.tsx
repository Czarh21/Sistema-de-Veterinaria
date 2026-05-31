"use client"

import { forwardRef } from "react"
import { cn } from "@/lib/utils"
import { AlertCircle, CheckCircle, XCircle, Info, Loader2 } from "lucide-react"

interface StatusBadgeProps {
  status: "success" | "warning" | "error" | "info" | "pending"
  children: React.ReactNode
  className?: string
}

const statusConfig = {
  success: {
    icon: CheckCircle,
    className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  },
  warning: {
    icon: AlertCircle,
    className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  },
  error: {
    icon: XCircle,
    className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  },
  info: {
    icon: Info,
    className: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  },
  pending: {
    icon: Loader2,
    className: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400",
  },
}

export const StatusBadge = forwardRef<HTMLSpanElement, StatusBadgeProps>(
  ({ status, children, className }, ref) => {
    const config = statusConfig[status]
    const Icon = config.icon

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
          config.className,
          className
        )}
      >
        <Icon className={cn("h-3 w-3", status === "pending" && "animate-spin")} />
        {children}
      </span>
    )
  }
)
StatusBadge.displayName = "StatusBadge"

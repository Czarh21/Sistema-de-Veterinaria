"use client"

import { cn } from "@/lib/utils"
import { FileQuestion, SearchX, AlertTriangle, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EmptyStateProps {
  icon?: React.ElementType
  title: string
  description?: string
  action?: {
    label: string
    onClick?: () => void
    href?: string
  }
  variant?: "default" | "search" | "error"
  className?: string
}

const variantConfig = {
  default: {
    icon: FileQuestion,
    iconClassName: "text-muted-foreground",
  },
  search: {
    icon: SearchX,
    iconClassName: "text-muted-foreground",
  },
  error: {
    icon: AlertTriangle,
    iconClassName: "text-destructive",
  },
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  variant = "default",
  className,
}: EmptyStateProps) {
  const config = variantConfig[variant]
  const Icon = icon || config.icon

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center",
        className
      )}
    >
      <div className={cn("mb-4 rounded-full bg-muted p-3", config.iconClassName)}>
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mb-1 font-semibold text-foreground">{title}</h3>
      {description && (
        <p className="mb-4 max-w-sm text-sm text-muted-foreground">{description}</p>
      )}
      {action && (
        action.href ? (
          <Button asChild>
            <a href={action.href}>{action.label}</a>
          </Button>
        ) : (
          <Button onClick={action.onClick}>{action.label}</Button>
        )
      )}
    </div>
  )
}

interface ErrorStateProps {
  title?: string
  description?: string
  onRetry?: () => void
  className?: string
}

export function ErrorState({
  title = "Ha ocurrido un error",
  description = "No se pudieron cargar los datos. Por favor, intenta de nuevo.",
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-destructive/20 bg-destructive/5 p-8 text-center",
        className
      )}
    >
      <div className="mb-4 rounded-full bg-destructive/10 p-3">
        <AlertTriangle className="h-6 w-6 text-destructive" />
      </div>
      <h3 className="mb-1 font-semibold text-foreground">{title}</h3>
      <p className="mb-4 max-w-sm text-sm text-muted-foreground">{description}</p>
      {onRetry && (
        <Button variant="outline" onClick={onRetry}>
          <RefreshCw className="mr-2 h-4 w-4" />
          Reintentar
        </Button>
      )}
    </div>
  )
}

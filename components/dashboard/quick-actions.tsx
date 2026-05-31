"use client"

import Link from "next/link"
import {
  UserPlus,
  Calendar,
  Search,
  UserCog,
  FileText,
  Scissors,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const quickActions = [
  {
    title: "Registrar Paciente",
    description: "Nuevo paciente",
    href: "/patients/new",
    icon: UserPlus,
    variant: "default" as const,
  },
  {
    title: "Nueva Cita",
    description: "Agendar cita",
    href: "/appointments",
    icon: Calendar,
    variant: "outline" as const,
  },
  {
    title: "Buscar Paciente",
    description: "Expedientes",
    href: "/patients",
    icon: Search,
    variant: "outline" as const,
  },
  {
    title: "Alta Médico",
    description: "Nuevo usuario",
    href: "/users",
    icon: UserCog,
    variant: "outline" as const,
  },
  {
    title: "Documentos",
    description: "Presupuestos",
    href: "/documents",
    icon: FileText,
    variant: "outline" as const,
  },
  {
    title: "Estética",
    description: "Nueva bitácora",
    href: "/grooming",
    icon: Scissors,
    variant: "outline" as const,
  },
]

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Acciones Rápidas</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {quickActions.map((action) => (
              <Button
                key={action.href}
                asChild
                variant={action.variant}
                className="h-auto w-full flex-col gap-2 py-4"
              >
                <Link href={action.href}>
                  <action.icon className="h-5 w-5" aria-hidden="true" />
                  <span className="text-center">
                    <span className="block text-xs font-medium">{action.title}</span>
                    <span className="block text-xs text-muted-foreground">{action.description}</span>
                  </span>
                </Link>
              </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

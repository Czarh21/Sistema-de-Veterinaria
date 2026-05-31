"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  ClipboardList,
  Stethoscope,
  Syringe,
  Scissors,
  Paperclip,
  History,
  Wrench,
  HeartPulse,
} from "lucide-react"

interface PatientSidebarProps {
  patientId: string
}

const menuItems = [
  {
    label: "Resumen",
    href: "",
    icon: ClipboardList,
    description: "Vista general del expediente",
  },
  {
    label: "Historial Clínico",
    href: "/history",
    icon: History,
    description: "Historial completo de atenciones",
  },
  {
    label: "Consultas",
    href: "/consultations",
    icon: Stethoscope,
    description: "Consultas médicas",
  },
  {
    label: "Carnet",
    href: "/carnet",
    icon: Syringe,
    description: "Vacunas y desparasitaciones",
  },
  {
    label: "Otros Servicios",
    href: "/services",
    icon: Wrench,
    description: "Servicios adicionales",
  },
  {
    label: "Cirugía",
    href: "/surgery",
    icon: HeartPulse,
    description: "Procedimientos quirúrgicos",
  },
  {
    label: "Estética",
    href: "/grooming",
    icon: Scissors,
    description: "Servicios de estética",
  },
  {
    label: "Archivos Adjuntos",
    href: "/documents",
    icon: Paperclip,
    description: "Documentos y archivos",
  },
]

export function PatientSidebar({ patientId }: PatientSidebarProps) {
  const pathname = usePathname()
  const basePath = `/patients/${patientId}`

  return (
    <nav 
      className="w-full shrink-0 lg:w-56"
      aria-label="Navegación del expediente"
    >
      <div className="rounded-lg border border-border bg-card p-2">
        <p className="mb-2 px-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Expediente
        </p>
        <ul className="space-y-1" role="list">
          {menuItems.map((item) => {
            const href = `${basePath}${item.href}`
            const isActive = pathname === href || 
              (item.href === "" && pathname === basePath)

            return (
              <li key={item.href || "summary"}>
                <Link
                  href={href}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-muted"
                  )}
                  aria-current={isActive ? "page" : undefined}
                  title={item.description}
                >
                  <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}

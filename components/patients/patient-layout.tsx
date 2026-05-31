"use client"

import { useParams } from "next/navigation"
import { MainLayout } from "@/components/layout"
import { PatientHeader } from "./patient-header"
import { PatientSidebar } from "./patient-sidebar"
import { PatientProfileSkeleton } from "@/components/ui/skeletons"
import { ErrorState } from "@/components/ui/empty-state"
import { mockPatients } from "@/lib/mock-data"

interface PatientLayoutProps {
  children: React.ReactNode
  patientId?: string
}

export function PatientLayout({ children, patientId }: PatientLayoutProps) {
  const params = useParams()
  const id = patientId || (params.id as string)
  const patient = mockPatients.find((p) => p.id === id)

  if (!patient) {
    return (
      <MainLayout>
        <ErrorState
          title="Paciente no encontrado"
          description="El paciente que buscas no existe o ha sido eliminado."
        />
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <PatientHeader patient={patient} />

        <div className="flex flex-col gap-6 lg:flex-row">
          <PatientSidebar patientId={id} />

          <div className="flex-1 min-w-0">
            {children}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

export { PatientProfileSkeleton }

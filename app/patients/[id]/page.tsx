"use client"

import { use } from "react"
import { notFound } from "next/navigation"
import { MainLayout } from "@/components/layout"
import { PatientHeader } from "@/components/patients/patient-header"
import { PatientSidebar } from "@/components/patients/patient-sidebar"
import { mockPatients, mockConsultations, mockVaccines, mockDewormings } from "@/lib/mock-data"

interface PatientProfilePageProps {
  params: Promise<{ id: string }>
}

export default function PatientProfilePage({ params }: PatientProfilePageProps) {
  const { id } = use(params)
  const patient = mockPatients.find((p) => p.id === id)

  if (!patient) {
    notFound()
  }

  const consultations = mockConsultations.filter((c) => c.patientId === id)
  const vaccines = mockVaccines.filter((v) => v.patientId === id)
  const dewormings = mockDewormings.filter((d) => d.patientId === id)

  return (
    <MainLayout>
      <div className="space-y-6">
        <PatientHeader patient={patient} />

        <div className="flex flex-col gap-6 lg:flex-row">
          <PatientSidebar patientId={id} />

          <div className="flex-1">
            <div className="rounded-lg border border-border bg-card p-6">
              <h2 className="mb-4 text-xl font-semibold">Resumen del Expediente</h2>

              <div className="grid gap-6 md:grid-cols-3">
                <div className="rounded-lg bg-muted/50 p-4">
                  <p className="text-sm text-muted-foreground">Total Consultas</p>
                  <p className="text-2xl font-bold text-foreground">{consultations.length}</p>
                </div>
                <div className="rounded-lg bg-muted/50 p-4">
                  <p className="text-sm text-muted-foreground">Vacunas Aplicadas</p>
                  <p className="text-2xl font-bold text-foreground">{vaccines.length}</p>
                </div>
                <div className="rounded-lg bg-muted/50 p-4">
                  <p className="text-sm text-muted-foreground">Desparasitaciones</p>
                  <p className="text-2xl font-bold text-foreground">{dewormings.length}</p>
                </div>
              </div>

              {consultations.length > 0 && (
                <div className="mt-6">
                  <h3 className="mb-3 font-medium text-foreground">Última Consulta</h3>
                  <div className="rounded-lg border border-border p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{consultations[0].consultationReason}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(consultations[0].date).toLocaleDateString("es-MX", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </p>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {consultations[0].veterinarianName}
                      </p>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Diagnóstico: {consultations[0].diagnosis.finalDiagnosis}
                    </p>
                  </div>
                </div>
              )}

              {vaccines.length > 0 && (
                <div className="mt-6">
                  <h3 className="mb-3 font-medium text-foreground">Próxima Vacuna</h3>
                  <div className="rounded-lg border border-border p-4">
                    <p className="font-medium">{vaccines[0].nextVaccine}</p>
                    <p className="text-sm text-muted-foreground">
                      Fecha aproximada: {new Date(vaccines[0].nextVaccineDate).toLocaleDateString("es-MX")}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

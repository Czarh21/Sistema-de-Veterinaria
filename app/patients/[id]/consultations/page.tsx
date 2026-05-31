"use client"

import { use } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { MainLayout } from "@/components/layout"
import { PatientHeader } from "@/components/patients/patient-header"
import { PatientSidebar } from "@/components/patients/patient-sidebar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { mockPatients, mockConsultations } from "@/lib/mock-data"
import { Plus, FileText, Edit, Paperclip, MessageSquare } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

interface ConsultationsPageProps {
  params: Promise<{ id: string }>
}

export default function ConsultationsPage({ params }: ConsultationsPageProps) {
  const { id } = use(params)
  const patient = mockPatients.find((p) => p.id === id)

  if (!patient) {
    notFound()
  }

  const consultations = mockConsultations
    .filter((c) => c.patientId === id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <MainLayout>
      <div className="space-y-6">
        <PatientHeader patient={patient} />

        <div className="flex flex-col gap-6 lg:flex-row">
          <PatientSidebar patientId={id} />

          <div className="flex-1">
            <div className="rounded-lg border border-border bg-card">
              <div className="flex items-center justify-between border-b border-border p-4">
                <h2 className="text-xl font-semibold">Consultas</h2>
                  <Button asChild>
                    <Link href={`/patients/${id}/consultations/new`}>
                    <Plus className="mr-2 h-4 w-4" />
                    Nueva Consulta
                    </Link>
                  </Button>
              </div>

              <div className="p-4">
                {consultations.length === 0 ? (
                  <div className="py-12 text-center">
                    <p className="text-muted-foreground">
                      No hay consultas registradas
                    </p>
                      <Button asChild variant="outline" className="mt-4">
                        <Link href={`/patients/${id}/consultations/new`}>
                        Registrar primera consulta
                        </Link>
                      </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {consultations.map((consultation) => (
                      <div
                        key={consultation.id}
                        className="rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
                      >
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Badge variant="secondary">
                                {consultation.serviceType}
                              </Badge>
                              {consultation.files.length > 0 && (
                                <Badge variant="outline">
                                  <Paperclip className="mr-1 h-3 w-3" />
                                  {consultation.files.length}
                                </Badge>
                              )}
                            </div>
                            <p className="font-medium">
                              {consultation.consultationReason}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Diagnóstico: {consultation.diagnosis.finalDiagnosis}
                            </p>
                            <div className="flex gap-4 text-xs text-muted-foreground">
                              <span>
                                {format(new Date(consultation.date), "dd MMMM yyyy, HH:mm", {
                                  locale: es,
                                })}
                              </span>
                              <span>{consultation.veterinarianName}</span>
                            </div>
                          </div>

                          <div className="flex gap-2">
                              <Button asChild variant="outline" size="sm">
                                <Link href={`/patients/${id}/consultations/${consultation.id}`}>
                                <FileText className="mr-1 h-4 w-4" />
                                Ver detalle
                                </Link>
                              </Button>
                              <Button variant="ghost" size="sm" disabled title="Edición disponible próximamente">
                                <Edit className="h-4 w-4" />
                                <span className="sr-only">Editar consulta</span>
                              </Button>
                              <Button variant="ghost" size="sm" disabled title="Seguimiento disponible próximamente">
                                <MessageSquare className="h-4 w-4" />
                                <span className="sr-only">Crear seguimiento</span>
                              </Button>
                          </div>
                        </div>

                        {consultation.treatments.length > 0 && (
                          <div className="mt-3 border-t border-border pt-3">
                            <p className="text-xs font-medium text-muted-foreground">
                              Tratamientos:
                            </p>
                            <div className="mt-1 flex flex-wrap gap-1">
                              {consultation.treatments.map((treatment) => (
                                <Badge key={treatment.id} variant="outline" className="text-xs">
                                  {treatment.medication}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

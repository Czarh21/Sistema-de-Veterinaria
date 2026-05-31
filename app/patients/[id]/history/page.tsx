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
import { ArrowRight, FileText, Paperclip } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

interface HistoryPageProps {
  params: Promise<{ id: string }>
}

export default function HistoryPage({ params }: HistoryPageProps) {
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
              <div className="border-b border-border p-4">
                <h2 className="text-xl font-semibold">Historial Clínico</h2>
                <p className="text-sm text-muted-foreground">
                  Registro cronológico de todas las consultas
                </p>
              </div>

              <div className="p-4">
                {consultations.length === 0 ? (
                  <div className="py-12 text-center">
                    <p className="text-muted-foreground">
                      No hay historial clínico registrado
                    </p>
                  </div>
                ) : (
                  <div className="relative">
                    {/* Línea de tiempo */}
                    <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />

                    <div className="space-y-6">
                      {consultations.map((consultation) => (
                        <div key={consultation.id} className="relative pl-10">
                          {/* Punto en la línea de tiempo */}
                          <div className="absolute left-2 top-2 h-5 w-5 rounded-full border-2 border-primary bg-card" />

                          <div className="rounded-lg border border-border p-4 transition-colors hover:bg-muted/50">
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                              <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold">
                                    {format(new Date(consultation.date), "dd MMMM yyyy", {
                                      locale: es,
                                    })}
                                  </span>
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

                                <p className="text-sm text-muted-foreground">
                                  Atendió: {consultation.veterinarianName}
                                </p>

                                <div className="space-y-1">
                                  <p>
                                    <span className="font-medium">Motivo:</span>{" "}
                                    {consultation.consultationReason}
                                  </p>
                                  <p>
                                    <span className="font-medium">Diagnóstico:</span>{" "}
                                    {consultation.diagnosis.finalDiagnosis}
                                  </p>
                                </div>

                                {consultation.treatments.length > 0 && (
                                  <div>
                                    <span className="text-sm font-medium">Tratamiento:</span>
                                    <div className="mt-1 flex flex-wrap gap-1">
                                      {consultation.treatments.map((t) => (
                                        <Badge key={t.id} variant="outline" className="text-xs">
                                          {t.medication} - {t.dose}
                                        </Badge>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>

                              <Link
                                href={`/patients/${id}/consultations/${consultation.id}`}
                              >
                                <Button variant="outline" size="sm">
                                  <FileText className="mr-1 h-4 w-4" />
                                  Ver detalle
                                  <ArrowRight className="ml-1 h-4 w-4" />
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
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

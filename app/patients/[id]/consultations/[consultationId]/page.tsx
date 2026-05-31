"use client"

import { use } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { MainLayout } from "@/components/layout"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { mockPatients, mockConsultations, mockFollowUps } from "@/lib/mock-data"
import { 
  ArrowLeft, 
  Edit, 
  Printer, 
  Download, 
  MessageSquare, 
  Paperclip,
  Thermometer,
  Heart,
  Activity
} from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

interface ConsultationDetailPageProps {
  params: Promise<{ id: string; consultationId: string }>
}

export default function ConsultationDetailPage({ params }: ConsultationDetailPageProps) {
  const { id, consultationId } = use(params)
  const patient = mockPatients.find((p) => p.id === id)
  const consultation = mockConsultations.find((c) => c.id === consultationId)

  if (!patient || !consultation) {
    notFound()
  }

  const followUps = mockFollowUps.filter((f) => f.consultationId === consultationId)

  return (
    <MainLayout>
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
              <Button asChild variant="ghost" size="icon">
                <Link href={`/patients/${id}/consultations`} aria-label="Volver a consultas">
                <ArrowLeft className="h-5 w-5" />
                </Link>
              </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Detalle de Consulta</h1>
              <p className="text-muted-foreground">
                {patient.name} - {format(new Date(consultation.date), "dd MMMM yyyy, HH:mm", { locale: es })}
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Printer className="mr-1 h-4 w-4" />
              Imprimir
            </Button>
            <Button variant="outline" size="sm">
              <Download className="mr-1 h-4 w-4" />
              PDF
            </Button>
              <Button variant="outline" size="sm" disabled title="Edición disponible próximamente">
                <Edit className="mr-1 h-4 w-4" />
                Editar
              </Button>
              <Button size="sm" disabled title="Seguimiento disponible próximamente">
                <MessageSquare className="mr-1 h-4 w-4" />
                Seguimiento
              </Button>
          </div>
        </div>

        {/* Información general */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Información de la Consulta</CardTitle>
              <Badge>{consultation.serviceType}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">Médico</p>
                <p className="font-medium">{consultation.veterinarianName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Fecha y Hora</p>
                <p className="font-medium">
                  {format(new Date(consultation.date), "dd MMMM yyyy, HH:mm", { locale: es })}
                </p>
              </div>
            </div>

            <Separator />

            <div>
              <p className="text-sm font-medium text-muted-foreground">Motivo de Consulta</p>
              <p className="mt-1">{consultation.consultationReason}</p>
            </div>

            {consultation.clinicalHistory && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Antecedentes Clínicos</p>
                <p className="mt-1">{consultation.clinicalHistory}</p>
              </div>
            )}

            {consultation.anamnesis && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Anamnesis</p>
                <p className="mt-1">{consultation.anamnesis}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Constantes fisiológicas */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Constantes Fisiológicas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
              <div className="rounded-lg bg-muted/50 p-3 text-center">
                <p className="text-xs text-muted-foreground">Peso</p>
                <p className="text-lg font-bold">{consultation.vitalSigns.weight} kg</p>
              </div>
              <div className="rounded-lg bg-muted/50 p-3 text-center">
                <Thermometer className="mx-auto h-4 w-4 text-muted-foreground" />
                <p className="text-xs text-muted-foreground">Temperatura</p>
                <p className="text-lg font-bold">{consultation.vitalSigns.temperature}°C</p>
              </div>
              <div className="rounded-lg bg-muted/50 p-3 text-center">
                <Heart className="mx-auto h-4 w-4 text-muted-foreground" />
                <p className="text-xs text-muted-foreground">FC</p>
                <p className="text-lg font-bold">{consultation.vitalSigns.heartRate} bpm</p>
              </div>
              <div className="rounded-lg bg-muted/50 p-3 text-center">
                <p className="text-xs text-muted-foreground">FR</p>
                <p className="text-lg font-bold">{consultation.vitalSigns.respiratoryRate} rpm</p>
              </div>
              <div className="rounded-lg bg-muted/50 p-3 text-center">
                <p className="text-xs text-muted-foreground">Condición</p>
                <p className="text-lg font-bold">{consultation.vitalSigns.bodyCondition}</p>
              </div>
            </div>

            <Separator className="my-4" />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <p className="text-xs text-muted-foreground">Estado Mental</p>
                <p className="text-sm">{consultation.vitalSigns.mentalState}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Mucosas</p>
                <p className="text-sm">{consultation.vitalSigns.mucous}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Pulso</p>
                <p className="text-sm">{consultation.vitalSigns.pulse}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">TLC</p>
                <p className="text-sm">{consultation.vitalSigns.capillaryRefillTime}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Deshidratación</p>
                <p className="text-sm">{consultation.vitalSigns.dehydrationPercentage}%</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Linfonodos</p>
                <p className="text-sm">{consultation.vitalSigns.lymphNodes}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Palpación Abdominal</p>
                <p className="text-sm">{consultation.vitalSigns.abdominalPalpation}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Piel y Pelaje</p>
                <p className="text-sm">{consultation.vitalSigns.skinAndCoat}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Diagnóstico */}
        <Card>
          <CardHeader>
            <CardTitle>Diagnóstico</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {consultation.diagnosis.problemList && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Lista de Problemas</p>
                <p className="mt-1">{consultation.diagnosis.problemList}</p>
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Diagnóstico Presuntivo</p>
                <p className="mt-1">{consultation.diagnosis.presumptiveDiagnosis}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Diagnóstico Final</p>
                <p className="mt-1 font-medium text-primary">{consultation.diagnosis.finalDiagnosis}</p>
              </div>
            </div>
            {consultation.diagnosis.suggestedLabTests && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pruebas Sugeridas</p>
                <p className="mt-1">{consultation.diagnosis.suggestedLabTests}</p>
              </div>
            )}
            {consultation.diagnosis.medicalNotes && (
              <div>
                <p className="text-sm font-medium text-muted-foreground">Notas Médicas</p>
                <p className="mt-1">{consultation.diagnosis.medicalNotes}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tratamiento */}
        {consultation.treatments.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Tratamiento Aplicado</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border text-left">
                      <th className="pb-2 text-sm font-medium text-muted-foreground">Medicamento</th>
                      <th className="pb-2 text-sm font-medium text-muted-foreground">Dosis</th>
                      <th className="pb-2 text-sm font-medium text-muted-foreground">Vía</th>
                      <th className="pb-2 text-sm font-medium text-muted-foreground">Frecuencia</th>
                      <th className="pb-2 text-sm font-medium text-muted-foreground">Duración</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {consultation.treatments.map((treatment) => (
                      <tr key={treatment.id}>
                        <td className="py-2 font-medium">{treatment.medication}</td>
                        <td className="py-2">{treatment.dose}</td>
                        <td className="py-2">{treatment.route}</td>
                        <td className="py-2">{treatment.frequency}</td>
                        <td className="py-2">{treatment.duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Receta */}
        {consultation.prescriptions.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Receta</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {consultation.prescriptions.map((prescription) => (
                  <div key={prescription.id} className="rounded-lg border border-border p-3">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">{prescription.medication}</p>
                      <Badge variant="outline">{prescription.presentation}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {prescription.dose} - {prescription.frequency} - {prescription.duration}
                    </p>
                    {prescription.specialInstructions && (
                      <p className="mt-1 text-sm text-accent">
                        {prescription.specialInstructions}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Archivos adjuntos */}
        {consultation.files.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Paperclip className="h-5 w-5" />
                Archivos Adjuntos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {consultation.files.map((file) => (
                  <div key={file.id} className="rounded-lg border border-border p-3">
                    <div className="aspect-video rounded bg-muted flex items-center justify-center">
                      <Paperclip className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <p className="mt-2 text-sm font-medium truncate">{file.fileName}</p>
                    <p className="text-xs text-muted-foreground">{file.description}</p>
                    <p className="text-xs text-muted-foreground">
                      {format(new Date(file.uploadedAt), "dd/MM/yyyy")} - {file.uploadedBy}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Seguimientos */}
        {followUps.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Seguimientos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {followUps.map((followUp) => (
                  <div key={followUp.id} className="rounded-lg border border-border p-4">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">
                        {format(new Date(followUp.date), "dd MMMM yyyy", { locale: es })}
                      </p>
                      <p className="text-sm text-muted-foreground">{followUp.veterinarianName}</p>
                    </div>
                    <Separator className="my-2" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Evolución</p>
                      <p className="mt-1">{followUp.evolution}</p>
                    </div>
                    {followUp.observations && (
                      <div className="mt-2">
                        <p className="text-sm font-medium text-muted-foreground">Observaciones</p>
                        <p className="mt-1">{followUp.observations}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Observaciones */}
        {consultation.observations && (
          <Card>
            <CardHeader>
              <CardTitle>Observaciones</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{consultation.observations}</p>
            </CardContent>
          </Card>
        )}
      </div>
    </MainLayout>
  )
}

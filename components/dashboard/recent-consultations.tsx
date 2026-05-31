"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { mockConsultations, mockPatients } from "@/lib/mock-data"
import { FileText, ArrowRight, Paperclip, Download } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { useMemo } from "react"
import { truncateText } from "@/lib/formatters"

export function RecentConsultations() {
  const recentConsultations = useMemo(() => {
    return [...mockConsultations]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5)
  }, [])

  const patientsMap = useMemo(() => {
    return new Map(mockPatients.map(p => [p.id, p]))
  }, [])

  const getPatient = (patientId: string) => patientsMap.get(patientId)

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Bitácora de Consultas Recientes</CardTitle>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="mr-1 h-4 w-4" aria-hidden="true" />
            Exportar PDF
          </Button>
            <Button asChild variant="ghost" size="sm">
              <Link href="/consultations">
              Ver todas <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto" role="region" aria-label="Tabla de consultas recientes">
          <table className="w-full" aria-describedby="consultations-caption">
            <caption id="consultations-caption" className="sr-only">
              Listado de las últimas 5 consultas realizadas
            </caption>
            <thead>
              <tr className="border-b border-border text-left">
                <th scope="col" className="pb-3 text-sm font-medium text-muted-foreground">Fecha</th>
                <th scope="col" className="pb-3 text-sm font-medium text-muted-foreground">Paciente</th>
                <th scope="col" className="pb-3 text-sm font-medium text-muted-foreground">Médico</th>
                <th scope="col" className="pb-3 text-sm font-medium text-muted-foreground">Motivo</th>
                <th scope="col" className="pb-3 text-sm font-medium text-muted-foreground">Diagnóstico</th>
                <th scope="col" className="pb-3 text-sm font-medium text-muted-foreground">
                  <span className="sr-only">Adjuntos</span>
                </th>
                <th scope="col" className="pb-3 text-sm font-medium text-muted-foreground">
                  <span className="sr-only">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recentConsultations.map((consultation) => {
                const patient = getPatient(consultation.patientId)
                return (
                  <tr key={consultation.id} className="hover:bg-muted/50">
                    <td className="py-3 text-sm">
                      <time dateTime={consultation.date}>
                        {format(new Date(consultation.date), "dd MMM yyyy", { locale: es })}
                      </time>
                    </td>
                    <td className="py-3">
                      <Link
                        href={`/patients/${consultation.patientId}`}
                        className="font-medium text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                      >
                        {patient?.name || "Desconocido"}
                      </Link>
                    </td>
                    <td className="py-3 text-sm text-muted-foreground">
                      {consultation.veterinarianName.split(" ").slice(0, 2).join(" ")}
                    </td>
                    <td className="py-3 text-sm">{consultation.consultationReason}</td>
                    <td className="py-3 text-sm">
                      <Badge 
                        variant="secondary" 
                        className="font-normal"
                        title={consultation.diagnosis.finalDiagnosis}
                      >
                        {truncateText(consultation.diagnosis.finalDiagnosis, 30)}
                      </Badge>
                    </td>
                    <td className="py-3">
                      {consultation.files.length > 0 && (
                        <span title={`${consultation.files.length} archivo(s) adjunto(s)`}>
                          <Paperclip className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                          <span className="sr-only">{consultation.files.length} archivo(s)</span>
                        </span>
                      )}
                    </td>
                    <td className="py-3">
                        <Button asChild variant="ghost" size="sm">
                          <Link href={`/patients/${consultation.patientId}/consultations/${consultation.id}`}>
                          <FileText className="mr-1 h-4 w-4" aria-hidden="true" />
                          Ver
                          <span className="sr-only">consulta de {patient?.name}</span>
                          </Link>
                        </Button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}

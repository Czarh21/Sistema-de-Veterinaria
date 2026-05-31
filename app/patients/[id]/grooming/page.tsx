"use client"

import { use, useState } from "react"
import { notFound } from "next/navigation"
import { MainLayout } from "@/components/layout"
import { PatientHeader } from "@/components/patients/patient-header"
import { PatientSidebar } from "@/components/patients/patient-sidebar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { mockPatients, mockGroomingServices } from "@/lib/mock-data"
import { Plus, Scissors, Upload } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

interface GroomingPageProps {
  params: Promise<{ id: string }>
}

const serviceTypeLabels = {
  baño: "Baño",
  baño_estetica: "Baño y Estética",
  limpieza_dental: "Limpieza Dental",
}

export default function PatientGroomingPage({ params }: GroomingPageProps) {
  const { id } = use(params)
  const patient = mockPatients.find((p) => p.id === id)

  if (!patient) {
    notFound()
  }

  const groomingServices = mockGroomingServices
    .filter((g) => g.patientId === id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const [dialogOpen, setDialogOpen] = useState(false)

  return (
    <MainLayout>
      <div className="space-y-6">
        <PatientHeader patient={patient} />

        <div className="flex flex-col gap-6 lg:flex-row">
          <PatientSidebar patientId={id} />

          <div className="flex-1">
            <div className="rounded-lg border border-border bg-card">
              <div className="flex items-center justify-between border-b border-border p-4">
                <div>
                  <h2 className="text-xl font-semibold">Estética</h2>
                  <p className="text-sm text-muted-foreground">
                    Servicios de baño y estética
                  </p>
                </div>
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      Nuevo Servicio
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Registrar Servicio de Estética</DialogTitle>
                    </DialogHeader>
                    <form className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="serviceType">Tipo de Servicio *</Label>
                          <Select required>
                            <SelectTrigger id="serviceType">
                              <SelectValue placeholder="Seleccionar servicio" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="baño">Baño</SelectItem>
                              <SelectItem value="baño_estetica">Baño y Estética</SelectItem>
                              <SelectItem value="limpieza_dental">Limpieza Dental</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="furType">Tipo de Pelo</Label>
                          <Input id="furType" placeholder="Ej: Pelo largo, corto, etc." />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="groomDate">Fecha *</Label>
                          <Input id="groomDate" type="date" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="attendant">Encargado *</Label>
                          <Input id="attendant" placeholder="Nombre del encargado" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="groomWeight">Peso Actual (kg)</Label>
                          <Input id="groomWeight" type="number" step="0.1" defaultValue={patient.weight} />
                        </div>
                        <div className="space-y-2 sm:col-span-2">
                          <Label htmlFor="groomNotes">Notas</Label>
                          <Textarea id="groomNotes" placeholder="Notas sobre el servicio" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>Fotos Antes/Después</Label>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-6">
                            <Upload className="h-8 w-8 text-muted-foreground" />
                            <p className="mt-2 text-sm text-muted-foreground">Foto Antes</p>
                            <Button type="button" variant="outline" size="sm" className="mt-2">
                              Subir
                            </Button>
                          </div>
                          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-6">
                            <Upload className="h-8 w-8 text-muted-foreground" />
                            <p className="mt-2 text-sm text-muted-foreground">Foto Después</p>
                            <Button type="button" variant="outline" size="sm" className="mt-2">
                              Subir
                            </Button>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                          Cancelar
                        </Button>
                        <Button type="submit">Guardar</Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="p-4">
                {groomingServices.length === 0 ? (
                  <div className="py-12 text-center">
                    <Scissors className="mx-auto h-12 w-12 text-muted-foreground" />
                    <p className="mt-2 text-muted-foreground">
                      No hay servicios de estética registrados
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {groomingServices.map((service) => (
                      <Card key={service.id}>
                        <CardContent className="p-4">
                          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <Badge>{serviceTypeLabels[service.serviceType]}</Badge>
                              </div>
                              <p className="text-sm">
                                <span className="text-muted-foreground">Fecha:</span>{" "}
                                {format(new Date(service.date), "dd MMMM yyyy", { locale: es })}
                              </p>
                              <div className="grid gap-2 text-sm sm:grid-cols-2">
                                <p>
                                  <span className="text-muted-foreground">Tipo de pelo:</span>{" "}
                                  {service.furType}
                                </p>
                                <p>
                                  <span className="text-muted-foreground">Peso:</span>{" "}
                                  {service.weight} kg
                                </p>
                                <p>
                                  <span className="text-muted-foreground">Encargado:</span>{" "}
                                  {service.attendant}
                                </p>
                              </div>
                              {service.notes && (
                                <p className="text-sm">
                                  <span className="text-muted-foreground">Notas:</span>{" "}
                                  {service.notes}
                                </p>
                              )}
                            </div>

                            {(service.beforePhotoUrl || service.afterPhotoUrl) && (
                              <div className="flex gap-2">
                                {service.beforePhotoUrl && (
                                  <div className="h-20 w-20 rounded-lg bg-muted flex items-center justify-center text-xs text-muted-foreground">
                                    Antes
                                  </div>
                                )}
                                {service.afterPhotoUrl && (
                                  <div className="h-20 w-20 rounded-lg bg-muted flex items-center justify-center text-xs text-muted-foreground">
                                    Después
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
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

"use client"

import { use, useState } from "react"
import { notFound } from "next/navigation"
import { MainLayout } from "@/components/layout"
import { PatientHeader } from "@/components/patients/patient-header"
import { PatientSidebar } from "@/components/patients/patient-sidebar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
import { mockPatients, mockVaccines, mockDewormings, mockUsers } from "@/lib/mock-data"
import { Plus, Syringe, Bug, Calendar, AlertCircle } from "lucide-react"
import { format, isPast, isFuture, addDays } from "date-fns"
import { es } from "date-fns/locale"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface CarnetPageProps {
  params: Promise<{ id: string }>
}

export default function CarnetPage({ params }: CarnetPageProps) {
  const { id } = use(params)
  const patient = mockPatients.find((p) => p.id === id)

  if (!patient) {
    notFound()
  }

  const vaccines = mockVaccines
    .filter((v) => v.patientId === id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const dewormings = mockDewormings
    .filter((d) => d.patientId === id)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const [vaccineDialogOpen, setVaccineDialogOpen] = useState(false)
  const [dewormingDialogOpen, setDewormingDialogOpen] = useState(false)

  const vets = mockUsers.filter((u) => u.role === "veterinarian" || u.role === "admin")

  // Check for upcoming/overdue vaccines
  const upcomingVaccines = vaccines.filter((v) => {
    const nextDate = new Date(v.nextVaccineDate)
    return isFuture(nextDate) && nextDate <= addDays(new Date(), 30)
  })

  const overdueVaccines = vaccines.filter((v) => {
    const nextDate = new Date(v.nextVaccineDate)
    return isPast(nextDate)
  })

  return (
    <MainLayout>
      <div className="space-y-6">
        <PatientHeader patient={patient} />

        <div className="flex flex-col gap-6 lg:flex-row">
          <PatientSidebar patientId={id} />

          <div className="flex-1">
            <div className="rounded-lg border border-border bg-card">
              <div className="border-b border-border p-4">
                <h2 className="text-xl font-semibold">Carnet de Vacunación</h2>
                <p className="text-sm text-muted-foreground">
                  Registro de vacunas y desparasitaciones
                </p>
              </div>

              {/* Alertas */}
              {(overdueVaccines.length > 0 || upcomingVaccines.length > 0) && (
                <div className="border-b border-border p-4 space-y-2">
                  {overdueVaccines.length > 0 && (
                    <div className="flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm">
                      <AlertCircle className="h-4 w-4 text-destructive" />
                      <span className="text-destructive">
                        {overdueVaccines.length} vacuna(s) vencida(s) pendiente(s)
                      </span>
                    </div>
                  )}
                  {upcomingVaccines.length > 0 && (
                    <div className="flex items-center gap-2 rounded-lg bg-warning/10 p-3 text-sm">
                      <Calendar className="h-4 w-4 text-warning-foreground" />
                      <span>
                        {upcomingVaccines.length} vacuna(s) próxima(s) en los siguientes 30 días
                      </span>
                    </div>
                  )}
                </div>
              )}

              <Tabs defaultValue="vaccines" className="p-4">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="vaccines" className="flex items-center gap-2">
                    <Syringe className="h-4 w-4" />
                    Vacunas ({vaccines.length})
                  </TabsTrigger>
                  <TabsTrigger value="dewormings" className="flex items-center gap-2">
                    <Bug className="h-4 w-4" />
                    Desparasitaciones ({dewormings.length})
                  </TabsTrigger>
                </TabsList>

                {/* Vacunas */}
                <TabsContent value="vaccines" className="mt-4">
                  <div className="flex justify-end mb-4">
                    <Dialog open={vaccineDialogOpen} onOpenChange={setVaccineDialogOpen}>
                      <DialogTrigger asChild>
                        <Button>
                          <Plus className="mr-2 h-4 w-4" />
                          Nueva Vacuna
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Registrar Vacuna</DialogTitle>
                        </DialogHeader>
                        <form className="space-y-4">
                          <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                              <Label htmlFor="vaccineDate">Fecha *</Label>
                              <Input id="vaccineDate" type="date" required />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="vaccineDesc">Descripción *</Label>
                              <Input id="vaccineDesc" placeholder="Ej: Séxtuple Canina" required />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="vaccineLab">Laboratorio</Label>
                              <Input id="vaccineLab" placeholder="Nombre del laboratorio" />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="vaccineLot">Lote</Label>
                              <Input id="vaccineLot" placeholder="Número de lote" />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="vaccineExpiry">Caducidad</Label>
                              <Input id="vaccineExpiry" type="date" />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="vaccineWeight">Peso (kg)</Label>
                              <Input id="vaccineWeight" type="number" step="0.1" defaultValue={patient.weight} />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="nextVaccine">Próxima Vacuna</Label>
                              <Input id="nextVaccine" placeholder="Nombre de próxima vacuna" />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="nextVaccineDate">Fecha Próxima Vacuna</Label>
                              <Input id="nextVaccineDate" type="date" />
                            </div>
                            <div className="space-y-2 sm:col-span-2">
                              <Label htmlFor="vaccineVet">Médico Responsable *</Label>
                              <Select required>
                                <SelectTrigger id="vaccineVet">
                                  <SelectValue placeholder="Seleccionar médico" />
                                </SelectTrigger>
                                <SelectContent>
                                  {vets.map((vet) => (
                                    <SelectItem key={vet.id} value={vet.id}>
                                      {vet.fullName}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2 sm:col-span-2">
                              <Label htmlFor="vaccineObs">Observaciones</Label>
                              <Textarea id="vaccineObs" placeholder="Observaciones adicionales" />
                            </div>
                          </div>
                          <div className="flex justify-end gap-2">
                            <Button type="button" variant="outline" onClick={() => setVaccineDialogOpen(false)}>
                              Cancelar
                            </Button>
                            <Button type="submit">Guardar</Button>
                          </div>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </div>

                  {vaccines.length === 0 ? (
                    <div className="py-12 text-center">
                      <Syringe className="mx-auto h-12 w-12 text-muted-foreground" />
                      <p className="mt-2 text-muted-foreground">No hay vacunas registradas</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {vaccines.map((vaccine) => {
                        const isOverdue = isPast(new Date(vaccine.nextVaccineDate))
                        return (
                          <Card key={vaccine.id}>
                            <CardContent className="p-4">
                              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                <div className="space-y-2">
                                  <div className="flex items-center gap-2">
                                    <Badge variant="secondary">{vaccine.description}</Badge>
                                    {isOverdue && (
                                      <Badge variant="destructive">Vencida</Badge>
                                    )}
                                  </div>
                                  <p className="text-sm">
                                    <span className="text-muted-foreground">Fecha:</span>{" "}
                                    {format(new Date(vaccine.date), "dd MMMM yyyy", { locale: es })}
                                  </p>
                                  <div className="grid gap-2 text-sm sm:grid-cols-2">
                                    <p>
                                      <span className="text-muted-foreground">Laboratorio:</span>{" "}
                                      {vaccine.laboratory}
                                    </p>
                                    <p>
                                      <span className="text-muted-foreground">Lote:</span>{" "}
                                      {vaccine.lot}
                                    </p>
                                    <p>
                                      <span className="text-muted-foreground">Caducidad:</span>{" "}
                                      {format(new Date(vaccine.expiryDate), "dd/MM/yyyy")}
                                    </p>
                                    <p>
                                      <span className="text-muted-foreground">Peso:</span>{" "}
                                      {vaccine.weight} kg
                                    </p>
                                  </div>
                                  <p className="text-sm">
                                    <span className="text-muted-foreground">Médico:</span>{" "}
                                    {vaccine.veterinarianName}
                                  </p>
                                </div>
                                <div className="rounded-lg bg-muted/50 p-3 text-center">
                                  <p className="text-xs text-muted-foreground">Próxima vacuna</p>
                                  <p className="font-medium">{vaccine.nextVaccine}</p>
                                  <p className={`text-sm ${isOverdue ? "text-destructive" : "text-muted-foreground"}`}>
                                    {format(new Date(vaccine.nextVaccineDate), "dd/MM/yyyy")}
                                  </p>
                                </div>
                              </div>
                              {vaccine.observations && (
                                <p className="mt-2 text-sm text-muted-foreground">
                                  <span className="font-medium">Obs:</span> {vaccine.observations}
                                </p>
                              )}
                            </CardContent>
                          </Card>
                        )
                      })}
                    </div>
                  )}
                </TabsContent>

                {/* Desparasitaciones */}
                <TabsContent value="dewormings" className="mt-4">
                  <div className="flex justify-end mb-4">
                    <Dialog open={dewormingDialogOpen} onOpenChange={setDewormingDialogOpen}>
                      <DialogTrigger asChild>
                        <Button>
                          <Plus className="mr-2 h-4 w-4" />
                          Nueva Desparasitación
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Registrar Desparasitación</DialogTitle>
                        </DialogHeader>
                        <form className="space-y-4">
                          <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                              <Label htmlFor="dewormDate">Fecha *</Label>
                              <Input id="dewormDate" type="date" required />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="dewormDesc">Descripción *</Label>
                              <Input id="dewormDesc" placeholder="Ej: Milbemax" required />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="dewormLot">Lote</Label>
                              <Input id="dewormLot" placeholder="Número de lote" />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="dewormWeight">Peso (kg)</Label>
                              <Input id="dewormWeight" type="number" step="0.1" defaultValue={patient.weight} />
                            </div>
                            <div className="space-y-2 sm:col-span-2">
                              <Label htmlFor="nextDeworm">Próxima Aplicación</Label>
                              <Input id="nextDeworm" type="date" />
                            </div>
                            <div className="space-y-2 sm:col-span-2">
                              <Label htmlFor="dewormObs">Observaciones</Label>
                              <Textarea id="dewormObs" placeholder="Observaciones adicionales" />
                            </div>
                          </div>
                          <div className="flex justify-end gap-2">
                            <Button type="button" variant="outline" onClick={() => setDewormingDialogOpen(false)}>
                              Cancelar
                            </Button>
                            <Button type="submit">Guardar</Button>
                          </div>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </div>

                  {dewormings.length === 0 ? (
                    <div className="py-12 text-center">
                      <Bug className="mx-auto h-12 w-12 text-muted-foreground" />
                      <p className="mt-2 text-muted-foreground">No hay desparasitaciones registradas</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {dewormings.map((deworming) => {
                        const isOverdue = isPast(new Date(deworming.nextApplicationDate))
                        return (
                          <Card key={deworming.id}>
                            <CardContent className="p-4">
                              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                <div className="space-y-2">
                                  <div className="flex items-center gap-2">
                                    <Badge variant="outline">{deworming.description}</Badge>
                                    {isOverdue && (
                                      <Badge variant="destructive">Vencida</Badge>
                                    )}
                                  </div>
                                  <p className="text-sm">
                                    <span className="text-muted-foreground">Fecha:</span>{" "}
                                    {format(new Date(deworming.date), "dd MMMM yyyy", { locale: es })}
                                  </p>
                                  <div className="grid gap-2 text-sm sm:grid-cols-2">
                                    <p>
                                      <span className="text-muted-foreground">Lote:</span>{" "}
                                      {deworming.lot}
                                    </p>
                                    <p>
                                      <span className="text-muted-foreground">Peso:</span>{" "}
                                      {deworming.weight} kg
                                    </p>
                                  </div>
                                </div>
                                <div className="rounded-lg bg-muted/50 p-3 text-center">
                                  <p className="text-xs text-muted-foreground">Próxima aplicación</p>
                                  <p className={`font-medium ${isOverdue ? "text-destructive" : ""}`}>
                                    {format(new Date(deworming.nextApplicationDate), "dd/MM/yyyy")}
                                  </p>
                                </div>
                              </div>
                              {deworming.observations && (
                                <p className="mt-2 text-sm text-muted-foreground">
                                  <span className="font-medium">Obs:</span> {deworming.observations}
                                </p>
                              )}
                            </CardContent>
                          </Card>
                        )
                      })}
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

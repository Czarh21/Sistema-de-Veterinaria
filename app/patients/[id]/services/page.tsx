"use client"

import { use, useState } from "react"
import { MainLayout } from "@/components/layout"
import { PatientHeader } from "@/components/patients/patient-header"
import { PatientSidebar } from "@/components/patients/patient-sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { mockPatients, mockTutors } from "@/lib/mock-data"
import { Plus, Stethoscope, Pill, FlaskConical, FileText, Calendar } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

interface OtherService {
  id: string
  patientId: string
  serviceType: "hospitalizacion" | "laboratorio" | "rayos_x" | "ultrasonido" | "transfusion" | "otro"
  date: string
  description: string
  veterinarianName: string
  cost: number
  notes: string
  status: "pendiente" | "en_proceso" | "completado"
}

const serviceTypes = [
  { value: "hospitalizacion", label: "Hospitalizacion", icon: Stethoscope },
  { value: "laboratorio", label: "Laboratorio", icon: FlaskConical },
  { value: "rayos_x", label: "Rayos X", icon: FileText },
  { value: "ultrasonido", label: "Ultrasonido", icon: FileText },
  { value: "transfusion", label: "Transfusion", icon: Pill },
  { value: "otro", label: "Otro", icon: FileText },
]

const mockServices: OtherService[] = [
  {
    id: "serv-1",
    patientId: "1",
    serviceType: "laboratorio",
    date: "2024-01-10",
    description: "Hemograma completo y quimica sanguinea",
    veterinarianName: "Dr. Carlos Mendez",
    cost: 850,
    notes: "Resultados normales, ligera elevacion de enzimas hepaticas",
    status: "completado",
  },
  {
    id: "serv-2",
    patientId: "1",
    serviceType: "rayos_x",
    date: "2024-01-15",
    description: "Radiografia de torax - 2 vistas",
    veterinarianName: "Dr. Carlos Mendez",
    cost: 650,
    notes: "Sin hallazgos patologicos",
    status: "completado",
  },
  {
    id: "serv-3",
    patientId: "1",
    serviceType: "hospitalizacion",
    date: "2024-02-01",
    description: "Hospitalizacion por 2 dias - observacion post-quirurgica",
    veterinarianName: "Dra. Maria Lopez",
    cost: 1500,
    notes: "Paciente estable, recuperacion satisfactoria",
    status: "completado",
  },
]

export default function ServicesPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [services, setServices] = useState<OtherService[]>(mockServices.filter(s => s.patientId === id))
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newService, setNewService] = useState<Partial<OtherService>>({
    serviceType: "laboratorio",
    date: format(new Date(), "yyyy-MM-dd"),
    status: "pendiente",
  })

  const patient = mockPatients.find((p) => p.id === id)
  const tutor = patient ? mockTutors.find((t) => t.id === patient.tutorId) : null

  if (!patient) {
    return (
      <MainLayout>
        <div className="flex h-96 items-center justify-center">
          <p className="text-muted-foreground">Paciente no encontrado</p>
        </div>
      </MainLayout>
    )
  }

  const patientWithTutor = { ...patient, tutor: tutor || undefined }

  const handleAddService = () => {
    const service: OtherService = {
      id: `serv-${Date.now()}`,
      patientId: id,
      serviceType: newService.serviceType as OtherService["serviceType"],
      date: newService.date || format(new Date(), "yyyy-MM-dd"),
      description: newService.description || "",
      veterinarianName: newService.veterinarianName || "",
      cost: newService.cost || 0,
      notes: newService.notes || "",
      status: newService.status as OtherService["status"],
    }
    setServices([service, ...services])
    setIsDialogOpen(false)
    setNewService({
      serviceType: "laboratorio",
      date: format(new Date(), "yyyy-MM-dd"),
      status: "pendiente",
    })
  }

  const getStatusBadge = (status: OtherService["status"]) => {
    switch (status) {
      case "completado":
        return <Badge className="bg-green-500 text-white">Completado</Badge>
      case "en_proceso":
        return <Badge className="bg-yellow-500 text-white">En Proceso</Badge>
      case "pendiente":
        return <Badge variant="secondary">Pendiente</Badge>
    }
  }

  const getServiceIcon = (type: OtherService["serviceType"]) => {
    const service = serviceTypes.find(s => s.value === type)
    const Icon = service?.icon || FileText
    return <Icon className="h-5 w-5" />
  }

  const getServiceLabel = (type: OtherService["serviceType"]) => {
    return serviceTypes.find(s => s.value === type)?.label || type
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <PatientHeader patient={patientWithTutor} />

        <div className="flex flex-col gap-6 lg:flex-row">
          <PatientSidebar patientId={id} />

          <div className="flex-1 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Otros Servicios</h2>
                <p className="text-sm text-muted-foreground">
                  Laboratorio, hospitalizacion, rayos X y otros servicios
                </p>
              </div>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Nuevo Servicio
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg">
                  <DialogHeader>
                    <DialogTitle>Registrar Nuevo Servicio</DialogTitle>
                    <DialogDescription>
                      Agrega un nuevo servicio al expediente del paciente
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Tipo de Servicio</Label>
                        <Select
                          value={newService.serviceType}
                          onValueChange={(value) =>
                            setNewService({ ...newService, serviceType: value as OtherService["serviceType"] })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {serviceTypes.map((type) => (
                              <SelectItem key={type.value} value={type.value}>
                                {type.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Fecha</Label>
                        <Input
                          type="date"
                          value={newService.date}
                          onChange={(e) => setNewService({ ...newService, date: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Descripcion</Label>
                      <Textarea
                        placeholder="Describe el servicio realizado..."
                        value={newService.description || ""}
                        onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Veterinario</Label>
                        <Input
                          placeholder="Nombre del veterinario"
                          value={newService.veterinarianName || ""}
                          onChange={(e) => setNewService({ ...newService, veterinarianName: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Costo ($)</Label>
                        <Input
                          type="number"
                          placeholder="0.00"
                          value={newService.cost || ""}
                          onChange={(e) => setNewService({ ...newService, cost: parseFloat(e.target.value) })}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Estado</Label>
                      <Select
                        value={newService.status}
                        onValueChange={(value) =>
                          setNewService({ ...newService, status: value as OtherService["status"] })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pendiente">Pendiente</SelectItem>
                          <SelectItem value="en_proceso">En Proceso</SelectItem>
                          <SelectItem value="completado">Completado</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Notas</Label>
                      <Textarea
                        placeholder="Observaciones adicionales..."
                        value={newService.notes || ""}
                        onChange={(e) => setNewService({ ...newService, notes: e.target.value })}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                      Cancelar
                    </Button>
                    <Button onClick={handleAddService}>Guardar Servicio</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            {services.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <FileText className="mb-4 h-12 w-12 text-muted-foreground" />
                  <p className="text-lg font-medium text-foreground">Sin servicios registrados</p>
                  <p className="text-sm text-muted-foreground">
                    Agrega el primer servicio para este paciente
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {services.map((service) => (
                  <Card key={service.id}>
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                            {getServiceIcon(service.serviceType)}
                          </div>
                          <div>
                            <CardTitle className="text-base">
                              {getServiceLabel(service.serviceType)}
                            </CardTitle>
                            <CardDescription className="flex items-center gap-2">
                              <Calendar className="h-3 w-3" />
                              {format(new Date(service.date), "d 'de' MMMM, yyyy", { locale: es })}
                            </CardDescription>
                          </div>
                        </div>
                        {getStatusBadge(service.status)}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm text-foreground">{service.description}</p>
                      {service.notes && (
                        <div className="rounded-md bg-muted p-3">
                          <p className="text-xs font-medium text-muted-foreground">Notas:</p>
                          <p className="text-sm text-foreground">{service.notes}</p>
                        </div>
                      )}
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">
                          Atendido por: {service.veterinarianName}
                        </span>
                        <span className="font-medium text-foreground">
                          ${service.cost.toLocaleString()}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

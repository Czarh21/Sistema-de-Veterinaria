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
import { Plus, Scissors, Calendar, Clock, User, FileText, AlertTriangle } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

interface Surgery {
  id: string
  patientId: string
  surgeryType: string
  date: string
  time: string
  surgeon: string
  anesthesiologist: string
  anesthesiaType: "general" | "local" | "sedacion"
  preOperatoryNotes: string
  postOperatoryNotes: string
  complications: string
  status: "programada" | "en_curso" | "completada" | "cancelada"
  cost: number
}

const surgeryTypes = [
  "Esterilizacion (OVH)",
  "Orquiectomia",
  "Cirugia de tejidos blandos",
  "Cirugia ortopedica",
  "Cirugia dental",
  "Extraccion de tumores",
  "Cesarea",
  "Laparotomia exploratoria",
  "Cirugia ocular",
  "Otro procedimiento",
]

const mockSurgeries: Surgery[] = [
  {
    id: "surg-1",
    patientId: "1",
    surgeryType: "Esterilizacion (OVH)",
    date: "2024-01-20",
    time: "10:00",
    surgeon: "Dr. Carlos Mendez",
    anesthesiologist: "Dra. Maria Lopez",
    anesthesiaType: "general",
    preOperatoryNotes: "Ayuno de 12 horas. Examenes prequirurgicos normales. Paciente estable.",
    postOperatoryNotes: "Procedimiento sin complicaciones. Recuperacion de anestesia satisfactoria.",
    complications: "",
    status: "completada",
    cost: 2500,
  },
  {
    id: "surg-2",
    patientId: "1",
    surgeryType: "Cirugia dental",
    date: "2024-03-15",
    time: "14:00",
    surgeon: "Dr. Carlos Mendez",
    anesthesiologist: "Dra. Maria Lopez",
    anesthesiaType: "general",
    preOperatoryNotes: "Extraccion de 2 piezas dentales con enfermedad periodontal avanzada.",
    postOperatoryNotes: "",
    complications: "",
    status: "programada",
    cost: 1800,
  },
]

export default function SurgeryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [surgeries, setSurgeries] = useState<Surgery[]>(mockSurgeries.filter(s => s.patientId === id))
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newSurgery, setNewSurgery] = useState<Partial<Surgery>>({
    surgeryType: surgeryTypes[0],
    date: format(new Date(), "yyyy-MM-dd"),
    time: "10:00",
    anesthesiaType: "general",
    status: "programada",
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

  const handleAddSurgery = () => {
    const surgery: Surgery = {
      id: `surg-${Date.now()}`,
      patientId: id,
      surgeryType: newSurgery.surgeryType || surgeryTypes[0],
      date: newSurgery.date || format(new Date(), "yyyy-MM-dd"),
      time: newSurgery.time || "10:00",
      surgeon: newSurgery.surgeon || "",
      anesthesiologist: newSurgery.anesthesiologist || "",
      anesthesiaType: newSurgery.anesthesiaType as Surgery["anesthesiaType"],
      preOperatoryNotes: newSurgery.preOperatoryNotes || "",
      postOperatoryNotes: newSurgery.postOperatoryNotes || "",
      complications: newSurgery.complications || "",
      status: newSurgery.status as Surgery["status"],
      cost: newSurgery.cost || 0,
    }
    setSurgeries([surgery, ...surgeries])
    setIsDialogOpen(false)
    setNewSurgery({
      surgeryType: surgeryTypes[0],
      date: format(new Date(), "yyyy-MM-dd"),
      time: "10:00",
      anesthesiaType: "general",
      status: "programada",
    })
  }

  const getStatusBadge = (status: Surgery["status"]) => {
    switch (status) {
      case "completada":
        return <Badge className="bg-green-500 text-white">Completada</Badge>
      case "en_curso":
        return <Badge className="bg-blue-500 text-white">En Curso</Badge>
      case "programada":
        return <Badge className="bg-yellow-500 text-white">Programada</Badge>
      case "cancelada":
        return <Badge variant="destructive">Cancelada</Badge>
    }
  }

  const getAnesthesiaLabel = (type: Surgery["anesthesiaType"]) => {
    switch (type) {
      case "general":
        return "General"
      case "local":
        return "Local"
      case "sedacion":
        return "Sedacion"
    }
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
                <h2 className="text-xl font-semibold text-foreground">Cirugias</h2>
                <p className="text-sm text-muted-foreground">
                  Historial y programacion de procedimientos quirurgicos
                </p>
              </div>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Nueva Cirugia
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Programar Nueva Cirugia</DialogTitle>
                    <DialogDescription>
                      Registra un nuevo procedimiento quirurgico
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                      <Label>Tipo de Cirugia</Label>
                      <Select
                        value={newSurgery.surgeryType}
                        onValueChange={(value) =>
                          setNewSurgery({ ...newSurgery, surgeryType: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {surgeryTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Fecha</Label>
                        <Input
                          type="date"
                          value={newSurgery.date}
                          onChange={(e) => setNewSurgery({ ...newSurgery, date: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Hora</Label>
                        <Input
                          type="time"
                          value={newSurgery.time}
                          onChange={(e) => setNewSurgery({ ...newSurgery, time: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Cirujano</Label>
                        <Input
                          placeholder="Nombre del cirujano"
                          value={newSurgery.surgeon || ""}
                          onChange={(e) => setNewSurgery({ ...newSurgery, surgeon: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Anestesiologo</Label>
                        <Input
                          placeholder="Nombre del anestesiologo"
                          value={newSurgery.anesthesiologist || ""}
                          onChange={(e) => setNewSurgery({ ...newSurgery, anesthesiologist: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Tipo de Anestesia</Label>
                        <Select
                          value={newSurgery.anesthesiaType}
                          onValueChange={(value) =>
                            setNewSurgery({ ...newSurgery, anesthesiaType: value as Surgery["anesthesiaType"] })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="general">General</SelectItem>
                            <SelectItem value="local">Local</SelectItem>
                            <SelectItem value="sedacion">Sedacion</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Estado</Label>
                        <Select
                          value={newSurgery.status}
                          onValueChange={(value) =>
                            setNewSurgery({ ...newSurgery, status: value as Surgery["status"] })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="programada">Programada</SelectItem>
                            <SelectItem value="en_curso">En Curso</SelectItem>
                            <SelectItem value="completada">Completada</SelectItem>
                            <SelectItem value="cancelada">Cancelada</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Notas Preoperatorias</Label>
                      <Textarea
                        placeholder="Indicaciones previas a la cirugia..."
                        value={newSurgery.preOperatoryNotes || ""}
                        onChange={(e) => setNewSurgery({ ...newSurgery, preOperatoryNotes: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Costo ($)</Label>
                      <Input
                        type="number"
                        placeholder="0.00"
                        value={newSurgery.cost || ""}
                        onChange={(e) => setNewSurgery({ ...newSurgery, cost: parseFloat(e.target.value) })}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                      Cancelar
                    </Button>
                    <Button onClick={handleAddSurgery}>Programar Cirugia</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            {surgeries.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Scissors className="mb-4 h-12 w-12 text-muted-foreground" />
                  <p className="text-lg font-medium text-foreground">Sin cirugias registradas</p>
                  <p className="text-sm text-muted-foreground">
                    Programa la primera cirugia para este paciente
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {surgeries.map((surgery) => (
                  <Card key={surgery.id}>
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <Scissors className="h-5 w-5" />
                          </div>
                          <div>
                            <CardTitle className="text-base">{surgery.surgeryType}</CardTitle>
                            <CardDescription className="flex items-center gap-3">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {format(new Date(surgery.date), "d 'de' MMMM, yyyy", { locale: es })}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {surgery.time}
                              </span>
                            </CardDescription>
                          </div>
                        </div>
                        {getStatusBadge(surgery.status)}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">Cirujano:</span>
                          <span className="font-medium">{surgery.surgeon}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">Anestesiologo:</span>
                          <span className="font-medium">{surgery.anesthesiologist}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-sm">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Anestesia:</span>
                        <Badge variant="outline">{getAnesthesiaLabel(surgery.anesthesiaType)}</Badge>
                      </div>

                      {surgery.preOperatoryNotes && (
                        <div className="rounded-md bg-muted p-3">
                          <p className="text-xs font-medium text-muted-foreground mb-1">Notas Preoperatorias:</p>
                          <p className="text-sm text-foreground">{surgery.preOperatoryNotes}</p>
                        </div>
                      )}

                      {surgery.postOperatoryNotes && (
                        <div className="rounded-md bg-green-50 p-3">
                          <p className="text-xs font-medium text-green-700 mb-1">Notas Postoperatorias:</p>
                          <p className="text-sm text-green-900">{surgery.postOperatoryNotes}</p>
                        </div>
                      )}

                      {surgery.complications && (
                        <div className="rounded-md bg-red-50 p-3 flex items-start gap-2">
                          <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5" />
                          <div>
                            <p className="text-xs font-medium text-red-700 mb-1">Complicaciones:</p>
                            <p className="text-sm text-red-900">{surgery.complications}</p>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-end pt-2 border-t">
                        <span className="text-lg font-semibold text-foreground">
                          ${surgery.cost.toLocaleString()}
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

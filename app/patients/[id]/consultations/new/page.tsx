"use client"

import { use, useState } from "react"
import { useRouter } from "next/navigation"
import { notFound } from "next/navigation"
import Link from "next/link"
import { MainLayout } from "@/components/layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { mockPatients, mockUsers } from "@/lib/mock-data"
import { ArrowLeft, Save, Plus, Trash2, Upload } from "lucide-react"

interface NewConsultationPageProps {
  params: Promise<{ id: string }>
}

export default function NewConsultationPage({ params }: NewConsultationPageProps) {
  const { id } = use(params)
  const router = useRouter()
  const patient = mockPatients.find((p) => p.id === id)

  if (!patient) {
    notFound()
  }

  const [isSubmitting, setIsSubmitting] = useState(false)

  const [formData, setFormData] = useState({
    date: new Date().toISOString().slice(0, 16),
    veterinarianId: "",
    serviceType: "",
    consultationReason: "",
    clinicalHistory: "",
    anamnesis: "",
    observations: "",
  })

  const [vitalSigns, setVitalSigns] = useState({
    weight: patient.weight.toString(),
    mentalState: "",
    bodyCondition: "",
    mucous: "",
    heartRate: "",
    pulse: "",
    capillaryRefillTime: "",
    respiratoryRate: "",
    coughReflex: "",
    swallowReflex: "",
    dehydrationPercentage: "",
    lymphNodes: "",
    abdominalPalpation: "",
    skinAndCoat: "",
    temperature: "",
  })

  const [diagnosis, setDiagnosis] = useState({
    problemList: "",
    presumptiveDiagnosis: "",
    finalDiagnosis: "",
    suggestedLabTests: "",
    medicalNotes: "",
  })

  const [treatments, setTreatments] = useState<Array<{
    medication: string
    dose: string
    route: string
    frequency: string
    duration: string
    instructions: string
  }>>([])

  const [prescriptions, setPrescriptions] = useState<Array<{
    medication: string
    presentation: string
    dose: string
    frequency: string
    duration: string
    specialInstructions: string
  }>>([])

  const addTreatment = () => {
    setTreatments([
      ...treatments,
      { medication: "", dose: "", route: "", frequency: "", duration: "", instructions: "" },
    ])
  }

  const removeTreatment = (index: number) => {
    setTreatments(treatments.filter((_, i) => i !== index))
  }

  const updateTreatment = (index: number, field: string, value: string) => {
    const updated = [...treatments]
    updated[index] = { ...updated[index], [field]: value }
    setTreatments(updated)
  }

  const addPrescription = () => {
    setPrescriptions([
      ...prescriptions,
      { medication: "", presentation: "", dose: "", frequency: "", duration: "", specialInstructions: "" },
    ])
  }

  const removePrescription = (index: number) => {
    setPrescriptions(prescriptions.filter((_, i) => i !== index))
  }

  const updatePrescription = (index: number, field: string, value: string) => {
    const updated = [...prescriptions]
    updated[index] = { ...updated[index], [field]: value }
    setPrescriptions(updated)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulación de guardado
    await new Promise((resolve) => setTimeout(resolve, 1000))

    console.log("Form data:", formData)
    console.log("Vital signs:", vitalSigns)
    console.log("Diagnosis:", diagnosis)
    console.log("Treatments:", treatments)
    console.log("Prescriptions:", prescriptions)

    setIsSubmitting(false)
    router.push(`/patients/${id}/consultations`)
  }

  const vets = mockUsers.filter((u) => u.role === "veterinarian" || u.role === "admin")

  return (
    <MainLayout>
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex items-center gap-4">
            <Button asChild variant="ghost" size="icon">
              <Link href={`/patients/${id}/consultations`} aria-label="Volver a consultas">
              <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Nueva Consulta</h1>
            <p className="text-muted-foreground">
              Paciente: {patient.name} - {patient.breed}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Información básica */}
          <Card>
            <CardHeader>
              <CardTitle>Información de la Consulta</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="date">Fecha y Hora *</Label>
                  <Input
                    id="date"
                    type="datetime-local"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="veterinarian">Médico *</Label>
                  <Select
                    value={formData.veterinarianId}
                    onValueChange={(value) => setFormData({ ...formData, veterinarianId: value })}
                    required
                  >
                    <SelectTrigger id="veterinarian">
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
                <div className="space-y-2">
                  <Label htmlFor="serviceType">Tipo de Servicio *</Label>
                  <Select
                    value={formData.serviceType}
                    onValueChange={(value) => setFormData({ ...formData, serviceType: value })}
                    required
                  >
                    <SelectTrigger id="serviceType">
                      <SelectValue placeholder="Seleccionar tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="consulta_general">Consulta General</SelectItem>
                      <SelectItem value="urgencia">Urgencia</SelectItem>
                      <SelectItem value="vacunacion">Vacunación</SelectItem>
                      <SelectItem value="desparasitacion">Desparasitación</SelectItem>
                      <SelectItem value="cirugia">Cirugía</SelectItem>
                      <SelectItem value="seguimiento">Seguimiento</SelectItem>
                      <SelectItem value="especializada">Consulta Especializada</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="consultationReason">Motivo de Consulta *</Label>
                  <Textarea
                    id="consultationReason"
                    value={formData.consultationReason}
                    onChange={(e) => setFormData({ ...formData, consultationReason: e.target.value })}
                    placeholder="Describa el motivo de la consulta"
                    required
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="clinicalHistory">Antecedentes Clínicos</Label>
                  <Textarea
                    id="clinicalHistory"
                    value={formData.clinicalHistory}
                    onChange={(e) => setFormData({ ...formData, clinicalHistory: e.target.value })}
                    placeholder="Historial médico relevante"
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="anamnesis">Anamnesis</Label>
                  <Textarea
                    id="anamnesis"
                    value={formData.anamnesis}
                    onChange={(e) => setFormData({ ...formData, anamnesis: e.target.value })}
                    placeholder="Información proporcionada por el tutor"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Constantes fisiológicas */}
          <Accordion type="single" collapsible className="rounded-lg border border-border bg-card">
            <AccordionItem value="vitals" className="border-none">
              <AccordionTrigger className="px-6 hover:no-underline">
                <span className="font-semibold">Constantes Fisiológicas</span>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="weight">Peso (kg)</Label>
                    <Input
                      id="weight"
                      type="number"
                      step="0.1"
                      value={vitalSigns.weight}
                      onChange={(e) => setVitalSigns({ ...vitalSigns, weight: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="temperature">Temperatura (°C)</Label>
                    <Input
                      id="temperature"
                      type="number"
                      step="0.1"
                      value={vitalSigns.temperature}
                      onChange={(e) => setVitalSigns({ ...vitalSigns, temperature: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="heartRate">Frecuencia Cardiaca</Label>
                    <Input
                      id="heartRate"
                      type="number"
                      value={vitalSigns.heartRate}
                      onChange={(e) => setVitalSigns({ ...vitalSigns, heartRate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="respiratoryRate">Frecuencia Respiratoria</Label>
                    <Input
                      id="respiratoryRate"
                      type="number"
                      value={vitalSigns.respiratoryRate}
                      onChange={(e) => setVitalSigns({ ...vitalSigns, respiratoryRate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mentalState">Estado Mental</Label>
                    <Input
                      id="mentalState"
                      value={vitalSigns.mentalState}
                      onChange={(e) => setVitalSigns({ ...vitalSigns, mentalState: e.target.value })}
                      placeholder="Alerta, deprimido, etc."
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bodyCondition">Condición Corporal</Label>
                    <Select
                      value={vitalSigns.bodyCondition}
                      onValueChange={(value) => setVitalSigns({ ...vitalSigns, bodyCondition: value })}
                    >
                      <SelectTrigger id="bodyCondition">
                        <SelectValue placeholder="Seleccionar" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1/9">1/9 - Emaciado</SelectItem>
                        <SelectItem value="2/9">2/9 - Muy delgado</SelectItem>
                        <SelectItem value="3/9">3/9 - Delgado</SelectItem>
                        <SelectItem value="4/9">4/9 - Bajo peso</SelectItem>
                        <SelectItem value="5/9">5/9 - Ideal</SelectItem>
                        <SelectItem value="6/9">6/9 - Sobrepeso leve</SelectItem>
                        <SelectItem value="7/9">7/9 - Sobrepeso</SelectItem>
                        <SelectItem value="8/9">8/9 - Obeso</SelectItem>
                        <SelectItem value="9/9">9/9 - Obesidad mórbida</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mucous">Mucosas</Label>
                    <Input
                      id="mucous"
                      value={vitalSigns.mucous}
                      onChange={(e) => setVitalSigns({ ...vitalSigns, mucous: e.target.value })}
                      placeholder="Rosadas, pálidas, etc."
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pulse">Pulso</Label>
                    <Input
                      id="pulse"
                      value={vitalSigns.pulse}
                      onChange={(e) => setVitalSigns({ ...vitalSigns, pulse: e.target.value })}
                      placeholder="Fuerte, débil, etc."
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="capillaryRefillTime">Tiempo Llenado Capilar</Label>
                    <Input
                      id="capillaryRefillTime"
                      value={vitalSigns.capillaryRefillTime}
                      onChange={(e) => setVitalSigns({ ...vitalSigns, capillaryRefillTime: e.target.value })}
                      placeholder="< 2 segundos"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="coughReflex">Reflejo Tusígeno</Label>
                    <Select
                      value={vitalSigns.coughReflex}
                      onValueChange={(value) => setVitalSigns({ ...vitalSigns, coughReflex: value })}
                    >
                      <SelectTrigger id="coughReflex">
                        <SelectValue placeholder="Seleccionar" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="negativo">Negativo</SelectItem>
                        <SelectItem value="positivo_leve">Positivo leve</SelectItem>
                        <SelectItem value="positivo">Positivo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="swallowReflex">Reflejo de Deglución</Label>
                    <Input
                      id="swallowReflex"
                      value={vitalSigns.swallowReflex}
                      onChange={(e) => setVitalSigns({ ...vitalSigns, swallowReflex: e.target.value })}
                      placeholder="Normal, alterado"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dehydrationPercentage">% Deshidratación</Label>
                    <Input
                      id="dehydrationPercentage"
                      type="number"
                      value={vitalSigns.dehydrationPercentage}
                      onChange={(e) => setVitalSigns({ ...vitalSigns, dehydrationPercentage: e.target.value })}
                      placeholder="0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lymphNodes">Linfonodos</Label>
                    <Input
                      id="lymphNodes"
                      value={vitalSigns.lymphNodes}
                      onChange={(e) => setVitalSigns({ ...vitalSigns, lymphNodes: e.target.value })}
                      placeholder="Sin alteraciones"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="abdominalPalpation">Palpación Abdominal</Label>
                    <Input
                      id="abdominalPalpation"
                      value={vitalSigns.abdominalPalpation}
                      onChange={(e) => setVitalSigns({ ...vitalSigns, abdominalPalpation: e.target.value })}
                      placeholder="Normal, dolor, etc."
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="skinAndCoat">Piel y Pelaje</Label>
                    <Input
                      id="skinAndCoat"
                      value={vitalSigns.skinAndCoat}
                      onChange={(e) => setVitalSigns({ ...vitalSigns, skinAndCoat: e.target.value })}
                      placeholder="Normal, lesiones, etc."
                    />
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* Diagnóstico */}
          <Card>
            <CardHeader>
              <CardTitle>Diagnóstico</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="problemList">Lista de Problemas</Label>
                <Textarea
                  id="problemList"
                  value={diagnosis.problemList}
                  onChange={(e) => setDiagnosis({ ...diagnosis, problemList: e.target.value })}
                  placeholder="Lista los problemas identificados"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="presumptiveDiagnosis">Diagnóstico Presuntivo</Label>
                  <Textarea
                    id="presumptiveDiagnosis"
                    value={diagnosis.presumptiveDiagnosis}
                    onChange={(e) => setDiagnosis({ ...diagnosis, presumptiveDiagnosis: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="finalDiagnosis">Diagnóstico Final</Label>
                  <Textarea
                    id="finalDiagnosis"
                    value={diagnosis.finalDiagnosis}
                    onChange={(e) => setDiagnosis({ ...diagnosis, finalDiagnosis: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="suggestedLabTests">Pruebas de Laboratorio Sugeridas</Label>
                <Textarea
                  id="suggestedLabTests"
                  value={diagnosis.suggestedLabTests}
                  onChange={(e) => setDiagnosis({ ...diagnosis, suggestedLabTests: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="medicalNotes">Notas Médicas</Label>
                <Textarea
                  id="medicalNotes"
                  value={diagnosis.medicalNotes}
                  onChange={(e) => setDiagnosis({ ...diagnosis, medicalNotes: e.target.value })}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          {/* Tratamiento */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Tratamiento Aplicado</CardTitle>
              <Button type="button" variant="outline" size="sm" onClick={addTreatment}>
                <Plus className="mr-1 h-4 w-4" />
                Agregar
              </Button>
            </CardHeader>
            <CardContent>
              {treatments.length === 0 ? (
                <p className="text-center text-muted-foreground py-4">
                  No hay tratamientos agregados
                </p>
              ) : (
                <div className="space-y-4">
                  {treatments.map((treatment, index) => (
                    <div key={index} className="rounded-lg border border-border p-4">
                      <div className="flex justify-between mb-3">
                        <span className="font-medium">Tratamiento {index + 1}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeTreatment(index)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-3">
                        <Input
                          placeholder="Medicamento"
                          value={treatment.medication}
                          onChange={(e) => updateTreatment(index, "medication", e.target.value)}
                        />
                        <Input
                          placeholder="Dosis"
                          value={treatment.dose}
                          onChange={(e) => updateTreatment(index, "dose", e.target.value)}
                        />
                        <Input
                          placeholder="Vía"
                          value={treatment.route}
                          onChange={(e) => updateTreatment(index, "route", e.target.value)}
                        />
                        <Input
                          placeholder="Frecuencia"
                          value={treatment.frequency}
                          onChange={(e) => updateTreatment(index, "frequency", e.target.value)}
                        />
                        <Input
                          placeholder="Duración"
                          value={treatment.duration}
                          onChange={(e) => updateTreatment(index, "duration", e.target.value)}
                        />
                        <Input
                          placeholder="Indicaciones"
                          value={treatment.instructions}
                          onChange={(e) => updateTreatment(index, "instructions", e.target.value)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Receta */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Receta</CardTitle>
              <Button type="button" variant="outline" size="sm" onClick={addPrescription}>
                <Plus className="mr-1 h-4 w-4" />
                Agregar
              </Button>
            </CardHeader>
            <CardContent>
              {prescriptions.length === 0 ? (
                <p className="text-center text-muted-foreground py-4">
                  No hay medicamentos en la receta
                </p>
              ) : (
                <div className="space-y-4">
                  {prescriptions.map((prescription, index) => (
                    <div key={index} className="rounded-lg border border-border p-4">
                      <div className="flex justify-between mb-3">
                        <span className="font-medium">Medicamento {index + 1}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removePrescription(index)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-3">
                        <Input
                          placeholder="Medicamento"
                          value={prescription.medication}
                          onChange={(e) => updatePrescription(index, "medication", e.target.value)}
                        />
                        <Input
                          placeholder="Presentación"
                          value={prescription.presentation}
                          onChange={(e) => updatePrescription(index, "presentation", e.target.value)}
                        />
                        <Input
                          placeholder="Dosis"
                          value={prescription.dose}
                          onChange={(e) => updatePrescription(index, "dose", e.target.value)}
                        />
                        <Input
                          placeholder="Frecuencia"
                          value={prescription.frequency}
                          onChange={(e) => updatePrescription(index, "frequency", e.target.value)}
                        />
                        <Input
                          placeholder="Duración"
                          value={prescription.duration}
                          onChange={(e) => updatePrescription(index, "duration", e.target.value)}
                        />
                        <Input
                          placeholder="Indicaciones especiales"
                          value={prescription.specialInstructions}
                          onChange={(e) => updatePrescription(index, "specialInstructions", e.target.value)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Adjuntos */}
          <Card>
            <CardHeader>
              <CardTitle>Archivos Adjuntos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-8">
                <Upload className="h-10 w-10 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">
                  Arrastra archivos aquí o haz clic para seleccionar
                </p>
                <p className="text-xs text-muted-foreground">
                  JPG, PNG, WebP, MP4, PDF (máx. 10MB)
                </p>
                <Button type="button" variant="outline" className="mt-4">
                  Seleccionar archivos
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Observaciones */}
          <Card>
            <CardHeader>
              <CardTitle>Observaciones Generales</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={formData.observations}
                onChange={(e) => setFormData({ ...formData, observations: e.target.value })}
                placeholder="Observaciones adicionales sobre la consulta"
                rows={4}
              />
            </CardContent>
          </Card>

          {/* Botones de acción */}
          <div className="flex justify-end gap-4">
              <Button asChild variant="outline">
                <Link href={`/patients/${id}/consultations`}>
                Cancelar
                </Link>
              </Button>
            <Button type="submit" disabled={isSubmitting}>
              <Save className="mr-2 h-4 w-4" />
              {isSubmitting ? "Guardando..." : "Guardar Consulta"}
            </Button>
          </div>
        </form>
      </div>
    </MainLayout>
  )
}

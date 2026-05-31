"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { MainLayout } from "@/components/layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PageHeader } from "@/components/ui/page-header"
import { SubmitButton } from "@/components/ui/submit-button"
import { Save, Upload, PawPrint, User } from "lucide-react"
import { useData } from "@/lib/data-context"
import { generateId } from "@/lib/formatters"
import { SPECIES_LABELS, SEX_LABELS } from "@/lib/constants"
import type { Patient, Tutor } from "@/lib/types"

interface FormErrors {
  [key: string]: string
}

export default function NewPatientPage() {
  const router = useRouter()
  const { addPatient } = useData()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})

  const [patientData, setPatientData] = useState({
    name: "",
    species: "",
    breed: "",
    sex: "",
    birthDate: "",
    weight: "",
    color: "",
    observations: "",
  })

  const [tutorData, setTutorData] = useState({
    fullName: "",
    phone: "",
    whatsapp: "",
    email: "",
    address: "",
  })

  const handlePatientChange = useCallback((field: string, value: string) => {
    setPatientData((prev) => ({ ...prev, [field]: value }))
    // Limpiar error del campo al escribir
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }, [errors])

  const handleTutorChange = useCallback((field: string, value: string) => {
    setTutorData((prev) => ({ ...prev, [field]: value }))
    if (errors[`tutor.${field}`]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[`tutor.${field}`]
        return newErrors
      })
    }
  }, [errors])

  const validateForm = useCallback((): boolean => {
    const newErrors: FormErrors = {}
    
    if (!patientData.name.trim()) {
      newErrors.name = "El nombre es requerido"
    }
    if (!patientData.species) {
      newErrors.species = "La especie es requerida"
    }
    if (!patientData.breed.trim()) {
      newErrors.breed = "La raza es requerida"
    }
    if (!patientData.sex) {
      newErrors.sex = "El sexo es requerido"
    }
    if (!tutorData.fullName.trim()) {
      newErrors["tutor.fullName"] = "El nombre del tutor es requerido"
    }
    if (!tutorData.phone.trim()) {
      newErrors["tutor.phone"] = "El teléfono es requerido"
    } else if (tutorData.phone.replace(/\D/g, "").length < 10) {
      newErrors["tutor.phone"] = "El teléfono debe tener al menos 10 dígitos"
    }
    if (tutorData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(tutorData.email)) {
      newErrors["tutor.email"] = "Email inválido"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [patientData, tutorData])

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      const tutor: Tutor = {
        id: generateId("tutor"),
        fullName: tutorData.fullName,
        phone: tutorData.phone,
        whatsapp: tutorData.whatsapp || tutorData.phone,
        email: tutorData.email,
        address: tutorData.address,
      }

      const patient: Patient = {
        id: generateId("patient"),
        name: patientData.name,
        species: patientData.species as Patient["species"],
        breed: patientData.breed,
        sex: patientData.sex as Patient["sex"],
        birthDate: patientData.birthDate || new Date().toISOString().split("T")[0],
        weight: parseFloat(patientData.weight) || 0,
        color: patientData.color,
        observations: patientData.observations,
        tutorId: tutor.id,
        tutor,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      // Simular delay de red
      await new Promise((resolve) => setTimeout(resolve, 500))
      
      addPatient(patient)
      router.push("/patients")
    } catch (error) {
      console.error("Error al guardar paciente:", error)
    } finally {
      setIsSubmitting(false)
    }
  }, [validateForm, patientData, tutorData, addPatient, router])

  return (
    <MainLayout>
      <div className="mx-auto max-w-4xl space-y-6">
        <PageHeader
          title="Registrar Paciente"
          description="Ingresa los datos del nuevo paciente y su tutor"
          backHref="/patients"
        />

        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          {/* Datos de la mascota */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PawPrint className="h-5 w-5 text-primary" aria-hidden="true" />
                Datos de la Mascota
              </CardTitle>
              <CardDescription>
                Información básica del paciente
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col items-center gap-4 sm:flex-row">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-border bg-muted">
                  <Upload className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
                </div>
                <div className="text-center sm:text-left">
                  <Button type="button" variant="outline" size="sm">
                    Subir foto
                  </Button>
                  <p className="mt-1 text-xs text-muted-foreground">
                    JPG, PNG o WebP. Máximo 5MB.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Nombre <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    value={patientData.name}
                    onChange={(e) => handlePatientChange("name", e.target.value)}
                    placeholder="Nombre del paciente"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="text-sm text-destructive">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="species">
                    Especie <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={patientData.species}
                    onValueChange={(value) => handlePatientChange("species", value)}
                  >
                    <SelectTrigger 
                      id="species"
                      aria-invalid={!!errors.species}
                      aria-describedby={errors.species ? "species-error" : undefined}
                    >
                      <SelectValue placeholder="Seleccionar especie" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(SPECIES_LABELS).map(([value, label]) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.species && (
                    <p id="species-error" className="text-sm text-destructive">
                      {errors.species}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="breed">
                    Raza <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="breed"
                    value={patientData.breed}
                    onChange={(e) => handlePatientChange("breed", e.target.value)}
                    placeholder="Raza del paciente"
                    aria-invalid={!!errors.breed}
                    aria-describedby={errors.breed ? "breed-error" : undefined}
                  />
                  {errors.breed && (
                    <p id="breed-error" className="text-sm text-destructive">
                      {errors.breed}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sex">
                    Sexo <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={patientData.sex}
                    onValueChange={(value) => handlePatientChange("sex", value)}
                  >
                    <SelectTrigger 
                      id="sex"
                      aria-invalid={!!errors.sex}
                      aria-describedby={errors.sex ? "sex-error" : undefined}
                    >
                      <SelectValue placeholder="Seleccionar sexo" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(SEX_LABELS).map(([value, label]) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.sex && (
                    <p id="sex-error" className="text-sm text-destructive">
                      {errors.sex}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="birthDate">Fecha de Nacimiento</Label>
                  <Input
                    id="birthDate"
                    type="date"
                    value={patientData.birthDate}
                    onChange={(e) => handlePatientChange("birthDate", e.target.value)}
                    max={new Date().toISOString().split("T")[0]}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="weight">Peso (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    step="0.1"
                    min="0"
                    value={patientData.weight}
                    onChange={(e) => handlePatientChange("weight", e.target.value)}
                    placeholder="0.0"
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="color">Color</Label>
                  <Input
                    id="color"
                    value={patientData.color}
                    onChange={(e) => handlePatientChange("color", e.target.value)}
                    placeholder="Descripción del color"
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="observations">Observaciones</Label>
                  <Textarea
                    id="observations"
                    value={patientData.observations}
                    onChange={(e) => handlePatientChange("observations", e.target.value)}
                    placeholder="Observaciones adicionales sobre el paciente"
                    rows={3}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Datos del tutor */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-accent" aria-hidden="true" />
                Datos del Tutor
              </CardTitle>
              <CardDescription>
                Información de contacto del propietario
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="tutorName">
                    Nombre Completo <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="tutorName"
                    value={tutorData.fullName}
                    onChange={(e) => handleTutorChange("fullName", e.target.value)}
                    placeholder="Nombre completo del tutor"
                    aria-invalid={!!errors["tutor.fullName"]}
                    aria-describedby={errors["tutor.fullName"] ? "tutorName-error" : undefined}
                  />
                  {errors["tutor.fullName"] && (
                    <p id="tutorName-error" className="text-sm text-destructive">
                      {errors["tutor.fullName"]}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">
                    Teléfono <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={tutorData.phone}
                    onChange={(e) => handleTutorChange("phone", e.target.value)}
                    placeholder="555-123-4567"
                    aria-invalid={!!errors["tutor.phone"]}
                    aria-describedby={errors["tutor.phone"] ? "phone-error" : undefined}
                  />
                  {errors["tutor.phone"] && (
                    <p id="phone-error" className="text-sm text-destructive">
                      {errors["tutor.phone"]}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="whatsapp">WhatsApp</Label>
                  <Input
                    id="whatsapp"
                    type="tel"
                    value={tutorData.whatsapp}
                    onChange={(e) => handleTutorChange("whatsapp", e.target.value)}
                    placeholder="555-123-4567"
                  />
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="email">Correo Electrónico</Label>
                  <Input
                    id="email"
                    type="email"
                    value={tutorData.email}
                    onChange={(e) => handleTutorChange("email", e.target.value)}
                    placeholder="correo@ejemplo.com"
                    aria-invalid={!!errors["tutor.email"]}
                    aria-describedby={errors["tutor.email"] ? "email-error" : undefined}
                  />
                  {errors["tutor.email"] && (
                    <p id="email-error" className="text-sm text-destructive">
                      {errors["tutor.email"]}
                    </p>
                  )}
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="address">Dirección</Label>
                  <Textarea
                    id="address"
                    value={tutorData.address}
                    onChange={(e) => handleTutorChange("address", e.target.value)}
                    placeholder="Dirección completa"
                    rows={2}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Botones de acción */}
          <div className="flex flex-col-reverse gap-4 sm:flex-row sm:justify-end">
              <Button asChild variant="outline" className="w-full sm:w-auto">
                <Link href="/patients">
                Cancelar
                </Link>
              </Button>
            <SubmitButton isLoading={isSubmitting} loadingText="Guardando..." className="w-full sm:w-auto">
              <Save className="mr-2 h-4 w-4" aria-hidden="true" />
              Guardar Paciente
            </SubmitButton>
          </div>
        </form>
      </div>
    </MainLayout>
  )
}

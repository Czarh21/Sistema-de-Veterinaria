import { z } from "zod"

// Esquema de validación para Tutor
export const tutorSchema = z.object({
  fullName: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  phone: z.string().min(10, "El teléfono debe tener al menos 10 dígitos"),
  whatsapp: z.string().optional(),
  email: z.string().email("Email inválido").optional().or(z.literal("")),
  address: z.string().optional(),
})

// Esquema de validación para Paciente
export const patientSchema = z.object({
  name: z.string().min(1, "El nombre es requerido"),
  species: z.enum(["perro", "gato", "ave", "reptil", "otro"], {
    errorMap: () => ({ message: "Selecciona una especie válida" }),
  }),
  breed: z.string().min(1, "La raza es requerida"),
  sex: z.enum(["macho", "hembra"], {
    errorMap: () => ({ message: "Selecciona un sexo válido" }),
  }),
  birthDate: z.string().optional(),
  weight: z.number().positive("El peso debe ser positivo").optional(),
  color: z.string().optional(),
  observations: z.string().optional(),
  photoUrl: z.string().url().optional().or(z.literal("")),
})

// Esquema de validación para signos vitales
export const vitalSignsSchema = z.object({
  weight: z.number().positive("El peso debe ser positivo"),
  temperature: z.number().min(35).max(45).optional(),
  heartRate: z.number().positive().optional(),
  respiratoryRate: z.number().positive().optional(),
  mentalState: z.string().optional(),
  bodyCondition: z.string().optional(),
  mucous: z.string().optional(),
  pulse: z.string().optional(),
  capillaryRefillTime: z.string().optional(),
  coughReflex: z.string().optional(),
  swallowReflex: z.string().optional(),
  dehydrationPercentage: z.number().min(0).max(100).optional(),
  lymphNodes: z.string().optional(),
  abdominalPalpation: z.string().optional(),
  skinAndCoat: z.string().optional(),
})

// Esquema de validación para diagnóstico
export const diagnosisSchema = z.object({
  problemList: z.string().optional(),
  presumptiveDiagnosis: z.string().optional(),
  finalDiagnosis: z.string().optional(),
  suggestedLabTests: z.string().optional(),
  medicalNotes: z.string().optional(),
})

// Esquema de validación para tratamiento
export const treatmentSchema = z.object({
  medication: z.string().min(1, "El medicamento es requerido"),
  dose: z.string().min(1, "La dosis es requerida"),
  route: z.string().min(1, "La vía es requerida"),
  frequency: z.string().min(1, "La frecuencia es requerida"),
  duration: z.string().min(1, "La duración es requerida"),
  instructions: z.string().optional(),
})

// Esquema de validación para prescripción
export const prescriptionSchema = z.object({
  medication: z.string().min(1, "El medicamento es requerido"),
  presentation: z.string().optional(),
  dose: z.string().min(1, "La dosis es requerida"),
  frequency: z.string().min(1, "La frecuencia es requerida"),
  duration: z.string().min(1, "La duración es requerida"),
  specialInstructions: z.string().optional(),
})

// Esquema de validación para consulta
export const consultationSchema = z.object({
  date: z.string().min(1, "La fecha es requerida"),
  veterinarianId: z.string().min(1, "Selecciona un veterinario"),
  serviceType: z.string().min(1, "Selecciona un tipo de servicio"),
  consultationReason: z.string().min(1, "El motivo de consulta es requerido"),
  clinicalHistory: z.string().optional(),
  anamnesis: z.string().optional(),
  observations: z.string().optional(),
  vitalSigns: vitalSignsSchema.optional(),
  diagnosis: diagnosisSchema.optional(),
  treatments: z.array(treatmentSchema).optional(),
  prescriptions: z.array(prescriptionSchema).optional(),
})

// Esquema de validación para vacuna
export const vaccineSchema = z.object({
  patientId: z.string().min(1, "El paciente es requerido"),
  date: z.string().min(1, "La fecha es requerida"),
  description: z.string().min(1, "La descripción es requerida"),
  laboratory: z.string().optional(),
  lot: z.string().optional(),
  expiryDate: z.string().optional(),
  nextVaccine: z.string().optional(),
  nextVaccineDate: z.string().optional(),
  weight: z.number().positive().optional(),
  veterinarianId: z.string().min(1, "Selecciona un veterinario"),
  observations: z.string().optional(),
})

// Esquema de validación para desparasitación
export const dewormingSchema = z.object({
  patientId: z.string().min(1, "El paciente es requerido"),
  date: z.string().min(1, "La fecha es requerida"),
  description: z.string().min(1, "La descripción es requerida"),
  lot: z.string().optional(),
  nextApplicationDate: z.string().optional(),
  weight: z.number().positive().optional(),
  observations: z.string().optional(),
})

// Esquema de validación para usuario
export const userSchema = z.object({
  fullName: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  cedula: z.string().optional(),
  faculty: z.string().optional(),
  email: z.string().email("Email inválido"),
  role: z.enum(["admin", "veterinarian", "reception"], {
    errorMap: () => ({ message: "Selecciona un rol válido" }),
  }),
})

// Helper para validar formularios
export function validateForm<T>(schema: z.ZodSchema<T>, data: unknown): { success: true; data: T } | { success: false; errors: Record<string, string> } {
  const result = schema.safeParse(data)
  
  if (result.success) {
    return { success: true, data: result.data }
  }
  
  const errors: Record<string, string> = {}
  result.error.errors.forEach((error) => {
    const path = error.path.join(".")
    errors[path] = error.message
  })
  
  return { success: false, errors }
}

// Types exportados desde los schemas
export type TutorFormData = z.infer<typeof tutorSchema>
export type PatientFormData = z.infer<typeof patientSchema>
export type ConsultationFormData = z.infer<typeof consultationSchema>
export type VaccineFormData = z.infer<typeof vaccineSchema>
export type DewormingFormData = z.infer<typeof dewormingSchema>
export type UserFormData = z.infer<typeof userSchema>

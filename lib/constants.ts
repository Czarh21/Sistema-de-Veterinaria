// Etiquetas de especies
export const SPECIES_LABELS: Record<string, string> = {
  perro: "Perro",
  gato: "Gato",
  ave: "Ave",
  reptil: "Reptil",
  otro: "Otro",
}

// Etiquetas de sexo
export const SEX_LABELS: Record<string, string> = {
  macho: "Macho",
  hembra: "Hembra",
}

// Etiquetas de roles
export const ROLE_LABELS: Record<string, string> = {
  admin: "Administrador",
  veterinarian: "Veterinario",
  reception: "Recepción",
}

// Tipos de servicio de consulta
export const SERVICE_TYPES = [
  { value: "consulta_general", label: "Consulta General" },
  { value: "urgencia", label: "Urgencia" },
  { value: "vacunacion", label: "Vacunación" },
  { value: "desparasitacion", label: "Desparasitación" },
  { value: "cirugia", label: "Cirugía" },
  { value: "seguimiento", label: "Seguimiento" },
  { value: "especializada", label: "Consulta Especializada" },
]

// Estados de consulta
export const CONSULTATION_STATUS = [
  { value: "scheduled", label: "Programada", color: "bg-blue-100 text-blue-800" },
  { value: "in_progress", label: "En Progreso", color: "bg-yellow-100 text-yellow-800" },
  { value: "completed", label: "Completada", color: "bg-green-100 text-green-800" },
  { value: "cancelled", label: "Cancelada", color: "bg-red-100 text-red-800" },
]

// Tipos de servicio de estética
export const GROOMING_TYPES = [
  { value: "baño", label: "Baño" },
  { value: "baño_estetica", label: "Baño + Estética" },
  { value: "limpieza_dental", label: "Limpieza Dental" },
]

// Tipos de documento
export const DOCUMENT_TYPES = [
  { value: "health_certificate", label: "Certificado de Salud" },
  { value: "surgery_consent", label: "Consentimiento de Cirugía" },
  { value: "hospitalization_letter", label: "Carta de Hospitalización" },
  { value: "voluntary_discharge", label: "Alta Voluntaria" },
  { value: "euthanasia_authorization", label: "Autorización de Eutanasia" },
  { value: "procedure_authorization", label: "Autorización de Procedimiento" },
  { value: "coproparasitoscopic_exam", label: "Examen Coproparasitoscópico" },
]

// Condiciones corporales
export const BODY_CONDITIONS = [
  { value: "1/9", label: "1/9 - Emaciado" },
  { value: "2/9", label: "2/9 - Muy delgado" },
  { value: "3/9", label: "3/9 - Delgado" },
  { value: "4/9", label: "4/9 - Bajo peso" },
  { value: "5/9", label: "5/9 - Ideal" },
  { value: "6/9", label: "6/9 - Sobrepeso leve" },
  { value: "7/9", label: "7/9 - Sobrepeso" },
  { value: "8/9", label: "8/9 - Obeso" },
  { value: "9/9", label: "9/9 - Obesidad mórbida" },
]

// Vías de administración
export const ADMINISTRATION_ROUTES = [
  { value: "oral", label: "Oral" },
  { value: "subcutanea", label: "Subcutánea" },
  { value: "intramuscular", label: "Intramuscular" },
  { value: "intravenosa", label: "Intravenosa" },
  { value: "topica", label: "Tópica" },
  { value: "oftalmica", label: "Oftálmica" },
  { value: "otica", label: "Ótica" },
  { value: "rectal", label: "Rectal" },
]

// Frecuencias de medicación
export const MEDICATION_FREQUENCIES = [
  { value: "cada_6_horas", label: "Cada 6 horas" },
  { value: "cada_8_horas", label: "Cada 8 horas" },
  { value: "cada_12_horas", label: "Cada 12 horas" },
  { value: "cada_24_horas", label: "Cada 24 horas" },
  { value: "cada_48_horas", label: "Cada 48 horas" },
  { value: "semanalmente", label: "Semanalmente" },
  { value: "mensualmente", label: "Mensualmente" },
  { value: "segun_necesidad", label: "Según necesidad" },
]

// Colores para gráficos
export const CHART_COLORS = {
  primary: "hsl(var(--primary))",
  secondary: "hsl(var(--secondary))",
  accent: "hsl(var(--accent))",
  muted: "hsl(var(--muted))",
  chart1: "hsl(var(--chart-1))",
  chart2: "hsl(var(--chart-2))",
  chart3: "hsl(var(--chart-3))",
  chart4: "hsl(var(--chart-4))",
  chart5: "hsl(var(--chart-5))",
}

// Límites de paginación
export const PAGINATION = {
  defaultPageSize: 10,
  pageSizeOptions: [10, 25, 50, 100],
}

// Configuración de almacenamiento (para Supabase Storage)
export const STORAGE_CONFIG = {
  maxFileSize: 5 * 1024 * 1024, // 5MB
  allowedImageTypes: ["image/jpeg", "image/png", "image/webp"],
  allowedDocumentTypes: ["application/pdf", "image/jpeg", "image/png"],
  buckets: {
    patientPhotos: "patient-photos",
    consultationFiles: "consultation-files",
    documents: "documents",
  },
}

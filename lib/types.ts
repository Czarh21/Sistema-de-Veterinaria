export interface Tutor {
  id: string
  fullName: string
  phone: string
  whatsapp: string
  email: string
  address: string
}

export interface Patient {
  id: string
  name: string
  species: "perro" | "gato" | "ave" | "reptil" | "otro"
  breed: string
  sex: "macho" | "hembra"
  birthDate: string
  weight: number
  color: string
  photoUrl?: string
  observations?: string
  tutorId: string
  tutor?: Tutor
  createdAt: string
  updatedAt: string
}

export interface VitalSigns {
  weight: number
  mentalState: string
  bodyCondition: string
  mucous: string
  heartRate: number
  pulse: string
  capillaryRefillTime: string
  respiratoryRate: number
  coughReflex: string
  swallowReflex: string
  dehydrationPercentage: number
  lymphNodes: string
  abdominalPalpation: string
  skinAndCoat: string
  temperature: number
}

export interface Diagnosis {
  problemList: string
  presumptiveDiagnosis: string
  finalDiagnosis: string
  suggestedLabTests: string
  medicalNotes: string
}

export interface Treatment {
  id: string
  medication: string
  dose: string
  route: string
  frequency: string
  duration: string
  instructions: string
}

export interface Prescription {
  id: string
  medication: string
  presentation: string
  dose: string
  frequency: string
  duration: string
  specialInstructions: string
}

export interface ConsultationFile {
  id: string
  consultationId: string
  fileName: string
  fileType: "image" | "video" | "pdf"
  fileUrl: string
  description: string
  uploadedBy: string
  uploadedAt: string
}

export interface Consultation {
  id: string
  patientId: string
  date: string
  veterinarianId: string
  veterinarianName: string
  serviceType: string
  consultationReason: string
  clinicalHistory: string
  anamnesis: string
  observations: string
  vitalSigns: VitalSigns
  diagnosis: Diagnosis
  treatments: Treatment[]
  prescriptions: Prescription[]
  files: ConsultationFile[]
  status: "completed" | "in-progress" | "scheduled"
  createdAt: string
  updatedAt: string
}

export interface FollowUp {
  id: string
  consultationId: string
  date: string
  veterinarianId: string
  veterinarianName: string
  evolution: string
  observations: string
  newTreatment?: Treatment
  files: ConsultationFile[]
  createdAt: string
}

export interface Vaccine {
  id: string
  patientId: string
  date: string
  description: string
  laboratory: string
  lot: string
  expiryDate: string
  nextVaccine: string
  nextVaccineDate: string
  weight: number
  veterinarianId: string
  veterinarianName: string
  observations: string
}

export interface Deworming {
  id: string
  patientId: string
  date: string
  description: string
  lot: string
  nextApplicationDate: string
  weight: number
  observations: string
}

export interface GroomingService {
  id: string
  patientId: string
  serviceType: "baño" | "baño_estetica" | "limpieza_dental"
  furType: string
  date: string
  attendant: string
  weight: number
  notes: string
  beforePhotoUrl?: string
  afterPhotoUrl?: string
}

export interface User {
  id: string
  fullName: string
  cedula: string
  faculty: string
  facultyLogoUrl?: string
  email: string
  role: "admin" | "veterinarian" | "reception"
  isActive?: boolean
  createdAt: string
}

export interface AuditLog {
  id: string
  userId: string
  userName: string
  action: "create" | "update" | "delete"
  entityType: string
  entityId: string
  fieldModified?: string
  previousValue?: string
  newValue?: string
  timestamp: string
}

export type DocumentType = 
  | "health_certificate"
  | "surgery_consent"
  | "hospitalization_letter"
  | "voluntary_discharge"
  | "euthanasia_authorization"
  | "procedure_authorization"
  | "coproparasitoscopic_exam"

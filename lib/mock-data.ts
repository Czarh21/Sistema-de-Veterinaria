import type { Patient, Tutor, Consultation, Vaccine, Deworming, GroomingService, User, AuditLog, FollowUp } from "./types"

export const mockTutors: Tutor[] = [
  {
    id: "tutor-1",
    fullName: "María García López",
    phone: "555-123-4567",
    whatsapp: "555-123-4567",
    email: "maria.garcia@email.com",
    address: "Calle Principal #123, Col. Centro"
  },
  {
    id: "tutor-2",
    fullName: "Carlos Rodríguez Hernández",
    phone: "555-987-6543",
    whatsapp: "555-987-6543",
    email: "carlos.rodriguez@email.com",
    address: "Av. Reforma #456, Col. Moderna"
  },
  {
    id: "tutor-3",
    fullName: "Ana Martínez Sánchez",
    phone: "555-456-7890",
    whatsapp: "555-456-7890",
    email: "ana.martinez@email.com",
    address: "Blvd. Norte #789, Col. Industrial"
  }
]

export const mockPatients: Patient[] = [
  {
    id: "patient-1",
    name: "Max",
    species: "perro",
    breed: "Golden Retriever",
    sex: "macho",
    birthDate: "2020-03-15",
    weight: 32.5,
    color: "Dorado",
    photoUrl: "/placeholder.jpg",
    observations: "Paciente muy amigable, le gusta jugar",
    tutorId: "tutor-1",
    tutor: mockTutors[0],
    createdAt: "2023-01-10T10:00:00Z",
    updatedAt: "2024-05-20T14:30:00Z"
  },
  {
    id: "patient-2",
    name: "Luna",
    species: "gato",
    breed: "Siamés",
    sex: "hembra",
    birthDate: "2021-07-22",
    weight: 4.2,
    color: "Crema con puntos oscuros",
    photoUrl: "/placeholder.jpg",
    observations: "Nerviosa en consulta, manejar con cuidado",
    tutorId: "tutor-2",
    tutor: mockTutors[1],
    createdAt: "2023-03-15T09:00:00Z",
    updatedAt: "2024-05-18T11:00:00Z"
  },
  {
    id: "patient-3",
    name: "Rocky",
    species: "perro",
    breed: "Bulldog Francés",
    sex: "macho",
    birthDate: "2019-11-08",
    weight: 12.8,
    color: "Atigrado",
    photoUrl: "/placeholder.jpg",
    observations: "Problemas respiratorios ocasionales",
    tutorId: "tutor-1",
    tutor: mockTutors[0],
    createdAt: "2022-06-20T08:00:00Z",
    updatedAt: "2024-05-22T16:00:00Z"
  },
  {
    id: "patient-4",
    name: "Michi",
    species: "gato",
    breed: "Persa",
    sex: "hembra",
    birthDate: "2022-02-14",
    weight: 3.8,
    color: "Blanco",
    photoUrl: "/placeholder.jpg",
    tutorId: "tutor-3",
    tutor: mockTutors[2],
    createdAt: "2023-08-01T12:00:00Z",
    updatedAt: "2024-05-15T09:30:00Z"
  },
  {
    id: "patient-5",
    name: "Toby",
    species: "perro",
    breed: "Chihuahua",
    sex: "macho",
    birthDate: "2020-09-03",
    weight: 2.1,
    color: "Café claro",
    tutorId: "tutor-2",
    tutor: mockTutors[1],
    createdAt: "2023-02-28T14:00:00Z",
    updatedAt: "2024-05-10T10:00:00Z"
  }
]

export const mockUsers: User[] = [
  {
    id: "user-1",
    fullName: "Dr. Roberto Méndez Flores",
    cedula: "12345678",
    faculty: "UNAM - Facultad de Medicina Veterinaria",
    email: "dr.mendez@medicalvet.com",
    role: "admin",
    createdAt: "2022-01-01T00:00:00Z"
  },
  {
    id: "user-2",
    fullName: "Dra. Patricia Vega Torres",
    cedula: "87654321",
    faculty: "UAM - Medicina Veterinaria",
    email: "dra.vega@medicalvet.com",
    role: "veterinarian",
    createdAt: "2022-06-15T00:00:00Z"
  },
  {
    id: "user-3",
    fullName: "Laura Jiménez Ruiz",
    cedula: "11223344",
    faculty: "",
    email: "laura.jimenez@medicalvet.com",
    role: "reception",
    createdAt: "2023-01-20T00:00:00Z"
  }
]

export const mockConsultations: Consultation[] = [
  {
    id: "consultation-1",
    patientId: "patient-1",
    date: "2024-05-20T10:30:00Z",
    veterinarianId: "user-1",
    veterinarianName: "Dr. Roberto Méndez Flores",
    serviceType: "Consulta general",
    consultationReason: "Revisión anual y vacunación",
    clinicalHistory: "Sin antecedentes de enfermedad grave. Vacunas al día hasta 2023.",
    anamnesis: "Propietario reporta que el paciente come bien, está activo y sin cambios de comportamiento.",
    observations: "Paciente cooperativo durante la consulta",
    vitalSigns: {
      weight: 32.5,
      mentalState: "Alerta y activo",
      bodyCondition: "5/9 - Ideal",
      mucous: "Rosadas, húmedas",
      heartRate: 90,
      pulse: "Fuerte y regular",
      capillaryRefillTime: "< 2 segundos",
      respiratoryRate: 18,
      coughReflex: "Negativo",
      swallowReflex: "Normal",
      dehydrationPercentage: 0,
      lymphNodes: "Sin alteraciones",
      abdominalPalpation: "Sin dolor, órganos normales",
      skinAndCoat: "Pelaje brillante, sin lesiones",
      temperature: 38.5
    },
    diagnosis: {
      problemList: "Ninguno identificado",
      presumptiveDiagnosis: "Paciente clínicamente sano",
      finalDiagnosis: "Paciente sano - apto para vacunación",
      suggestedLabTests: "Hemograma anual recomendado",
      medicalNotes: "Se recomienda continuar con dieta actual y ejercicio regular"
    },
    treatments: [
      {
        id: "treatment-1",
        medication: "Vacuna Séxtuple",
        dose: "1 ml",
        route: "Subcutánea",
        frequency: "Dosis única",
        duration: "Anual",
        instructions: "Aplicada en región escapular derecha"
      }
    ],
    prescriptions: [],
    files: [],
    status: "completed",
    createdAt: "2024-05-20T10:30:00Z",
    updatedAt: "2024-05-20T11:00:00Z"
  },
  {
    id: "consultation-2",
    patientId: "patient-2",
    date: "2024-05-18T14:00:00Z",
    veterinarianId: "user-2",
    veterinarianName: "Dra. Patricia Vega Torres",
    serviceType: "Consulta de urgencia",
    consultationReason: "Vómito y diarrea desde hace 2 días",
    clinicalHistory: "Paciente con historial de sensibilidad gastrointestinal",
    anamnesis: "Propietario reporta vómito amarillento x3 al día, diarrea líquida, apetito disminuido",
    observations: "Paciente decaída, se observa deshidratación leve",
    vitalSigns: {
      weight: 4.0,
      mentalState: "Deprimido leve",
      bodyCondition: "4/9 - Bajo peso leve",
      mucous: "Pálidas, ligeramente secas",
      heartRate: 180,
      pulse: "Rápido, débil",
      capillaryRefillTime: "2-3 segundos",
      respiratoryRate: 28,
      coughReflex: "Negativo",
      swallowReflex: "Normal",
      dehydrationPercentage: 5,
      lymphNodes: "Sin alteraciones",
      abdominalPalpation: "Dolor leve en abdomen medio",
      skinAndCoat: "Elasticidad disminuida",
      temperature: 39.2
    },
    diagnosis: {
      problemList: "Vómito, diarrea, deshidratación leve, anorexia parcial",
      presumptiveDiagnosis: "Gastroenteritis aguda",
      finalDiagnosis: "Gastroenteritis de origen alimentario",
      suggestedLabTests: "Coprológico, hemograma si no mejora en 48h",
      medicalNotes: "Probable causa: cambio de alimento según propietario"
    },
    treatments: [
      {
        id: "treatment-2",
        medication: "Metoclopramida",
        dose: "0.2 mg/kg",
        route: "Subcutánea",
        frequency: "Cada 12 horas",
        duration: "3 días",
        instructions: "Antiemético"
      },
      {
        id: "treatment-3",
        medication: "Solución Hartmann",
        dose: "50 ml",
        route: "Subcutánea",
        frequency: "Dosis única",
        duration: "Hoy",
        instructions: "Rehidratación"
      }
    ],
    prescriptions: [
      {
        id: "prescription-1",
        medication: "Metronidazol",
        presentation: "Suspensión 250mg/5ml",
        dose: "15 mg/kg",
        frequency: "Cada 12 horas",
        duration: "7 días",
        specialInstructions: "Administrar con alimento"
      },
      {
        id: "prescription-2",
        medication: "Probióticos felinos",
        presentation: "Sobre 2g",
        dose: "1 sobre",
        frequency: "Cada 24 horas",
        duration: "14 días",
        specialInstructions: "Mezclar con alimento húmedo"
      }
    ],
    files: [
      {
        id: "file-1",
        consultationId: "consultation-2",
        fileName: "abdomen_palpacion.jpg",
        fileType: "image",
        fileUrl: "/placeholder.jpg",
        description: "Foto durante palpación abdominal",
        uploadedBy: "Dra. Patricia Vega Torres",
        uploadedAt: "2024-05-18T14:30:00Z"
      }
    ],
    status: "completed",
    createdAt: "2024-05-18T14:00:00Z",
    updatedAt: "2024-05-18T15:00:00Z"
  },
  {
    id: "consultation-3",
    patientId: "patient-3",
    date: "2024-05-22T09:00:00Z",
    veterinarianId: "user-1",
    veterinarianName: "Dr. Roberto Méndez Flores",
    serviceType: "Consulta especializada",
    consultationReason: "Dificultad respiratoria aumentada",
    clinicalHistory: "Bulldog francés con síndrome braquicefálico conocido",
    anamnesis: "Propietario nota ronquidos más fuertes y fatiga al caminar distancias cortas",
    observations: "Paciente con estertores audibles sin estetoscopio",
    vitalSigns: {
      weight: 12.8,
      mentalState: "Alerta pero fatigado",
      bodyCondition: "6/9 - Sobrepeso leve",
      mucous: "Rosadas",
      heartRate: 110,
      pulse: "Normal",
      capillaryRefillTime: "< 2 segundos",
      respiratoryRate: 32,
      coughReflex: "Positivo leve",
      swallowReflex: "Normal",
      dehydrationPercentage: 0,
      lymphNodes: "Sin alteraciones",
      abdominalPalpation: "Normal",
      skinAndCoat: "Normal, pliegues faciales limpios",
      temperature: 38.8
    },
    diagnosis: {
      problemList: "Síndrome braquicefálico, sobrepeso, estertores",
      presumptiveDiagnosis: "Agravamiento de síndrome braquicefálico por sobrepeso",
      finalDiagnosis: "Síndrome obstructivo de vías aéreas braquicefálico grado II",
      suggestedLabTests: "Radiografía de tórax, endoscopía de vías aéreas",
      medicalNotes: "Considerar cirugía correctiva si no mejora con manejo conservador"
    },
    treatments: [],
    prescriptions: [],
    files: [],
    status: "completed",
    createdAt: "2024-05-22T09:00:00Z",
    updatedAt: "2024-05-22T10:00:00Z"
  }
]

export const mockFollowUps: FollowUp[] = [
  {
    id: "followup-1",
    consultationId: "consultation-2",
    date: "2024-05-20T10:00:00Z",
    veterinarianId: "user-2",
    veterinarianName: "Dra. Patricia Vega Torres",
    evolution: "Paciente muestra mejoría significativa. Vómito cesó, deposiciones más formadas.",
    observations: "Propietario reporta que recuperó el apetito. Hidratación adecuada.",
    files: [],
    createdAt: "2024-05-20T10:00:00Z"
  }
]

export const mockVaccines: Vaccine[] = [
  {
    id: "vaccine-1",
    patientId: "patient-1",
    date: "2024-05-20",
    description: "Vacuna Séxtuple Canina",
    laboratory: "MSD Animal Health",
    lot: "A1234567",
    expiryDate: "2025-03-15",
    nextVaccine: "Séxtuple Canina",
    nextVaccineDate: "2025-05-20",
    weight: 32.5,
    veterinarianId: "user-1",
    veterinarianName: "Dr. Roberto Méndez Flores",
    observations: "Sin reacciones adversas"
  },
  {
    id: "vaccine-2",
    patientId: "patient-1",
    date: "2024-05-20",
    description: "Vacuna Antirrábica",
    laboratory: "Zoetis",
    lot: "R9876543",
    expiryDate: "2025-06-30",
    nextVaccine: "Antirrábica",
    nextVaccineDate: "2025-05-20",
    weight: 32.5,
    veterinarianId: "user-1",
    veterinarianName: "Dr. Roberto Méndez Flores",
    observations: ""
  },
  {
    id: "vaccine-3",
    patientId: "patient-2",
    date: "2024-01-15",
    description: "Triple Felina",
    laboratory: "Boehringer",
    lot: "F5544332",
    expiryDate: "2025-01-10",
    nextVaccine: "Triple Felina",
    nextVaccineDate: "2025-01-15",
    weight: 4.1,
    veterinarianId: "user-2",
    veterinarianName: "Dra. Patricia Vega Torres",
    observations: "Paciente nervioso durante aplicación"
  }
]

export const mockDewormings: Deworming[] = [
  {
    id: "deworming-1",
    patientId: "patient-1",
    date: "2024-05-20",
    description: "Milbemax Perro Grande",
    lot: "D1122334",
    nextApplicationDate: "2024-08-20",
    weight: 32.5,
    observations: "Desparasitación trimestral"
  },
  {
    id: "deworming-2",
    patientId: "patient-2",
    date: "2024-04-10",
    description: "Milbemax Gato",
    lot: "C5566778",
    nextApplicationDate: "2024-07-10",
    weight: 4.2,
    observations: ""
  }
]

export const mockGroomingServices: GroomingService[] = [
  {
    id: "grooming-1",
    patientId: "patient-1",
    serviceType: "baño_estetica",
    furType: "Pelo largo",
    date: "2024-05-15",
    attendant: "Laura Jiménez Ruiz",
    weight: 32.5,
    notes: "Corte higiénico, limpieza de oídos"
  },
  {
    id: "grooming-2",
    patientId: "patient-4",
    serviceType: "baño",
    furType: "Pelo largo",
    date: "2024-05-18",
    attendant: "Laura Jiménez Ruiz",
    weight: 3.8,
    notes: "Baño medicado por dermatitis leve"
  }
]

export const mockAuditLogs: AuditLog[] = [
  {
    id: "log-1",
    userId: "user-1",
    userName: "Dr. Roberto Méndez Flores",
    action: "create",
    entityType: "consultation",
    entityId: "consultation-1",
    timestamp: "2024-05-20T10:30:00Z"
  },
  {
    id: "log-2",
    userId: "user-2",
    userName: "Dra. Patricia Vega Torres",
    action: "create",
    entityType: "consultation",
    entityId: "consultation-2",
    timestamp: "2024-05-18T14:00:00Z"
  },
  {
    id: "log-3",
    userId: "user-2",
    userName: "Dra. Patricia Vega Torres",
    action: "update",
    entityType: "consultation",
    entityId: "consultation-2",
    fieldModified: "diagnosis.finalDiagnosis",
    previousValue: "Gastroenteritis aguda",
    newValue: "Gastroenteritis de origen alimentario",
    timestamp: "2024-05-18T14:45:00Z"
  },
  {
    id: "log-4",
    userId: "user-3",
    userName: "Laura Jiménez Ruiz",
    action: "create",
    entityType: "patient",
    entityId: "patient-5",
    timestamp: "2024-05-10T10:00:00Z"
  }
]

// Citas de hoy (simuladas)
export const mockTodayAppointments = [
  {
    id: "apt-1",
    patientId: "patient-1",
    patientName: "Max",
    tutorName: "María García López",
    time: "09:00",
    type: "Consulta general",
    veterinarian: "Dr. Roberto Méndez Flores"
  },
  {
    id: "apt-2",
    patientId: "patient-4",
    patientName: "Michi",
    tutorName: "Ana Martínez Sánchez",
    time: "10:30",
    type: "Vacunación",
    veterinarian: "Dra. Patricia Vega Torres"
  },
  {
    id: "apt-3",
    patientId: "patient-3",
    patientName: "Rocky",
    tutorName: "María García López",
    time: "12:00",
    type: "Seguimiento",
    veterinarian: "Dr. Roberto Méndez Flores"
  }
]

export const mockTodayGrooming = [
  {
    id: "groom-today-1",
    patientId: "patient-2",
    patientName: "Luna",
    tutorName: "Carlos Rodríguez Hernández",
    time: "11:00",
    service: "Baño"
  },
  {
    id: "groom-today-2",
    patientId: "patient-5",
    patientName: "Toby",
    tutorName: "Carlos Rodríguez Hernández",
    time: "15:00",
    service: "Baño y estética"
  }
]

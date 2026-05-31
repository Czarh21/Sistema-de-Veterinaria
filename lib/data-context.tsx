"use client"

import { useState, createContext, useContext, ReactNode, useMemo, useCallback } from "react"
import { Patient, Consultation, Vaccine, Deworming, GroomingService, User } from "./types"
import { mockPatients, mockConsultations, mockVaccines, mockDewormings, mockGroomingServices, mockUsers } from "./mock-data"

interface DataContextType {
  // Data
  patients: Patient[]
  consultations: Consultation[]
  vaccines: Vaccine[]
  dewormings: Deworming[]
  groomingServices: GroomingService[]
  users: User[]
  
  // Patient operations
  addPatient: (patient: Patient) => void
  updatePatient: (id: string, patient: Partial<Patient>) => void
  deletePatient: (id: string) => void
  getPatientById: (id: string) => Patient | undefined
  
  // Consultation operations
  addConsultation: (consultation: Consultation) => void
  updateConsultation: (id: string, consultation: Partial<Consultation>) => void
  deleteConsultation: (id: string) => void
  getConsultationsByPatientId: (patientId: string) => Consultation[]
  
  // Vaccine operations
  addVaccine: (vaccine: Vaccine) => void
  updateVaccine: (id: string, vaccine: Partial<Vaccine>) => void
  deleteVaccine: (id: string) => void
  getVaccinesByPatientId: (patientId: string) => Vaccine[]
  
  // Deworming operations
  addDeworming: (deworming: Deworming) => void
  updateDeworming: (id: string, deworming: Partial<Deworming>) => void
  deleteDeworming: (id: string) => void
  getDewormingsByPatientId: (patientId: string) => Deworming[]
  
  // Grooming operations
  addGroomingService: (service: GroomingService) => void
  updateGroomingService: (id: string, service: Partial<GroomingService>) => void
  deleteGroomingService: (id: string) => void
  getGroomingServicesByPatientId: (patientId: string) => GroomingService[]
  
  // User operations
  addUser: (user: User) => void
  updateUser: (id: string, user: Partial<User>) => void
  deleteUser: (id: string) => void
  getUserById: (id: string) => User | undefined
  
  // Stats
  stats: {
    totalPatients: number
    totalConsultations: number
    pendingVaccines: number
    todayAppointments: number
  }
}

const DataContext = createContext<DataContextType | undefined>(undefined)

export function DataProvider({ children }: { children: ReactNode }) {
  const [patients, setPatients] = useState<Patient[]>(mockPatients)
  const [consultations, setConsultations] = useState<Consultation[]>(mockConsultations)
  const [vaccines, setVaccines] = useState<Vaccine[]>(mockVaccines)
  const [dewormings, setDewormings] = useState<Deworming[]>(mockDewormings)
  const [groomingServices, setGroomingServices] = useState<GroomingService[]>(mockGroomingServices)
  const [users, setUsers] = useState<User[]>(mockUsers)

  // Patient operations
  const addPatient = useCallback((patient: Patient) => {
    setPatients((prev) => [...prev, patient])
  }, [])

  const updatePatient = useCallback((id: string, patientData: Partial<Patient>) => {
    setPatients((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...patientData, updatedAt: new Date().toISOString() } : p))
    )
  }, [])

  const deletePatient = useCallback((id: string) => {
    setPatients((prev) => prev.filter((p) => p.id !== id))
  }, [])

  const getPatientById = useCallback((id: string) => {
    return patients.find((p) => p.id === id)
  }, [patients])

  // Consultation operations
  const addConsultation = useCallback((consultation: Consultation) => {
    setConsultations((prev) => [...prev, consultation])
  }, [])

  const updateConsultation = useCallback((id: string, consultationData: Partial<Consultation>) => {
    setConsultations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...consultationData, updatedAt: new Date().toISOString() } : c))
    )
  }, [])

  const deleteConsultation = useCallback((id: string) => {
    setConsultations((prev) => prev.filter((c) => c.id !== id))
  }, [])

  const getConsultationsByPatientId = useCallback((patientId: string) => {
    return consultations.filter((c) => c.patientId === patientId)
  }, [consultations])

  // Vaccine operations
  const addVaccine = useCallback((vaccine: Vaccine) => {
    setVaccines((prev) => [...prev, vaccine])
  }, [])

  const updateVaccine = useCallback((id: string, vaccineData: Partial<Vaccine>) => {
    setVaccines((prev) =>
      prev.map((v) => (v.id === id ? { ...v, ...vaccineData } : v))
    )
  }, [])

  const deleteVaccine = useCallback((id: string) => {
    setVaccines((prev) => prev.filter((v) => v.id !== id))
  }, [])

  const getVaccinesByPatientId = useCallback((patientId: string) => {
    return vaccines.filter((v) => v.patientId === patientId)
  }, [vaccines])

  // Deworming operations
  const addDeworming = useCallback((deworming: Deworming) => {
    setDewormings((prev) => [...prev, deworming])
  }, [])

  const updateDeworming = useCallback((id: string, dewormingData: Partial<Deworming>) => {
    setDewormings((prev) =>
      prev.map((d) => (d.id === id ? { ...d, ...dewormingData } : d))
    )
  }, [])

  const deleteDeworming = useCallback((id: string) => {
    setDewormings((prev) => prev.filter((d) => d.id !== id))
  }, [])

  const getDewormingsByPatientId = useCallback((patientId: string) => {
    return dewormings.filter((d) => d.patientId === patientId)
  }, [dewormings])

  // Grooming operations
  const addGroomingService = useCallback((service: GroomingService) => {
    setGroomingServices((prev) => [...prev, service])
  }, [])

  const updateGroomingService = useCallback((id: string, serviceData: Partial<GroomingService>) => {
    setGroomingServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...serviceData } : s))
    )
  }, [])

  const deleteGroomingService = useCallback((id: string) => {
    setGroomingServices((prev) => prev.filter((s) => s.id !== id))
  }, [])

  const getGroomingServicesByPatientId = useCallback((patientId: string) => {
    return groomingServices.filter((s) => s.patientId === patientId)
  }, [groomingServices])

  // User operations
  const addUser = useCallback((user: User) => {
    setUsers((prev) => [...prev, user])
  }, [])

  const updateUser = useCallback((id: string, userData: Partial<User>) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...userData } : u))
    )
  }, [])

  const deleteUser = useCallback((id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id))
  }, [])

  const getUserById = useCallback((id: string) => {
    return users.find((u) => u.id === id)
  }, [users])

  // Stats
  const stats = useMemo(() => {
    const today = new Date().toISOString().split("T")[0]
    const pendingVaccines = vaccines.filter((v) => {
      const nextDate = new Date(v.nextVaccineDate)
      return nextDate <= new Date()
    }).length

    return {
      totalPatients: patients.length,
      totalConsultations: consultations.length,
      pendingVaccines,
      todayAppointments: consultations.filter((c) => c.date.startsWith(today)).length,
    }
  }, [patients, consultations, vaccines])

  const value = useMemo(
    () => ({
      patients,
      consultations,
      vaccines,
      dewormings,
      groomingServices,
      users,
      addPatient,
      updatePatient,
      deletePatient,
      getPatientById,
      addConsultation,
      updateConsultation,
      deleteConsultation,
      getConsultationsByPatientId,
      addVaccine,
      updateVaccine,
      deleteVaccine,
      getVaccinesByPatientId,
      addDeworming,
      updateDeworming,
      deleteDeworming,
      getDewormingsByPatientId,
      addGroomingService,
      updateGroomingService,
      deleteGroomingService,
      getGroomingServicesByPatientId,
      addUser,
      updateUser,
      deleteUser,
      getUserById,
      stats,
    }),
    [
      patients,
      consultations,
      vaccines,
      dewormings,
      groomingServices,
      users,
      addPatient,
      updatePatient,
      deletePatient,
      getPatientById,
      addConsultation,
      updateConsultation,
      deleteConsultation,
      getConsultationsByPatientId,
      addVaccine,
      updateVaccine,
      deleteVaccine,
      getVaccinesByPatientId,
      addDeworming,
      updateDeworming,
      deleteDeworming,
      getDewormingsByPatientId,
      addGroomingService,
      updateGroomingService,
      deleteGroomingService,
      getGroomingServicesByPatientId,
      addUser,
      updateUser,
      deleteUser,
      getUserById,
      stats,
    ]
  )

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  const context = useContext(DataContext)
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider")
  }
  return context
}

// Helper hooks for specific data
export function usePatient(id: string) {
  const { getPatientById } = useData()
  return getPatientById(id)
}

export function usePatientConsultations(patientId: string) {
  const { getConsultationsByPatientId } = useData()
  return getConsultationsByPatientId(patientId)
}

export function usePatientVaccines(patientId: string) {
  const { getVaccinesByPatientId } = useData()
  return getVaccinesByPatientId(patientId)
}

export function usePatientDewormings(patientId: string) {
  const { getDewormingsByPatientId } = useData()
  return getDewormingsByPatientId(patientId)
}

export function useStats() {
  const { stats } = useData()
  return stats
}

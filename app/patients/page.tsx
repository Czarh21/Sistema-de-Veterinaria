"use client"

import { memo, useState, useMemo, useCallback, Suspense } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { MainLayout } from "@/components/layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { SearchFilter } from "@/components/ui/search-filter"
import { EmptyState } from "@/components/ui/empty-state"
import { PageHeader } from "@/components/ui/page-header"
import { TableSkeleton } from "@/components/ui/skeletons"
import { useData } from "@/lib/data-context"
import { calculateAge } from "@/lib/formatters"
import { SPECIES_LABELS, SEX_LABELS } from "@/lib/constants"
import { Plus, Dog, Cat, Bird, PawPrint } from "lucide-react"
import type { Patient } from "@/lib/types"

const speciesIcons: Record<string, React.ElementType> = {
  perro: Dog,
  gato: Cat,
  ave: Bird,
  reptil: PawPrint,
  otro: PawPrint,
}

// Componente de tarjeta de paciente memoizado
const PatientCard = memo(function PatientCard({ patient }: { patient: Patient }) {
  const SpeciesIcon = speciesIcons[patient.species] || PawPrint
  
  return (
    <Link href={`/patients/${patient.id}`} className="block group">
      <Card className="h-full transition-all group-hover:border-primary group-hover:shadow-md group-focus-visible:ring-2 group-focus-visible:ring-ring">
        <CardContent className="p-4">
          <div className="flex items-start gap-4">
            <Avatar className="h-16 w-16 shrink-0">
              <AvatarImage src={patient.photoUrl} alt={`Foto de ${patient.name}`} />
              <AvatarFallback className="bg-accent text-accent-foreground">
                <SpeciesIcon className="h-8 w-8" aria-hidden="true" />
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-semibold truncate">{patient.name}</h3>
                <Badge variant="outline" className="text-xs shrink-0">
                  {SPECIES_LABELS[patient.species] || patient.species}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground truncate">
                {patient.breed}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span>{calculateAge(patient.birthDate)}</span>
                <span>{patient.weight} kg</span>
                <span>{SEX_LABELS[patient.sex] || patient.sex}</span>
              </div>
              {patient.tutor && (
                <p className="text-xs text-muted-foreground truncate">
                  <span className="sr-only">Tutor:</span>
                  {patient.tutor.fullName}
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
})

function PatientsContent() {
  const searchParams = useSearchParams()
  const initialSearch = searchParams.get("search") || ""
  const { patients } = useData()
  
  const [searchQuery, setSearchQuery] = useState(initialSearch)
  const [speciesFilter, setSpeciesFilter] = useState<string>("all")

  const handleClearFilters = useCallback(() => {
    setSearchQuery("")
    setSpeciesFilter("all")
  }, [])

  const filteredPatients = useMemo(() => {
    return patients.filter((patient) => {
      const searchLower = searchQuery.toLowerCase()
      const matchesSearch =
        !searchQuery ||
        patient.name.toLowerCase().includes(searchLower) ||
        patient.tutor?.fullName?.toLowerCase().includes(searchLower) ||
        patient.breed.toLowerCase().includes(searchLower)

      const matchesSpecies =
        speciesFilter === "all" || patient.species === speciesFilter

      return matchesSearch && matchesSpecies
    })
  }, [patients, searchQuery, speciesFilter])

  const speciesOptions = [
    { value: "perro", label: "Perros" },
    { value: "gato", label: "Gatos" },
    { value: "ave", label: "Aves" },
    { value: "reptil", label: "Reptiles" },
    { value: "otro", label: "Otros" },
  ]

  return (
    <MainLayout>
      <div className="space-y-6">
        <PageHeader
          title="Pacientes"
          description="Gestiona los expedientes de tus pacientes"
          actions={
              <Button asChild>
                <Link href="/patients/new">
                <Plus className="mr-2 h-4 w-4" aria-hidden="true" />
                Nuevo Paciente
                </Link>
              </Button>
          }
        />

        <Card>
          <CardHeader>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="text-lg">
                Lista de Pacientes
                <span className="ml-2 text-sm font-normal text-muted-foreground">
                  ({filteredPatients.length} {filteredPatients.length === 1 ? "paciente" : "pacientes"})
                </span>
              </CardTitle>
            </div>
            <SearchFilter
              searchValue={searchQuery}
              onSearchChange={setSearchQuery}
              searchPlaceholder="Buscar por nombre, tutor o raza..."
              filters={[
                {
                  key: "species",
                  label: "Especie",
                  options: speciesOptions,
                  value: speciesFilter,
                  onChange: setSpeciesFilter,
                },
              ]}
              onClearAll={handleClearFilters}
            />
          </CardHeader>
          <CardContent>
            {filteredPatients.length === 0 ? (
              <EmptyState
                variant={searchQuery || speciesFilter !== "all" ? "search" : "default"}
                title={searchQuery || speciesFilter !== "all" ? "Sin resultados" : "No hay pacientes"}
                description={
                  searchQuery || speciesFilter !== "all"
                    ? "No se encontraron pacientes con los filtros aplicados"
                    : "Comienza registrando tu primer paciente"
                }
                action={
                  searchQuery || speciesFilter !== "all"
                    ? { label: "Limpiar filtros", onClick: handleClearFilters }
                    : { label: "Nuevo Paciente", href: "/patients/new" }
                }
              />
            ) : (
              <div 
                className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
                role="list"
                aria-label="Lista de pacientes"
              >
                {filteredPatients.map((patient) => (
                  <div key={patient.id} role="listitem">
                    <PatientCard patient={patient} />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}

export default function PatientsPage() {
  return (
    <Suspense fallback={
      <MainLayout>
        <div className="space-y-6">
          <div className="h-20" />
          <TableSkeleton rows={6} />
        </div>
      </MainLayout>
    }>
      <PatientsContent />
    </Suspense>
  )
}

"use client"

import Link from "next/link"
import { ArrowLeft, Phone, Mail, MapPin, Edit, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { calculateAge, getInitials, formatPhone } from "@/lib/formatters"
import { SPECIES_LABELS, SEX_LABELS } from "@/lib/constants"
import type { Patient } from "@/lib/types"

interface PatientHeaderProps {
  patient: Patient
}

export function PatientHeader({ patient }: PatientHeaderProps) {
  return (
    <header className="rounded-lg border border-border bg-card p-4 lg:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex items-center gap-4">
            <Button asChild variant="ghost" size="icon" className="shrink-0">
              <Link href="/patients" aria-label="Volver a la lista de pacientes">
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Button>

          <Avatar className="h-20 w-20 lg:h-24 lg:w-24">
            <AvatarImage src={patient.photoUrl} alt={`Foto de ${patient.name}`} />
            <AvatarFallback className="bg-accent text-accent-foreground text-2xl">
              {getInitials(patient.name)}
            </AvatarFallback>
          </Avatar>

          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold text-foreground">{patient.name}</h1>
              <Badge variant="outline">{SPECIES_LABELS[patient.species] || patient.species}</Badge>
            </div>
            <p className="text-muted-foreground">
              {patient.breed} | {SEX_LABELS[patient.sex] || patient.sex}
            </p>
            <dl className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div>
                <dt className="sr-only">Edad</dt>
                <dd>Edad: {calculateAge(patient.birthDate)}</dd>
              </div>
              <div>
                <dt className="sr-only">Peso</dt>
                <dd>Peso: {patient.weight} kg</dd>
              </div>
              <div>
                <dt className="sr-only">Color</dt>
                <dd>Color: {patient.color}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="flex flex-col gap-2 lg:items-end">
            <Button variant="outline" size="sm" disabled title="Edición disponible próximamente">
              <Edit className="mr-2 h-4 w-4" aria-hidden="true" />
              Editar
            </Button>

          {patient.tutor && (
            <address className="mt-2 space-y-1 text-sm not-italic">
              <p className="font-medium text-foreground">
                Tutor: {patient.tutor.fullName}
              </p>
              <a
                href={`tel:${patient.tutor.phone}`}
                className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Phone className="h-3 w-3" aria-hidden="true" />
                <span>{formatPhone(patient.tutor.phone)}</span>
              </a>
              {patient.tutor.whatsapp && (
                <a
                  href={`https://wa.me/${patient.tutor.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-muted-foreground hover:text-green-600 transition-colors"
                >
                  <MessageCircle className="h-3 w-3" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              )}
              {patient.tutor.email && (
                <a
                  href={`mailto:${patient.tutor.email}`}
                  className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Mail className="h-3 w-3" aria-hidden="true" />
                  <span>{patient.tutor.email}</span>
                </a>
              )}
              {patient.tutor.address && (
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span className="max-w-xs truncate">{patient.tutor.address}</span>
                </div>
              )}
            </address>
          )}
        </div>
      </div>

      {patient.observations && (
        <div className="mt-4 rounded-lg bg-muted/50 p-3" role="note">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium">Observaciones:</span> {patient.observations}
          </p>
        </div>
      )}
    </header>
  )
}

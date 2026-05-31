"use client";

import { useState } from "react";
import { MainLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Calendar,
  Plus,
  Search,
  Clock,
  User,
  Stethoscope,
  Scissors,
  Filter,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { mockPatients } from "@/lib/mock-data";
import { format, addDays, startOfWeek, isSameDay } from "date-fns";
import { es } from "date-fns/locale";
import Link from "next/link";

type AppointmentType = "consultation" | "grooming" | "surgery" | "vaccine";
type AppointmentStatus = "scheduled" | "confirmed" | "in-progress" | "completed" | "cancelled";

interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  ownerName: string;
  type: AppointmentType;
  status: AppointmentStatus;
  date: string;
  time: string;
  duration: number;
  veterinarian: string;
  notes: string;
}

const mockAppointments: Appointment[] = [
  {
    id: "apt-1",
    patientId: "1",
    patientName: "Max",
    ownerName: "Juan Pérez",
    type: "consultation",
    status: "scheduled",
    date: format(new Date(), "yyyy-MM-dd"),
    time: "09:00",
    duration: 30,
    veterinarian: "Dr. García",
    notes: "Revisión general",
  },
  {
    id: "apt-2",
    patientId: "2",
    patientName: "Luna",
    ownerName: "María López",
    type: "grooming",
    status: "confirmed",
    date: format(new Date(), "yyyy-MM-dd"),
    time: "10:30",
    duration: 60,
    veterinarian: "Ana Martínez",
    notes: "Baño y corte completo",
  },
  {
    id: "apt-3",
    patientId: "3",
    patientName: "Rocky",
    ownerName: "Carlos Ruiz",
    type: "vaccine",
    status: "scheduled",
    date: format(new Date(), "yyyy-MM-dd"),
    time: "11:30",
    duration: 15,
    veterinarian: "Dr. García",
    notes: "Vacuna antirrábica",
  },
  {
    id: "apt-4",
    patientId: "1",
    patientName: "Max",
    ownerName: "Juan Pérez",
    type: "surgery",
    status: "confirmed",
    date: format(addDays(new Date(), 1), "yyyy-MM-dd"),
    time: "08:00",
    duration: 120,
    veterinarian: "Dr. López",
    notes: "Esterilización programada",
  },
  {
    id: "apt-5",
    patientId: "4",
    patientName: "Michi",
    ownerName: "Laura Sánchez",
    type: "consultation",
    status: "scheduled",
    date: format(addDays(new Date(), 1), "yyyy-MM-dd"),
    time: "10:00",
    duration: 30,
    veterinarian: "Dr. García",
    notes: "Control post-operatorio",
  },
  {
    id: "apt-6",
    patientId: "2",
    patientName: "Luna",
    ownerName: "María López",
    type: "consultation",
    status: "completed",
    date: format(addDays(new Date(), -1), "yyyy-MM-dd"),
    time: "09:00",
    duration: 30,
    veterinarian: "Dr. García",
    notes: "Revisión de oídos",
  },
];

const appointmentTypeLabels: Record<AppointmentType, string> = {
  consultation: "Consulta",
  grooming: "Estética",
  surgery: "Cirugía",
  vaccine: "Vacunación",
};

const appointmentTypeColors: Record<AppointmentType, string> = {
  consultation: "bg-blue-100 text-blue-800",
  grooming: "bg-pink-100 text-pink-800",
  surgery: "bg-orange-100 text-orange-800",
  vaccine: "bg-green-100 text-green-800",
};

const statusLabels: Record<AppointmentStatus, string> = {
  scheduled: "Programada",
  confirmed: "Confirmada",
  "in-progress": "En Progreso",
  completed: "Completada",
  cancelled: "Cancelada",
};

const statusColors: Record<AppointmentStatus, string> = {
  scheduled: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-blue-100 text-blue-800",
  "in-progress": "bg-purple-100 text-purple-800",
  completed: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};

export default function AppointmentsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [currentWeekStart, setCurrentWeekStart] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(currentWeekStart, i));

  const filteredAppointments = appointments.filter((apt) => {
    const matchesSearch =
      apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.ownerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "all" || apt.type === typeFilter;
    const matchesStatus = statusFilter === "all" || apt.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getAppointmentsForDay = (date: Date) => {
    return filteredAppointments.filter((apt) =>
      isSameDay(new Date(apt.date), date)
    );
  };

  const handlePrevWeek = () => {
    setCurrentWeekStart(addDays(currentWeekStart, -7));
  };

  const handleNextWeek = () => {
    setCurrentWeekStart(addDays(currentWeekStart, 7));
  };

  const handleAddAppointment = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const patientId = formData.get("patientId") as string;
    const patient = mockPatients.find((p) => p.id === patientId);
    
    const newAppointment: Appointment = {
      id: `apt-${Date.now()}`,
      patientId,
      patientName: patient?.name || "",
      ownerName: patient?.tutor?.fullName || "",
      type: formData.get("type") as AppointmentType,
      status: "scheduled",
      date: formData.get("date") as string,
      time: formData.get("time") as string,
      duration: parseInt(formData.get("duration") as string) || 30,
      veterinarian: formData.get("veterinarian") as string,
      notes: formData.get("notes") as string,
    };

    setAppointments([...appointments, newAppointment]);
    setIsDialogOpen(false);
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Agenda de Citas</h1>
            <p className="text-muted-foreground">
              Gestiona las citas de la clínica
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Nueva Cita
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Programar Nueva Cita</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddAppointment} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="patientId">Paciente</Label>
                  <Select name="patientId" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar paciente" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockPatients.map((patient) => (
                        <SelectItem key={patient.id} value={patient.id}>
                          {patient.name} - {patient.tutor?.fullName || "Sin tutor"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Tipo de Cita</Label>
                  <Select name="type" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="consultation">Consulta</SelectItem>
                      <SelectItem value="grooming">Estética</SelectItem>
                      <SelectItem value="surgery">Cirugía</SelectItem>
                      <SelectItem value="vaccine">Vacunación</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Fecha</Label>
                    <Input type="date" name="date" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Hora</Label>
                    <Input type="time" name="time" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="duration">Duración (minutos)</Label>
                  <Select name="duration" defaultValue="30">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutos</SelectItem>
                      <SelectItem value="30">30 minutos</SelectItem>
                      <SelectItem value="45">45 minutos</SelectItem>
                      <SelectItem value="60">1 hora</SelectItem>
                      <SelectItem value="90">1.5 horas</SelectItem>
                      <SelectItem value="120">2 horas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="veterinarian">Veterinario/Responsable</Label>
                  <Select name="veterinarian" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Dr. García">Dr. García</SelectItem>
                      <SelectItem value="Dr. López">Dr. López</SelectItem>
                      <SelectItem value="Ana Martínez">Ana Martínez</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Notas</Label>
                  <Textarea name="notes" placeholder="Motivo de la cita..." />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit">Programar</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Buscar por paciente o propietario..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los tipos</SelectItem>
                  <SelectItem value="consultation">Consulta</SelectItem>
                  <SelectItem value="grooming">Estética</SelectItem>
                  <SelectItem value="surgery">Cirugía</SelectItem>
                  <SelectItem value="vaccine">Vacunación</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="scheduled">Programada</SelectItem>
                  <SelectItem value="confirmed">Confirmada</SelectItem>
                  <SelectItem value="in-progress">En Progreso</SelectItem>
                  <SelectItem value="completed">Completada</SelectItem>
                  <SelectItem value="cancelled">Cancelada</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Week Calendar */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Calendario Semanal
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" onClick={handlePrevWeek}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="min-w-32 text-center text-sm font-medium">
                {format(currentWeekStart, "d MMM", { locale: es })} -{" "}
                {format(addDays(currentWeekStart, 6), "d MMM yyyy", { locale: es })}
              </span>
              <Button variant="outline" size="icon" onClick={handleNextWeek}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2">
              {weekDays.map((day) => {
                const dayAppointments = getAppointmentsForDay(day);
                const isToday = isSameDay(day, new Date());

                return (
                  <div
                    key={day.toISOString()}
                    className={`min-h-40 rounded-lg border p-2 ${
                      isToday ? "border-primary bg-primary/5" : "border-border"
                    }`}
                  >
                    <div className="mb-2 text-center">
                      <p className="text-xs text-muted-foreground">
                        {format(day, "EEE", { locale: es })}
                      </p>
                      <p
                        className={`text-lg font-semibold ${
                          isToday ? "text-primary" : ""
                        }`}
                      >
                        {format(day, "d")}
                      </p>
                    </div>
                    <div className="space-y-1">
                      {dayAppointments.slice(0, 3).map((apt) => (
                        <Link
                          key={apt.id}
                          href={`/patients/${apt.patientId}`}
                          className={`block rounded p-1 text-xs ${appointmentTypeColors[apt.type]} hover:opacity-80`}
                        >
                          <p className="font-medium truncate">{apt.time}</p>
                          <p className="truncate">{apt.patientName}</p>
                        </Link>
                      ))}
                      {dayAppointments.length > 3 && (
                        <p className="text-xs text-muted-foreground text-center">
                          +{dayAppointments.length - 3} más
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Today's List */}
        <Card>
          <CardHeader>
            <CardTitle>Citas del Día</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {getAppointmentsForDay(new Date()).length === 0 ? (
                <p className="py-8 text-center text-muted-foreground">
                  No hay citas programadas para hoy
                </p>
              ) : (
                getAppointmentsForDay(new Date()).map((apt) => (
                  <div
                    key={apt.id}
                    className="flex items-center justify-between rounded-lg border border-border p-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                        {apt.type === "consultation" && (
                          <Stethoscope className="h-6 w-6 text-blue-600" />
                        )}
                        {apt.type === "grooming" && (
                          <Scissors className="h-6 w-6 text-pink-600" />
                        )}
                        {apt.type === "surgery" && (
                          <Calendar className="h-6 w-6 text-orange-600" />
                        )}
                        {apt.type === "vaccine" && (
                          <Calendar className="h-6 w-6 text-green-600" />
                        )}
                      </div>
                      <div>
                        <Link
                          href={`/patients/${apt.patientId}`}
                          className="font-medium hover:text-primary"
                        >
                          {apt.patientName}
                        </Link>
                        <p className="text-sm text-muted-foreground">
                          <User className="mr-1 inline h-3 w-3" />
                          {apt.ownerName}
                        </p>
                        <p className="text-sm text-muted-foreground">{apt.notes}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="flex items-center gap-1 font-medium">
                          <Clock className="h-4 w-4" />
                          {apt.time}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {apt.duration} min - {apt.veterinarian}
                        </p>
                      </div>
                      <div className="flex flex-col gap-1">
                        <Badge className={appointmentTypeColors[apt.type]}>
                          {appointmentTypeLabels[apt.type]}
                        </Badge>
                        <Badge className={statusColors[apt.status]}>
                          {statusLabels[apt.status]}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}

"use client";

import { useState } from "react";
import { MainLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Stethoscope,
  Search,
  Filter,
  Eye,
  Calendar,
  User,
  Clock,
} from "lucide-react";
import { mockPatients, mockConsultations } from "@/lib/mock-data";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import Link from "next/link";

export default function ConsultationsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [dateFilter, setDateFilter] = useState<string>("all");

  const getPatient = (patientId: string) => {
    return mockPatients.find((p) => p.id === patientId);
  };

  const filteredConsultations = mockConsultations.filter((consultation) => {
    const patient = getPatient(consultation.patientId);
    const matchesSearch =
      patient?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient?.tutor?.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      consultation.diagnosis?.finalDiagnosis?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      consultation.veterinarianName?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || consultation.status === statusFilter;

    let matchesDate = true;
    if (dateFilter !== "all") {
      const consultDate = new Date(consultation.date);
      const today = new Date();
      const diffDays = Math.floor(
        (today.getTime() - consultDate.getTime()) / (1000 * 60 * 60 * 24)
      );

      if (dateFilter === "today") matchesDate = diffDays === 0;
      else if (dateFilter === "week") matchesDate = diffDays <= 7;
      else if (dateFilter === "month") matchesDate = diffDays <= 30;
    }

    return matchesSearch && matchesStatus && matchesDate;
  });

  const sortedConsultations = [...filteredConsultations].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const statusLabels: Record<string, string> = {
    completed: "Completada",
    "in-progress": "En Progreso",
    scheduled: "Programada",
  };

  const statusColors: Record<string, string> = {
    completed: "bg-green-100 text-green-800",
    "in-progress": "bg-yellow-100 text-yellow-800",
    scheduled: "bg-blue-100 text-blue-800",
  };

  const stats = {
    total: mockConsultations.length,
    today: mockConsultations.filter(
      (c) => format(new Date(c.date), "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd")
    ).length,
    completed: mockConsultations.filter((c) => c.status === "completed").length,
    inProgress: mockConsultations.filter((c) => c.status === "in-progress").length,
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Consultas</h1>
          <p className="text-muted-foreground">
            Historial de todas las consultas de la clínica
          </p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-primary/10 p-3">
                  <Stethoscope className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.total}</p>
                  <p className="text-sm text-muted-foreground">Total Consultas</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-blue-100 p-3">
                  <Calendar className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.today}</p>
                  <p className="text-sm text-muted-foreground">Hoy</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-green-100 p-3">
                  <Stethoscope className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.completed}</p>
                  <p className="text-sm text-muted-foreground">Completadas</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-yellow-100 p-3">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.inProgress}</p>
                  <p className="text-sm text-muted-foreground">En Progreso</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Buscar por paciente, propietario, diagnóstico..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="completed">Completada</SelectItem>
                  <SelectItem value="in-progress">En Progreso</SelectItem>
                  <SelectItem value="scheduled">Programada</SelectItem>
                </SelectContent>
              </Select>
              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <Calendar className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Período" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todo el tiempo</SelectItem>
                  <SelectItem value="today">Hoy</SelectItem>
                  <SelectItem value="week">Última semana</SelectItem>
                  <SelectItem value="month">Último mes</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Table */}
        <Card>
          <CardHeader>
            <CardTitle>Listado de Consultas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Paciente</TableHead>
                    <TableHead>Propietario</TableHead>
                    <TableHead>Motivo</TableHead>
                    <TableHead>Diagnóstico</TableHead>
                    <TableHead>Veterinario</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedConsultations.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="py-8 text-center text-muted-foreground">
                        No se encontraron consultas
                      </TableCell>
                    </TableRow>
                  ) : (
                    sortedConsultations.map((consultation) => {
                      const patient = getPatient(consultation.patientId);
                      return (
                        <TableRow key={consultation.id}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <div>
                                <p className="font-medium">
                                  {format(new Date(consultation.date), "dd MMM yyyy", {
                                    locale: es,
                                  })}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {format(new Date(consultation.date), "HH:mm")}
                                </p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Link
                              href={`/patients/${consultation.patientId}`}
                              className="font-medium hover:text-primary"
                            >
                              {patient?.name || "N/A"}
                            </Link>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <User className="h-3 w-3 text-muted-foreground" />
                              <span className="text-sm">{patient?.tutor?.fullName || "N/A"}</span>
                            </div>
                          </TableCell>
                          <TableCell className="max-w-32 truncate">
                            {consultation.consultationReason || "-"}
                          </TableCell>
                          <TableCell className="max-w-32 truncate">
                            {consultation.diagnosis?.finalDiagnosis || "-"}
                          </TableCell>
                          <TableCell>{consultation.veterinarianName}</TableCell>
                          <TableCell>
                            <Badge className={statusColors[consultation.status]}>
                              {statusLabels[consultation.status]}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Link
                              href={`/patients/${consultation.patientId}/consultations/${consultation.id}`}
                            >
                              <Button variant="ghost" size="sm">
                                <Eye className="mr-1 h-4 w-4" />
                                Ver
                              </Button>
                            </Link>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}

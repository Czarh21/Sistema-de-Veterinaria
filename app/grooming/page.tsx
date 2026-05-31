"use client";

import { useState } from "react";
import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Scissors,
  Plus,
  Calendar,
  Search,
  Filter,
  CheckCircle2,
} from "lucide-react";
import { mockGroomingServices, mockPatients } from "@/lib/mock-data";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import Link from "next/link";

const serviceTypeLabels: Record<string, string> = {
  baño: "Baño",
  baño_estetica: "Baño y Estética",
  corte: "Corte",
  deslanado: "Deslanado",
  limpieza_dental: "Limpieza Dental",
  corte_unas: "Corte de Uñas",
  spa: "Tratamiento SPA",
};

export default function GroomingPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [serviceFilter, setServiceFilter] = useState<string>("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredServices = mockGroomingServices.filter((service) => {
    const patient = mockPatients.find((p) => p.id === service.patientId);
    const matchesSearch =
      patient?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient?.tutor?.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.attendant?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesService =
      serviceFilter === "all" || service.serviceType === serviceFilter;
    return matchesSearch && matchesService;
  });

  const todayServices = filteredServices.filter(
    (service) =>
      format(new Date(service.date), "yyyy-MM-dd") ===
      format(new Date(), "yyyy-MM-dd")
  );

  const totalServices = mockGroomingServices.length;

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Estética</h1>
            <p className="text-muted-foreground">
              Gestión de servicios de estética y grooming
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Nuevo Servicio
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Nuevo Servicio de Estética</DialogTitle>
              </DialogHeader>
              <GroomingForm onClose={() => setIsDialogOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-primary/10 p-3">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{todayServices.length}</p>
                  <p className="text-sm text-muted-foreground">Servicios Hoy</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-blue-100 p-3">
                  <Scissors className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{totalServices}</p>
                  <p className="text-sm text-muted-foreground">Total Servicios</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-green-100 p-3">
                  <CheckCircle2 className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">
                    {mockGroomingServices.filter((s) => s.serviceType === "baño_estetica").length}
                  </p>
                  <p className="text-sm text-muted-foreground">Baño y Estética</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-yellow-100 p-3">
                  <Scissors className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">
                    {mockGroomingServices.filter((s) => s.serviceType === "baño").length}
                  </p>
                  <p className="text-sm text-muted-foreground">Solo Baño</p>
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
                  placeholder="Buscar por paciente, propietario o encargado..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={serviceFilter} onValueChange={setServiceFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Tipo de servicio" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los servicios</SelectItem>
                  <SelectItem value="baño">Baño</SelectItem>
                  <SelectItem value="baño_estetica">Baño y Estética</SelectItem>
                  <SelectItem value="corte">Corte</SelectItem>
                  <SelectItem value="deslanado">Deslanado</SelectItem>
                  <SelectItem value="limpieza_dental">Limpieza Dental</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Services Table */}
        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all">Todos</TabsTrigger>
            <TabsTrigger value="today">Hoy</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <ServicesTable services={filteredServices} />
          </TabsContent>
          <TabsContent value="today">
            <ServicesTable services={todayServices} />
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}

function ServicesTable({
  services,
}: {
  services: typeof mockGroomingServices;
}) {
  return (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Fecha</TableHead>
              <TableHead>Paciente</TableHead>
              <TableHead>Propietario</TableHead>
              <TableHead>Tipo de Servicio</TableHead>
              <TableHead>Tipo de Pelo</TableHead>
              <TableHead>Peso (kg)</TableHead>
              <TableHead>Encargado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {services.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8">
                  <Scissors className="mx-auto h-12 w-12 text-muted-foreground/50" />
                  <p className="mt-2 text-muted-foreground">
                    No hay servicios de estética registrados
                  </p>
                </TableCell>
              </TableRow>
            ) : (
              services.map((service) => {
                const patient = mockPatients.find((p) => p.id === service.patientId);
                return (
                  <TableRow key={service.id}>
                    <TableCell>
                      <p className="font-medium">
                        {format(new Date(service.date), "dd MMM yyyy", {
                          locale: es,
                        })}
                      </p>
                    </TableCell>
                    <TableCell>
                      <Link
                        href={`/patients/${service.patientId}`}
                        className="font-medium hover:text-primary"
                      >
                        {patient?.name || "N/A"}
                      </Link>
                      <p className="text-sm text-muted-foreground">
                        {patient?.species} - {patient?.breed}
                      </p>
                    </TableCell>
                    <TableCell>{patient?.tutor?.fullName || "N/A"}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {serviceTypeLabels[service.serviceType] || service.serviceType}
                      </Badge>
                    </TableCell>
                    <TableCell>{service.furType || "-"}</TableCell>
                    <TableCell>{service.weight ? `${service.weight} kg` : "-"}</TableCell>
                    <TableCell>{service.attendant}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="ghost">
                          Ver
                        </Button>
                        <Button size="sm" variant="outline">
                          Editar
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

function GroomingForm({ onClose }: { onClose: () => void }) {
  const [selectedPatient, setSelectedPatient] = useState("");

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Paciente</Label>
          <Select value={selectedPatient} onValueChange={setSelectedPatient}>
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
          <Label>Fecha</Label>
          <Input type="date" />
        </div>
        <div className="space-y-2">
          <Label>Tipo de Servicio</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar servicio" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="baño">Baño</SelectItem>
              <SelectItem value="baño_estetica">Baño y Estética</SelectItem>
              <SelectItem value="corte">Corte</SelectItem>
              <SelectItem value="deslanado">Deslanado</SelectItem>
              <SelectItem value="limpieza_dental">Limpieza Dental</SelectItem>
              <SelectItem value="corte_unas">Corte de Uñas</SelectItem>
              <SelectItem value="spa">Tratamiento SPA</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Tipo de Pelo</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar tipo de pelo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="corto">Pelo corto</SelectItem>
              <SelectItem value="largo">Pelo largo</SelectItem>
              <SelectItem value="rizado">Pelo rizado</SelectItem>
              <SelectItem value="liso">Pelo liso</SelectItem>
              <SelectItem value="doble_capa">Doble capa</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Peso (kg)</Label>
          <Input type="number" step="0.1" placeholder="Ej: 5.5" />
        </div>
        <div className="space-y-2">
          <Label>Encargado</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar encargado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="laura">Laura Jiménez Ruiz</SelectItem>
              <SelectItem value="carlos">Carlos López</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Notas especiales</Label>
        <Textarea
          placeholder="Instrucciones especiales, preferencias del cliente, observaciones..."
          rows={3}
        />
      </div>

      <div className="flex justify-end gap-2 border-t pt-4">
        <Button variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button onClick={onClose}>Registrar Servicio</Button>
      </div>
    </div>
  );
}

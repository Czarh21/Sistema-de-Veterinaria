"use client";

import { useState } from "react";
import { MainLayout } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  History,
  Search,
  Filter,
  User,
  Calendar,
  FileText,
  UserPlus,
  Stethoscope,
  Syringe,
  Scissors,
  Settings,
  LogIn,
  LogOut,
  Edit,
  Trash2,
  Download,
} from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

type ActionType = 
  | "login" 
  | "logout" 
  | "create_patient" 
  | "update_patient" 
  | "delete_patient"
  | "create_consultation" 
  | "update_consultation"
  | "create_vaccine"
  | "create_deworming"
  | "create_grooming"
  | "update_grooming"
  | "create_surgery"
  | "upload_document"
  | "download_document"
  | "delete_document"
  | "update_settings"
  | "create_user"
  | "update_user";

interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  userRole: string;
  action: ActionType;
  description: string;
  entityType: string;
  entityId: string;
  entityName: string;
  ipAddress: string;
  timestamp: string;
}

const MOCK_AUDIT_NOW = Date.parse("2026-05-31T12:00:00-06:00");

const mockAuditLogs: AuditLog[] = [
  {
    id: "log-1",
    userId: "user-1",
    userName: "Dr. García",
    userRole: "Veterinario",
    action: "create_consultation",
    description: "Creó nueva consulta",
    entityType: "consultation",
    entityId: "cons-15",
    entityName: "Consulta #15 - Max",
    ipAddress: "192.168.1.100",
    timestamp: new Date(MOCK_AUDIT_NOW).toISOString(),
  },
  {
    id: "log-2",
    userId: "user-2",
    userName: "Ana Martínez",
    userRole: "Recepcionista",
    action: "create_patient",
    description: "Registró nuevo paciente",
    entityType: "patient",
    entityId: "pat-8",
    entityName: "Firulais",
    ipAddress: "192.168.1.101",
    timestamp: new Date(MOCK_AUDIT_NOW - 30 * 60 * 1000).toISOString(),
  },
  {
    id: "log-3",
    userId: "user-1",
    userName: "Dr. García",
    userRole: "Veterinario",
    action: "create_vaccine",
    description: "Registró vacuna",
    entityType: "vaccine",
    entityId: "vac-20",
    entityName: "Antirrábica - Luna",
    ipAddress: "192.168.1.100",
    timestamp: new Date(MOCK_AUDIT_NOW - 60 * 60 * 1000).toISOString(),
  },
  {
    id: "log-4",
    userId: "user-3",
    userName: "Carlos Ruiz",
    userRole: "Estética",
    action: "update_grooming",
    description: "Actualizó servicio de estética",
    entityType: "grooming",
    entityId: "groom-5",
    entityName: "Baño y corte - Rocky",
    ipAddress: "192.168.1.102",
    timestamp: new Date(MOCK_AUDIT_NOW - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "log-5",
    userId: "user-1",
    userName: "Dr. García",
    userRole: "Veterinario",
    action: "upload_document",
    description: "Subió documento",
    entityType: "document",
    entityId: "doc-12",
    entityName: "Hemograma - Max",
    ipAddress: "192.168.1.100",
    timestamp: new Date(MOCK_AUDIT_NOW - 3 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "log-6",
    userId: "user-admin",
    userName: "Admin Sistema",
    userRole: "Administrador",
    action: "update_settings",
    description: "Actualizó configuración de la clínica",
    entityType: "settings",
    entityId: "settings-1",
    entityName: "Configuración General",
    ipAddress: "192.168.1.1",
    timestamp: new Date(MOCK_AUDIT_NOW - 4 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "log-7",
    userId: "user-2",
    userName: "Ana Martínez",
    userRole: "Recepcionista",
    action: "login",
    description: "Inició sesión",
    entityType: "session",
    entityId: "session-45",
    entityName: "Sesión de usuario",
    ipAddress: "192.168.1.101",
    timestamp: new Date(MOCK_AUDIT_NOW - 5 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "log-8",
    userId: "user-1",
    userName: "Dr. García",
    userRole: "Veterinario",
    action: "create_surgery",
    description: "Programó cirugía",
    entityType: "surgery",
    entityId: "surg-3",
    entityName: "Esterilización - Michi",
    ipAddress: "192.168.1.100",
    timestamp: new Date(MOCK_AUDIT_NOW - 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "log-9",
    userId: "user-admin",
    userName: "Admin Sistema",
    userRole: "Administrador",
    action: "create_user",
    description: "Creó nuevo usuario",
    entityType: "user",
    entityId: "user-4",
    entityName: "Dr. López",
    ipAddress: "192.168.1.1",
    timestamp: new Date(MOCK_AUDIT_NOW - 48 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "log-10",
    userId: "user-1",
    userName: "Dr. García",
    userRole: "Veterinario",
    action: "update_patient",
    description: "Actualizó datos del paciente",
    entityType: "patient",
    entityId: "pat-1",
    entityName: "Max",
    ipAddress: "192.168.1.100",
    timestamp: new Date(MOCK_AUDIT_NOW - 72 * 60 * 60 * 1000).toISOString(),
  },
];

const actionLabels: Record<ActionType, string> = {
  login: "Inicio de sesión",
  logout: "Cierre de sesión",
  create_patient: "Crear paciente",
  update_patient: "Actualizar paciente",
  delete_patient: "Eliminar paciente",
  create_consultation: "Crear consulta",
  update_consultation: "Actualizar consulta",
  create_vaccine: "Registrar vacuna",
  create_deworming: "Registrar desparasitación",
  create_grooming: "Crear cita estética",
  update_grooming: "Actualizar estética",
  create_surgery: "Programar cirugía",
  upload_document: "Subir documento",
  download_document: "Descargar documento",
  delete_document: "Eliminar documento",
  update_settings: "Actualizar configuración",
  create_user: "Crear usuario",
  update_user: "Actualizar usuario",
};

const actionIcons: Record<ActionType, typeof History> = {
  login: LogIn,
  logout: LogOut,
  create_patient: UserPlus,
  update_patient: Edit,
  delete_patient: Trash2,
  create_consultation: Stethoscope,
  update_consultation: Stethoscope,
  create_vaccine: Syringe,
  create_deworming: Syringe,
  create_grooming: Scissors,
  update_grooming: Scissors,
  create_surgery: Stethoscope,
  upload_document: FileText,
  download_document: Download,
  delete_document: Trash2,
  update_settings: Settings,
  create_user: UserPlus,
  update_user: Edit,
};

const actionColors: Record<string, string> = {
  create: "bg-green-100 text-green-800",
  update: "bg-blue-100 text-blue-800",
  delete: "bg-red-100 text-red-800",
  login: "bg-purple-100 text-purple-800",
  logout: "bg-gray-100 text-gray-800",
  upload: "bg-yellow-100 text-yellow-800",
  download: "bg-cyan-100 text-cyan-800",
};

const getActionColor = (action: ActionType): string => {
  if (action.startsWith("create")) return actionColors.create;
  if (action.startsWith("update")) return actionColors.update;
  if (action.startsWith("delete")) return actionColors.delete;
  if (action === "login") return actionColors.login;
  if (action === "logout") return actionColors.logout;
  if (action === "upload_document") return actionColors.upload;
  if (action === "download_document") return actionColors.download;
  return "bg-gray-100 text-gray-800";
};

export default function AuditLogPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [actionFilter, setActionFilter] = useState<string>("all");
  const [userFilter, setUserFilter] = useState<string>("all");
  const [dateFilter, setDateFilter] = useState<string>("all");

  const uniqueUsers = [...new Set(mockAuditLogs.map((log) => log.userName))];

  const filteredLogs = mockAuditLogs.filter((log) => {
    const matchesSearch =
      log.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.entityName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesAction = actionFilter === "all" || log.action.includes(actionFilter);
    const matchesUser = userFilter === "all" || log.userName === userFilter;

    let matchesDate = true;
    if (dateFilter !== "all") {
      const logDate = new Date(log.timestamp);
      const now = new Date(MOCK_AUDIT_NOW);
      const diffHours = (now.getTime() - logDate.getTime()) / (1000 * 60 * 60);

      if (dateFilter === "today") matchesDate = diffHours <= 24;
      else if (dateFilter === "week") matchesDate = diffHours <= 168;
      else if (dateFilter === "month") matchesDate = diffHours <= 720;
    }

    return matchesSearch && matchesAction && matchesUser && matchesDate;
  });

  const stats = {
    total: mockAuditLogs.length,
    today: mockAuditLogs.filter((log) => {
      const diffHours = (MOCK_AUDIT_NOW - new Date(log.timestamp).getTime()) / (1000 * 60 * 60);
      return diffHours <= 24;
    }).length,
    creates: mockAuditLogs.filter((log) => log.action.startsWith("create")).length,
    updates: mockAuditLogs.filter((log) => log.action.startsWith("update")).length,
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Bitácora del Sistema</h1>
          <p className="text-muted-foreground">
            Registro de todas las actividades realizadas en el sistema
          </p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-primary/10 p-3">
                  <History className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.total}</p>
                  <p className="text-sm text-muted-foreground">Total Registros</p>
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
                  <UserPlus className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.creates}</p>
                  <p className="text-sm text-muted-foreground">Creaciones</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-yellow-100 p-3">
                  <Edit className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.updates}</p>
                  <p className="text-sm text-muted-foreground">Actualizaciones</p>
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
                  placeholder="Buscar por usuario, acción, entidad..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={actionFilter} onValueChange={setActionFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Acción" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  <SelectItem value="create">Creaciones</SelectItem>
                  <SelectItem value="update">Actualizaciones</SelectItem>
                  <SelectItem value="delete">Eliminaciones</SelectItem>
                  <SelectItem value="login">Sesiones</SelectItem>
                </SelectContent>
              </Select>
              <Select value={userFilter} onValueChange={setUserFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <User className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Usuario" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  {uniqueUsers.map((user) => (
                    <SelectItem key={user} value={user}>
                      {user}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger className="w-full sm:w-40">
                  <Calendar className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Período" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todo el tiempo</SelectItem>
                  <SelectItem value="today">Últimas 24h</SelectItem>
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
            <CardTitle>Registro de Actividades</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fecha/Hora</TableHead>
                    <TableHead>Usuario</TableHead>
                    <TableHead>Acción</TableHead>
                    <TableHead>Descripción</TableHead>
                    <TableHead>Entidad</TableHead>
                    <TableHead>IP</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLogs.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                        No se encontraron registros
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredLogs.map((log) => {
                      const IconComponent = actionIcons[log.action];
                      return (
                        <TableRow key={log.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">
                                {format(new Date(log.timestamp), "dd MMM yyyy", {
                                  locale: es,
                                })}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {format(new Date(log.timestamp), "HH:mm:ss")}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                                <User className="h-4 w-4" />
                              </div>
                              <div>
                                <p className="font-medium">{log.userName}</p>
                                <p className="text-xs text-muted-foreground">{log.userRole}</p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getActionColor(log.action)}>
                              <IconComponent className="mr-1 h-3 w-3" />
                              {actionLabels[log.action]}
                            </Badge>
                          </TableCell>
                          <TableCell>{log.description}</TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{log.entityName}</p>
                              <p className="text-xs text-muted-foreground">
                                {log.entityType} #{log.entityId}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell className="font-mono text-xs">{log.ipAddress}</TableCell>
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

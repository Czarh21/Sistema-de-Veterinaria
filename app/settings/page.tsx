"use client";

import { MainLayout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  Building,
  Bell,
  Palette,
  Database,
  Shield,
  Save,
  Upload,
} from "lucide-react";
import Image from "next/image";

export default function SettingsPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Configuración</h1>
          <p className="text-muted-foreground">
            Administra la configuración del sistema
          </p>
        </div>

        <Tabs defaultValue="clinic" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5">
            <TabsTrigger value="clinic" className="gap-2">
              <Building className="h-4 w-4" />
              <span className="hidden sm:inline">Clínica</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="h-4 w-4" />
              <span className="hidden sm:inline">Notificaciones</span>
            </TabsTrigger>
            <TabsTrigger value="appearance" className="gap-2">
              <Palette className="h-4 w-4" />
              <span className="hidden sm:inline">Apariencia</span>
            </TabsTrigger>
            <TabsTrigger value="data" className="gap-2">
              <Database className="h-4 w-4" />
              <span className="hidden sm:inline">Datos</span>
            </TabsTrigger>
            <TabsTrigger value="security" className="gap-2">
              <Shield className="h-4 w-4" />
              <span className="hidden sm:inline">Seguridad</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="clinic">
            <ClinicSettings />
          </TabsContent>

          <TabsContent value="notifications">
            <NotificationSettings />
          </TabsContent>

          <TabsContent value="appearance">
            <AppearanceSettings />
          </TabsContent>

          <TabsContent value="data">
            <DataSettings />
          </TabsContent>

          <TabsContent value="security">
            <SecuritySettings />
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}

function ClinicSettings() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Información de la Clínica</CardTitle>
          <CardDescription>
            Datos generales de tu clínica veterinaria
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <div className="relative h-24 w-24 overflow-hidden rounded-lg border">
              <Image
                src="/logo.png"
                alt="Logo de la clínica"
                fill
                className="object-contain p-2"
              />
            </div>
            <div className="text-center sm:text-left">
              <Button variant="outline" size="sm">
                <Upload className="mr-2 h-4 w-4" />
                Cambiar Logo
              </Button>
              <p className="mt-2 text-xs text-muted-foreground">
                PNG, JPG hasta 2MB. Recomendado: 200x200px
              </p>
            </div>
          </div>

          <Separator />

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Nombre de la clínica</Label>
              <Input defaultValue="Medical·vet Clínica Veterinaria" />
            </div>
            <div className="space-y-2">
              <Label>RFC</Label>
              <Input defaultValue="MVE123456ABC" />
            </div>
            <div className="space-y-2">
              <Label>Teléfono principal</Label>
              <Input defaultValue="+52 55 1234 5678" />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input type="email" defaultValue="contacto@medicalvet.com" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Dirección</Label>
              <Textarea
                defaultValue="Av. Reforma 123, Col. Centro, Ciudad de México, CP 06600"
                rows={2}
              />
            </div>
          </div>

          <Separator />

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Horario de atención</Label>
              <div className="grid grid-cols-2 gap-2">
                <Input type="time" defaultValue="08:00" />
                <Input type="time" defaultValue="20:00" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Días de atención</Label>
              <Select defaultValue="lun-sab">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lun-vie">Lunes a Viernes</SelectItem>
                  <SelectItem value="lun-sab">Lunes a Sábado</SelectItem>
                  <SelectItem value="todos">Todos los días</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end">
            <Button>
              <Save className="mr-2 h-4 w-4" />
              Guardar Cambios
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Información Fiscal</CardTitle>
          <CardDescription>
            Datos para facturación electrónica
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Razón Social</Label>
              <Input defaultValue="Medical Vet SA de CV" />
            </div>
            <div className="space-y-2">
              <Label>Régimen Fiscal</Label>
              <Select defaultValue="601">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="601">General de Ley Personas Morales</SelectItem>
                  <SelectItem value="612">Personas Físicas con Actividades Empresariales</SelectItem>
                  <SelectItem value="626">Régimen Simplificado de Confianza</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Domicilio Fiscal</Label>
              <Textarea
                defaultValue="Av. Reforma 123, Col. Centro, Ciudad de México, CP 06600"
                rows={2}
              />
            </div>
          </div>

          <div className="flex justify-end">
            <Button>
              <Save className="mr-2 h-4 w-4" />
              Guardar Cambios
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function NotificationSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Preferencias de Notificaciones</CardTitle>
        <CardDescription>
          Configura cómo y cuándo recibir notificaciones
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h4 className="font-medium">Notificaciones por Email</h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Nuevas citas</p>
                <p className="text-sm text-muted-foreground">
                  Recibe un email cuando se agenda una nueva cita
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Recordatorios de vacunas</p>
                <p className="text-sm text-muted-foreground">
                  Notificación cuando un paciente necesita vacunación
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Cancelaciones</p>
                <p className="text-sm text-muted-foreground">
                  Aviso cuando se cancela una cita
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Reportes semanales</p>
                <p className="text-sm text-muted-foreground">
                  Resumen semanal de actividad de la clínica
                </p>
              </div>
              <Switch />
            </div>
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <h4 className="font-medium">Notificaciones SMS</h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Recordatorio de citas a clientes</p>
                <p className="text-sm text-muted-foreground">
                  Enviar SMS de recordatorio 24h antes de la cita
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Confirmación de citas</p>
                <p className="text-sm text-muted-foreground">
                  SMS de confirmación al agendar cita
                </p>
              </div>
              <Switch />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <Button>
            <Save className="mr-2 h-4 w-4" />
            Guardar Preferencias
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function AppearanceSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Apariencia</CardTitle>
        <CardDescription>
          Personaliza el aspecto visual del sistema
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <Label>Tema</Label>
          <div className="grid grid-cols-3 gap-4">
            <div className="cursor-pointer rounded-lg border-2 border-primary p-4 text-center">
              <div className="mx-auto mb-2 h-8 w-8 rounded-full bg-white border" />
              <p className="text-sm font-medium">Claro</p>
            </div>
            <div className="cursor-pointer rounded-lg border p-4 text-center hover:border-primary">
              <div className="mx-auto mb-2 h-8 w-8 rounded-full bg-gray-800" />
              <p className="text-sm font-medium">Oscuro</p>
            </div>
            <div className="cursor-pointer rounded-lg border p-4 text-center hover:border-primary">
              <div className="mx-auto mb-2 h-8 w-8 rounded-full bg-gradient-to-r from-white to-gray-800" />
              <p className="text-sm font-medium">Sistema</p>
            </div>
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <Label>Color principal</Label>
          <div className="flex flex-wrap gap-3">
            {[
              { name: "Púrpura", color: "bg-purple-600" },
              { name: "Azul", color: "bg-blue-600" },
              { name: "Verde", color: "bg-green-600" },
              { name: "Rojo", color: "bg-red-600" },
              { name: "Naranja", color: "bg-orange-600" },
              { name: "Rosa", color: "bg-pink-600" },
            ].map((item) => (
              <div
                key={item.name}
                className="cursor-pointer text-center"
              >
                <div
                  className={`h-10 w-10 rounded-full ${item.color} ${
                    item.name === "Púrpura" ? "ring-2 ring-offset-2 ring-purple-600" : ""
                  }`}
                />
                <p className="mt-1 text-xs text-muted-foreground">{item.name}</p>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Sidebar compacta</p>
              <p className="text-sm text-muted-foreground">
                Mostrar solo iconos en la barra lateral
              </p>
            </div>
            <Switch />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Animaciones</p>
              <p className="text-sm text-muted-foreground">
                Habilitar transiciones y animaciones
              </p>
            </div>
            <Switch defaultChecked />
          </div>
        </div>

        <div className="flex justify-end">
          <Button>
            <Save className="mr-2 h-4 w-4" />
            Guardar Preferencias
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function DataSettings() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Respaldo de Datos</CardTitle>
          <CardDescription>
            Configura respaldos automáticos de la información
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Respaldo automático</p>
              <p className="text-sm text-muted-foreground">
                Crear respaldo diario a las 3:00 AM
              </p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="space-y-2">
            <Label>Retención de respaldos</Label>
            <Select defaultValue="30">
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">7 días</SelectItem>
                <SelectItem value="15">15 días</SelectItem>
                <SelectItem value="30">30 días</SelectItem>
                <SelectItem value="90">90 días</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2">
            <Button variant="outline">Descargar Respaldo</Button>
            <Button variant="outline">Restaurar Respaldo</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Exportar Datos</CardTitle>
          <CardDescription>
            Descarga información del sistema en diferentes formatos
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Button variant="outline" className="justify-start">
              <Database className="mr-2 h-4 w-4" />
              Exportar Pacientes (CSV)
            </Button>
            <Button variant="outline" className="justify-start">
              <Database className="mr-2 h-4 w-4" />
              Exportar Consultas (CSV)
            </Button>
            <Button variant="outline" className="justify-start">
              <Database className="mr-2 h-4 w-4" />
              Exportar Vacunas (CSV)
            </Button>
            <Button variant="outline" className="justify-start">
              <Database className="mr-2 h-4 w-4" />
              Exportar Todo (ZIP)
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function SecuritySettings() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Seguridad de la Cuenta</CardTitle>
          <CardDescription>
            Configura opciones de seguridad para tu cuenta
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h4 className="font-medium">Cambiar Contraseña</h4>
            <div className="grid gap-4 sm:max-w-md">
              <div className="space-y-2">
                <Label>Contraseña actual</Label>
                <Input type="password" />
              </div>
              <div className="space-y-2">
                <Label>Nueva contraseña</Label>
                <Input type="password" />
              </div>
              <div className="space-y-2">
                <Label>Confirmar nueva contraseña</Label>
                <Input type="password" />
              </div>
              <Button className="w-fit">Actualizar Contraseña</Button>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h4 className="font-medium">Autenticación de dos factores</h4>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Habilitar 2FA</p>
                <p className="text-sm text-muted-foreground">
                  Añade una capa extra de seguridad a tu cuenta
                </p>
              </div>
              <Switch />
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h4 className="font-medium">Sesiones activas</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-lg border p-3">
                <div>
                  <p className="font-medium">Este dispositivo</p>
                  <p className="text-sm text-muted-foreground">
                    Chrome en Windows - Último acceso: hace 2 minutos
                  </p>
                </div>
                <Badge className="bg-green-100 text-green-800">Actual</Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg border p-3">
                <div>
                  <p className="font-medium">iPhone 14</p>
                  <p className="text-sm text-muted-foreground">
                    Safari en iOS - Último acceso: hace 3 horas
                  </p>
                </div>
                <Button variant="ghost" size="sm" className="text-destructive">
                  Cerrar sesión
                </Button>
              </div>
            </div>
            <Button variant="outline" className="text-destructive">
              Cerrar todas las otras sesiones
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Políticas de Seguridad</CardTitle>
          <CardDescription>
            Configuración de seguridad para todos los usuarios
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Requerir contraseñas fuertes</p>
              <p className="text-sm text-muted-foreground">
                Mínimo 8 caracteres, mayúsculas, números y símbolos
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Expiración de contraseña</p>
              <p className="text-sm text-muted-foreground">
                Solicitar cambio de contraseña cada 90 días
              </p>
            </div>
            <Switch />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Bloqueo automático</p>
              <p className="text-sm text-muted-foreground">
                Bloquear cuenta después de 5 intentos fallidos
              </p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

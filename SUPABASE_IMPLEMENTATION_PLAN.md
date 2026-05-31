# Plan técnico de implementación de Supabase

## 0. Objetivo y alcance

Este documento describe cómo migrar MedicalVet desde datos mock y estado en memoria hacia Supabase PostgreSQL, Auth y Storage sin cambiar la experiencia visual actual.

El proyecto todavía no tiene dependencias de Supabase ni persistencia real. La migración debe conservar el comportamiento existente, formalizar los modelos que hoy viven dentro de algunas pantallas y proteger los expedientes clínicos como información sensible.

Fuentes oficiales de referencia:

- [Supabase Auth](https://supabase.com/docs/guides/auth/)
- [Administración de datos de usuarios](https://supabase.com/docs/guides/auth/managing-user-data)
- [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Storage](https://supabase.com/docs/guides/storage)
- [Control de acceso en Storage](https://supabase.com/docs/guides/storage/security/access-control)
- [Buckets privados](https://supabase.com/docs/guides/storage/buckets/fundamentals)

## 1. Estructura actual del proyecto

La aplicación usa Next.js 16 con App Router, React 19, TypeScript estricto, Tailwind CSS 4 y componentes shadcn/ui basados en Radix UI.

```text
app/
  layout.tsx                 # Root layout y DataProvider
  loading.tsx                # Skeleton global
  page.tsx                   # Redirección a /dashboard
  dashboard/
  patients/
    new/
    [id]/
      carnet/
      consultations/
        new/
        [consultationId]/
      documents/
      grooming/
      history/
      services/
      surgery/
  appointments/
  consultations/
  documents/
  grooming/
  audit-log/
  settings/
  users/

components/
  dashboard/                 # Widgets del dashboard
  layout/                    # Sidebar, header y layout principal
  patients/                  # Header, sidebar y layout del expediente
  ui/                        # Primitivas shadcn/ui y componentes reutilizables

hooks/
  use-mobile.ts
  use-toast.ts

lib/
  constants.ts               # Catálogos, paginación y configuración Storage
  data-context.tsx           # CRUD temporal en memoria
  formatters.ts
  mock-data.ts               # Datos temporales principales
  types.ts                   # Contratos TypeScript principales
  utils.ts
  validations.ts             # Esquemas Zod

public/                      # Logo y placeholders
```

### Estado arquitectónico actual

- `DataProvider` se monta globalmente desde `app/layout.tsx`.
- El contexto expone CRUD en memoria para pacientes, consultas, vacunas, desparasitaciones, estética y usuarios.
- Solo `app/patients/page.tsx` y `app/patients/new/page.tsx` usan activamente `DataContext`.
- La mayoría de las páginas leen `lib/mock-data.ts` directamente.
- Agenda, documentos, cirugías, otros servicios y bitácora definen modelos o mocks locales dentro de sus páginas.
- No existen cliente Supabase, middleware de sesión, repositorios de datos, Server Actions ni Route Handlers.

## 2. Módulos existentes

| Módulo | Funcionalidad actual | Fuente de datos actual |
| --- | --- | --- |
| Dashboard | KPIs, accesos rápidos, citas, estética y consultas recientes | Mocks |
| Pacientes | Listado, búsqueda, alta y resumen de expediente | Contexto en memoria y mocks |
| Consultas | Listado global, detalle, nueva consulta e historial | Mocks |
| Carnet | Vacunas y desparasitaciones | Mocks |
| Agenda | Citas semanales por tipo y estado | Mock local y estado local |
| Estética | Listado global y detalle por paciente | Mocks |
| Otros servicios | Hospitalización, laboratorio, rayos X, ultrasonido y transfusión | Mock local y estado local |
| Cirugías | Programación e historial quirúrgico | Mock local y estado local |
| Documentos | Repositorio global y documentos por paciente | Mocks locales duplicados |
| Usuarios | Listado visual de usuarios y roles | Mocks |
| Bitácora | Actividad de usuarios y entidades | Mock local |
| Configuración | Clínica, notificaciones, apariencia, respaldo y seguridad | UI sin persistencia |

## 3. Componentes principales

### Layout

| Componente | Responsabilidad |
| --- | --- |
| `components/layout/main-layout.tsx` | Layout general, sidebar desktop y menú móvil |
| `components/layout/sidebar.tsx` | Navegación principal |
| `components/layout/header.tsx` | Búsqueda global, notificaciones y menú de usuario |

### Expediente del paciente

| Componente | Responsabilidad |
| --- | --- |
| `components/patients/patient-header.tsx` | Identidad del paciente, tutor y accesos de contacto |
| `components/patients/patient-sidebar.tsx` | Navegación interna del expediente |
| `components/patients/patient-layout.tsx` | Contenedor reutilizable del expediente; todavía consulta mocks |

### Dashboard

| Componente | Responsabilidad |
| --- | --- |
| `quick-actions.tsx` | Acciones rápidas |
| `stats-cards.tsx` | KPIs |
| `today-appointments.tsx` | Citas del día |
| `today-grooming.tsx` | Servicios estéticos del día |
| `recent-consultations.tsx` | Consultas recientes |

### UI compartida relevante

- `search-filter.tsx`: búsqueda y filtros reutilizables.
- `pagination.tsx`: base visual para paginación.
- `skeletons.tsx`: skeletons de tablas, tarjetas y perfil.
- `empty-state.tsx`: estados vacíos y errores.
- `submit-button.tsx`: submit con estado de carga y confirmación.
- Primitivas shadcn/ui: tabla, diálogo, select, tabs, input, textarea, badge, card, sheet y sidebar.

## 4. Tipos actuales en `lib/types.ts`

| Tipo | Propósito | Observaciones para Supabase |
| --- | --- | --- |
| `Tutor` | Responsable del paciente | Debe ser tabla `tutors` |
| `Patient` | Datos del paciente | Debe referenciar tutor y clínica |
| `VitalSigns` | Signos vitales de consulta | Conviene tabla 1:1 con consulta |
| `Diagnosis` | Diagnóstico de consulta | Conviene tabla 1:1 con consulta |
| `Treatment` | Tratamiento aplicado | Tabla hija de consulta |
| `Prescription` | Prescripción médica | Tabla hija de consulta |
| `ConsultationFile` | Adjunto de consulta | Metadata en DB, objeto en Storage |
| `Consultation` | Expediente de una consulta | Tabla clínica principal |
| `FollowUp` | Seguimiento de consulta | Tabla hija de consulta |
| `Vaccine` | Aplicación de vacuna | Tabla hija de paciente |
| `Deworming` | Desparasitación | Tabla hija de paciente |
| `GroomingService` | Servicio estético | Tabla hija de paciente |
| `User` | Perfil operativo | Debe convertirse en `profiles` + membresía por clínica |
| `AuditLog` | Registro básico de cambios | Debe ampliarse para auditoría real |
| `DocumentType` | Tipos de documentos clínicos | Debe integrarse con documentos subidos y generados |

### Tipos locales aún no centralizados

| Tipo local | Archivo actual | Acción recomendada |
| --- | --- | --- |
| `Appointment` | `app/appointments/page.tsx` | Mover a contrato compartido y tabla `appointments` |
| `Document` | `app/documents/page.tsx` | Consolidar con documentos por paciente |
| Documentos de paciente | `app/patients/[id]/documents/page.tsx` | Eliminar duplicación y usar tabla `documents` |
| `OtherService` | `app/patients/[id]/services/page.tsx` | Mover a tabla `other_services` |
| `Surgery` | `app/patients/[id]/surgery/page.tsx` | Mover a tabla `surgeries` |
| `ActionType` y `AuditLog` ampliado | `app/audit-log/page.tsx` | Usar tabla `audit_logs` |

## 5. Pantallas existentes

| Ruta | Estado |
| --- | --- |
| `/` | Redirección a dashboard |
| `/dashboard` | Implementada |
| `/patients` | Implementada |
| `/patients/new` | Implementada |
| `/patients/[id]` | Implementada |
| `/patients/[id]/history` | Implementada |
| `/patients/[id]/consultations` | Implementada |
| `/patients/[id]/consultations/new` | Implementada visualmente; guardado aún simulado |
| `/patients/[id]/consultations/[consultationId]` | Implementada |
| `/patients/[id]/carnet` | Implementada |
| `/patients/[id]/documents` | Implementada visualmente |
| `/patients/[id]/grooming` | Implementada visualmente |
| `/patients/[id]/services` | Implementada visualmente |
| `/patients/[id]/surgery` | Implementada visualmente |
| `/appointments` | Implementada visualmente |
| `/consultations` | Implementada |
| `/documents` | Implementada visualmente |
| `/grooming` | Implementada visualmente |
| `/audit-log` | Implementada visualmente |
| `/settings` | Implementada visualmente |
| `/users` | Implementada visualmente |

### Pantallas pendientes

- Login, recuperación de contraseña y manejo de sesión.
- Edición de paciente.
- Edición de consulta.
- Registro de seguimiento.
- Gestión real de permisos.
- Perfil de usuario.
- Notificaciones reales.

## 6. Pantallas que usan mocks

### Lectura directa de `lib/mock-data.ts`

- Dashboard completo.
- `/consultations`.
- `/documents`.
- `/grooming`.
- `/users`.
- Todas las vistas internas existentes de `/patients/[id]`.
- `components/patients/patient-layout.tsx`.

### Mocks locales o estado no persistente

- `/appointments`: `mockAppointments`.
- `/documents`: `mockAllDocuments`.
- `/patients/[id]/documents`: `mockDocuments`.
- `/patients/[id]/services`: `mockServices`.
- `/patients/[id]/surgery`: `mockSurgeries`.
- `/audit-log`: `mockAuditLogs`.

### Uso parcial del contexto en memoria

- `/patients`: lee pacientes desde `DataContext`.
- `/patients/new`: agrega pacientes a `DataContext`.

Esto produce una inconsistencia importante: un paciente creado durante la sesión aparece en `/patients`, pero las pantallas internas que consultan `mockPatients` directamente no lo reconocerán.

## 7. Datos que deben pasar a Supabase

### Datos clínicos

- Tutores y datos de contacto.
- Pacientes.
- Consultas.
- Signos vitales.
- Diagnósticos.
- Tratamientos.
- Prescripciones.
- Seguimientos.
- Vacunas.
- Desparasitaciones.
- Cirugías.
- Servicios adicionales.
- Servicios de estética.
- Citas.
- Documentos y adjuntos.

### Datos operativos

- Clínicas.
- Perfiles de usuarios.
- Membresías por clínica.
- Roles.
- Preferencias del usuario.
- Configuración de clínica.
- Bitácora de auditoría.

### Archivos

- Fotos del paciente.
- Fotos antes y después de estética.
- Logos de facultad o clínica.
- Imágenes clínicas.
- Videos.
- PDFs y documentos.

No se deben guardar URLs firmadas permanentes en PostgreSQL. La base debe almacenar `bucket_id` y `object_path`; la aplicación debe generar URLs firmadas temporales cuando necesite descargar o mostrar archivos privados.

## 8. Propuesta de tablas PostgreSQL

### Decisiones generales

- Usar UUID con `gen_random_uuid()` en todas las entidades.
- Usar `created_at timestamptz`, `updated_at timestamptz` y, cuando aplique, `deleted_at timestamptz`.
- Incluir `clinic_id uuid not null` en toda entidad clínica para soportar varias clínicas y simplificar RLS.
- Evitar duplicar nombres derivados como `patient_name`, `owner_name` o `veterinarian_name` salvo snapshots históricos explícitos.
- Añadir índices a claves foráneas, fechas consultadas y columnas usadas por RLS.
- Considerar soft delete para pacientes y registros médicos; no eliminar expedientes clínicos físicamente desde la UI normal.

### Identidad y autorización

```sql
create type public.clinic_role as enum (
  'admin',
  'veterinarian',
  'reception',
  'groomer'
);

create table public.clinics (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  rfc text,
  phone text,
  email text,
  address text,
  legal_name text,
  tax_regime text,
  tax_address text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  cedula text,
  faculty text,
  faculty_logo_path text,
  avatar_path text,
  phone text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.clinic_members (
  clinic_id uuid not null references public.clinics(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role public.clinic_role not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  primary key (clinic_id, user_id)
);
```

`profiles` debe existir en `public` porque el esquema `auth` no se expone mediante la API generada. Supabase recomienda relacionar el perfil con `auth.users` y protegerlo con RLS.

### Pacientes y tutores

```sql
create type public.patient_species as enum ('perro', 'gato', 'ave', 'reptil', 'otro');
create type public.patient_sex as enum ('macho', 'hembra');

create table public.tutors (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.clinics(id),
  full_name text not null,
  phone text not null,
  whatsapp text,
  email text,
  address text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table public.patients (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.clinics(id),
  tutor_id uuid not null references public.tutors(id),
  name text not null,
  species public.patient_species not null,
  breed text not null,
  sex public.patient_sex not null,
  birth_date date,
  weight_kg numeric(8, 2),
  color text,
  photo_path text,
  observations text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);
```

### Consultas y expediente médico

```sql
create type public.consultation_status as enum ('scheduled', 'in-progress', 'completed', 'cancelled');

create table public.consultations (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.clinics(id),
  patient_id uuid not null references public.patients(id),
  veterinarian_id uuid not null references public.profiles(id),
  appointment_id uuid,
  status public.consultation_status not null default 'scheduled',
  occurred_at timestamptz not null,
  service_type text not null,
  consultation_reason text not null,
  clinical_history text,
  anamnesis text,
  observations text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.vital_signs (
  consultation_id uuid primary key references public.consultations(id) on delete cascade,
  weight_kg numeric(8, 2),
  mental_state text,
  body_condition text,
  mucous text,
  heart_rate integer,
  pulse text,
  capillary_refill_time text,
  respiratory_rate integer,
  cough_reflex text,
  swallow_reflex text,
  dehydration_percentage numeric(5, 2),
  lymph_nodes text,
  abdominal_palpation text,
  skin_and_coat text,
  temperature_c numeric(4, 1)
);

create table public.diagnoses (
  consultation_id uuid primary key references public.consultations(id) on delete cascade,
  problem_list text,
  presumptive_diagnosis text,
  final_diagnosis text,
  suggested_lab_tests text,
  medical_notes text
);

create table public.treatments (
  id uuid primary key default gen_random_uuid(),
  consultation_id uuid not null references public.consultations(id) on delete cascade,
  medication text not null,
  dose text not null,
  route text not null,
  frequency text not null,
  duration text not null,
  instructions text,
  created_at timestamptz not null default now()
);

create table public.prescriptions (
  id uuid primary key default gen_random_uuid(),
  consultation_id uuid not null references public.consultations(id) on delete cascade,
  medication text not null,
  presentation text,
  dose text not null,
  frequency text not null,
  duration text not null,
  special_instructions text,
  created_at timestamptz not null default now()
);

create table public.follow_ups (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.clinics(id),
  consultation_id uuid not null references public.consultations(id),
  veterinarian_id uuid not null references public.profiles(id),
  occurred_at timestamptz not null,
  evolution text not null,
  observations text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

Si un seguimiento requiere tratamientos múltiples, reutilizar `treatments` agregando `follow_up_id uuid null` y una restricción que obligue a relacionar cada tratamiento con consulta o seguimiento.

### Carnet, agenda y servicios

```sql
create table public.vaccines (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.clinics(id),
  patient_id uuid not null references public.patients(id),
  veterinarian_id uuid references public.profiles(id),
  applied_on date not null,
  description text not null,
  laboratory text,
  lot text,
  expiry_date date,
  next_vaccine text,
  next_vaccine_date date,
  weight_kg numeric(8, 2),
  observations text,
  created_at timestamptz not null default now()
);

create table public.dewormings (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.clinics(id),
  patient_id uuid not null references public.patients(id),
  applied_on date not null,
  description text not null,
  lot text,
  next_application_date date,
  weight_kg numeric(8, 2),
  observations text,
  created_at timestamptz not null default now()
);

create type public.appointment_type as enum ('consultation', 'grooming', 'surgery', 'vaccine', 'other');
create type public.appointment_status as enum ('scheduled', 'confirmed', 'in-progress', 'completed', 'cancelled');

create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.clinics(id),
  patient_id uuid not null references public.patients(id),
  assigned_user_id uuid references public.profiles(id),
  type public.appointment_type not null,
  status public.appointment_status not null default 'scheduled',
  starts_at timestamptz not null,
  duration_minutes integer not null default 30 check (duration_minutes > 0),
  notes text,
  created_by uuid not null references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.grooming_services (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.clinics(id),
  patient_id uuid not null references public.patients(id),
  appointment_id uuid references public.appointments(id),
  attendant_id uuid references public.profiles(id),
  service_type text not null,
  fur_type text,
  performed_at timestamptz not null,
  weight_kg numeric(8, 2),
  notes text,
  before_photo_path text,
  after_photo_path text,
  created_at timestamptz not null default now()
);

create table public.surgeries (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.clinics(id),
  patient_id uuid not null references public.patients(id),
  appointment_id uuid references public.appointments(id),
  surgeon_id uuid references public.profiles(id),
  anesthesiologist_id uuid references public.profiles(id),
  surgery_type text not null,
  starts_at timestamptz not null,
  anesthesia_type text,
  preoperative_notes text,
  postoperative_notes text,
  complications text,
  status text not null,
  cost numeric(12, 2),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.other_services (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.clinics(id),
  patient_id uuid not null references public.patients(id),
  veterinarian_id uuid references public.profiles(id),
  service_type text not null,
  performed_at timestamptz not null,
  description text not null,
  cost numeric(12, 2),
  notes text,
  status text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

Después de crear `appointments`, agregar la FK diferida desde `consultations.appointment_id` hacia `appointments.id`.

### Documentos, adjuntos y auditoría

```sql
create type public.file_kind as enum ('image', 'video', 'pdf', 'other');

create table public.documents (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.clinics(id),
  patient_id uuid not null references public.patients(id),
  uploaded_by uuid not null references public.profiles(id),
  document_type text not null,
  name text not null,
  description text,
  bucket_id text not null,
  object_path text not null,
  file_kind public.file_kind not null,
  mime_type text not null,
  size_bytes bigint not null check (size_bytes >= 0),
  created_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (bucket_id, object_path)
);

create table public.consultation_files (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid not null references public.clinics(id),
  consultation_id uuid not null references public.consultations(id) on delete cascade,
  uploaded_by uuid not null references public.profiles(id),
  description text,
  bucket_id text not null,
  object_path text not null,
  file_kind public.file_kind not null,
  mime_type text not null,
  size_bytes bigint not null check (size_bytes >= 0),
  created_at timestamptz not null default now(),
  unique (bucket_id, object_path)
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  clinic_id uuid references public.clinics(id),
  actor_user_id uuid references public.profiles(id),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  description text,
  previous_data jsonb,
  new_data jsonb,
  request_id uuid,
  ip_address inet,
  created_at timestamptz not null default now()
);
```

Para adjuntos de seguimiento se puede crear `follow_up_files` con el mismo patrón o unificar adjuntos en una tabla polimórfica controlada por trigger.

### Configuración

```sql
create table public.clinic_settings (
  clinic_id uuid primary key references public.clinics(id) on delete cascade,
  business_hours jsonb not null default '{}'::jsonb,
  notification_settings jsonb not null default '{}'::jsonb,
  backup_retention_days integer,
  security_settings jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table public.user_preferences (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  theme text,
  notification_settings jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
```

## 9. Relaciones entre tablas

```text
auth.users
  1 --- 1 profiles

clinics
  1 --- N clinic_members N --- 1 profiles
  1 --- N tutors
  1 --- N patients
  1 --- N appointments
  1 --- N audit_logs

tutors
  1 --- N patients

patients
  1 --- N consultations
  1 --- N appointments
  1 --- N vaccines
  1 --- N dewormings
  1 --- N grooming_services
  1 --- N surgeries
  1 --- N other_services
  1 --- N documents

consultations
  1 --- 1 vital_signs
  1 --- 1 diagnoses
  1 --- N treatments
  1 --- N prescriptions
  1 --- N follow_ups
  1 --- N consultation_files

appointments
  0..1 --- 1 consultations
  0..1 --- 1 grooming_services
  0..1 --- 1 surgeries
```

Índices mínimos recomendados:

```sql
create index on public.clinic_members (user_id, clinic_id);
create index on public.tutors (clinic_id, full_name);
create index on public.patients (clinic_id, tutor_id);
create index on public.patients (clinic_id, name);
create index on public.consultations (clinic_id, patient_id, occurred_at desc);
create index on public.appointments (clinic_id, starts_at);
create index on public.vaccines (clinic_id, patient_id, next_vaccine_date);
create index on public.dewormings (clinic_id, patient_id, next_application_date);
create index on public.documents (clinic_id, patient_id, created_at desc);
create index on public.audit_logs (clinic_id, created_at desc);
```

## 10. Flujo de autenticación y roles

### Roles operativos

| Rol | Alcance sugerido |
| --- | --- |
| `admin` | Configuración, usuarios, bitácora, CRUD completo y exportaciones |
| `veterinarian` | Lectura de expedientes y escritura clínica |
| `reception` | Tutores, pacientes, citas y lectura clínica limitada |
| `groomer` | Agenda y estética; lectura mínima del paciente |

El código actual solo tipa `admin`, `veterinarian` y `reception`, pero la UI y bitácora mencionan estética. Conviene decidir formalmente si `groomer` será un rol real.

### Flujo recomendado

1. El usuario inicia sesión con Supabase Auth.
2. Middleware de Next.js actualiza la sesión y protege rutas privadas.
3. La aplicación consulta `profiles` y `clinic_members` para obtener clínicas y roles activos.
4. El usuario selecciona clínica si pertenece a más de una.
5. Las consultas incluyen filtro explícito por `clinic_id`.
6. PostgreSQL valida nuevamente el acceso mediante RLS.
7. Alta y administración de usuarios se ejecutan desde servidor con una clave segura, nunca desde el navegador.
8. El cierre de sesión invalida la sesión local y redirige a login.

No guardar autorización en `raw_user_meta_data`: los usuarios pueden modificar esos metadatos. Si se usa JWT para autorización, Supabase recomienda `raw_app_meta_data`; aun así, para membresías dinámicas es preferible consultar `clinic_members` mediante helpers SQL protegidos.

## 11. Reglas RLS sugeridas

Supabase recomienda activar RLS en toda tabla expuesta en `public`. Las políticas deben declarar `to authenticated`, envolver helpers como `(select auth.uid())` para mejorar planes de ejecución y contar con índices en columnas utilizadas por políticas.

### Helpers privados

```sql
create schema if not exists private;

create function private.is_clinic_member(target_clinic_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.clinic_members
    where clinic_id = target_clinic_id
      and user_id = (select auth.uid())
      and is_active = true
  );
$$;

create function private.has_clinic_role(target_clinic_id uuid, allowed_roles public.clinic_role[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.clinic_members
    where clinic_id = target_clinic_id
      and user_id = (select auth.uid())
      and role = any(allowed_roles)
      and is_active = true
  );
$$;
```

No exponer el esquema `private` en la API.

### Matriz de acceso sugerida

| Tabla | `admin` | `veterinarian` | `reception` | `groomer` |
| --- | --- | --- | --- | --- |
| `clinics`, `clinic_settings` | Lectura/escritura | Lectura | Lectura | Lectura mínima |
| `profiles`, `clinic_members` | Gestión | Lectura limitada | Lectura limitada | Lectura propia |
| `tutors`, `patients` | CRUD | Lectura/escritura | CRUD | Lectura mínima |
| `appointments` | CRUD | CRUD | CRUD | Lectura/escritura de estética |
| Registros médicos | CRUD controlado | Lectura/escritura | Lectura limitada | Sin acceso |
| Estética | CRUD | Lectura | CRUD | CRUD |
| Documentos clínicos | CRUD | CRUD | Lectura/subida operativa | Sin acceso salvo fotos de estética |
| `audit_logs` | Lectura | Sin acceso o lectura propia | Sin acceso | Sin acceso |

### Ejemplo de políticas

```sql
alter table public.patients enable row level security;

create policy "clinic members can read patients"
on public.patients
for select
to authenticated
using ((select private.is_clinic_member(clinic_id)));

create policy "authorized staff can create patients"
on public.patients
for insert
to authenticated
with check (
  (select private.has_clinic_role(
    clinic_id,
    array['admin', 'veterinarian', 'reception']::public.clinic_role[]
  ))
);

create policy "authorized staff can update patients"
on public.patients
for update
to authenticated
using (
  (select private.has_clinic_role(
    clinic_id,
    array['admin', 'veterinarian', 'reception']::public.clinic_role[]
  ))
)
with check (
  (select private.has_clinic_role(
    clinic_id,
    array['admin', 'veterinarian', 'reception']::public.clinic_role[]
  ))
);
```

### Reglas especiales

- No permitir acceso `anon` a expedientes ni archivos.
- Restringir `audit_logs`: escritura mediante triggers o funciones controladas; lectura solo para admin.
- No permitir que usuarios cambien su propio rol.
- Evitar deletes físicos de consultas, diagnósticos y auditoría desde el cliente.
- Probar RLS con usuarios de cada rol antes de integrar pantallas.
- Si se crean vistas para dashboard, usar `security_invoker = true` para que respeten RLS.

## 12. Buckets de Supabase Storage

Los buckets deben ser privados. En buckets privados, las descargas también quedan sujetas a control de acceso y se resuelven mediante sesión autenticada o URL firmada temporal.

| Bucket | Contenido | Acceso sugerido |
| --- | --- | --- |
| `patient-photos` | Foto principal del paciente | Miembros autorizados de la clínica |
| `consultation-files` | Imágenes, videos y PDFs de consulta o seguimiento | Admin y veterinarios; lectura limitada según política |
| `documents` | Documentos clínicos generales | Admin, veterinarios y recepción autorizada |
| `grooming-photos` | Fotos antes/después | Admin, recepción y estética |
| `branding` | Logos de clínica o facultad | Público solo si se confirma que no contiene información sensible |

`lib/constants.ts` ya declara `patient-photos`, `consultation-files` y `documents`. Se recomienda agregar `grooming-photos` y decidir si `branding` debe ser público.

## 13. Rutas de archivos

Usar UUIDs y nombres saneados. Evitar nombres de pacientes, tutores o correos en las rutas.

```text
patient-photos/
  {clinic_id}/{patient_id}/profile/{uuid}.{ext}

consultation-files/
  {clinic_id}/{patient_id}/consultations/{consultation_id}/{uuid}.{ext}
  {clinic_id}/{patient_id}/consultations/{consultation_id}/follow-ups/{follow_up_id}/{uuid}.{ext}

documents/
  {clinic_id}/{patient_id}/{document_type}/{document_id}/{uuid}.{ext}

grooming-photos/
  {clinic_id}/{patient_id}/services/{grooming_service_id}/before/{uuid}.{ext}
  {clinic_id}/{patient_id}/services/{grooming_service_id}/after/{uuid}.{ext}

branding/
  clinics/{clinic_id}/logo/{uuid}.{ext}
  profiles/{profile_id}/faculty-logo/{uuid}.{ext}
```

### Validaciones de subida

- Aplicar límite inicial de 5 MB para imágenes y PDFs según `STORAGE_CONFIG`.
- Definir un límite distinto para video, por ejemplo 50 MB, antes de habilitarlo.
- Validar MIME permitido y extensión.
- Renombrar archivos con UUID.
- Registrar tamaño, MIME, uploader, bucket y ruta en PostgreSQL.
- Subir archivo y metadata como una operación coordinada con limpieza compensatoria si falla un paso.
- Eliminar archivos mediante la API de Storage, no borrando directamente filas de `storage.objects`.

### RLS en `storage.objects`

Supabase Storage aplica RLS sobre `storage.objects`; por defecto no permite uploads sin políticas. La política debe restringir bucket y prefijo de clínica. Ejemplo conceptual:

```sql
create policy "authorized clinic members can read patient photos"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'patient-photos'
  and (select private.is_clinic_member(((storage.foldername(name))[1])::uuid))
);
```

Crear políticas separadas para `select`, `insert`, `update` y `delete`, ajustadas por bucket y rol. No exponer `service_role` en el navegador.

## 14. Orden recomendado de implementación

### Fase 1. Fundamentos

1. Crear proyecto Supabase y variables de entorno.
2. Agregar clientes Supabase para browser y servidor.
3. Añadir middleware de sesión.
4. Crear migraciones SQL versionadas.
5. Crear `clinics`, `profiles`, `clinic_members`, helpers RLS y trigger de perfil.
6. Implementar login, logout y recuperación de contraseña.

### Fase 2. Núcleo de pacientes

1. Crear `tutors` y `patients`.
2. Sustituir IDs mock inconsistentes por UUID.
3. Crear capa de acceso a datos: repositorios o funciones server-side.
4. Migrar `/patients`, `/patients/new`, resumen y `PatientLayout`.
5. Implementar foto principal con bucket privado.

### Fase 3. Expediente clínico

1. Crear consultas, signos vitales, diagnósticos, tratamientos y prescripciones.
2. Migrar listado, alta, detalle e historial.
3. Crear seguimientos y sus adjuntos.
4. Implementar edición controlada y auditoría.

### Fase 4. Carnet y agenda

1. Crear vacunas y desparasitaciones.
2. Crear agenda.
3. Migrar dashboard para consultar KPIs reales.
4. Añadir índices por clínica y fecha.

### Fase 5. Servicios

1. Migrar estética.
2. Migrar cirugías.
3. Migrar otros servicios.
4. Formalizar rol `groomer` si aplica.

### Fase 6. Documentos y Storage

1. Consolidar documentos globales y por paciente en una tabla.
2. Crear metadata y políticas Storage.
3. Añadir URLs firmadas temporales.
4. Probar subida, descarga, reemplazo y eliminación.

### Fase 7. Administración y endurecimiento

1. Migrar usuarios y configuración.
2. Implementar bitácora mediante triggers o funciones.
3. Añadir paginación server-side.
4. Añadir pruebas de RLS por rol.
5. Añadir pruebas end-to-end de flujos críticos.
6. Revisar backups, exportaciones, privacidad y retención de expedientes.

## 15. Riesgos técnicos pendientes

### Críticos

- Los IDs mock son inconsistentes: `patient-1` y `"1"` se usan en distintos módulos.
- El sistema mezcla estado de contexto, mocks compartidos y mocks locales. Una migración parcial puede mostrar datos distintos según pantalla.
- No existe autenticación ni autorización. Todas las rutas son accesibles sin sesión.
- No hay RLS, auditoría real ni políticas Storage.
- Documentos y adjuntos todavía no suben archivos reales.
- Los botones de subida de fotos y archivos son principalmente UI sin persistencia.

### Datos clínicos

- Definir reglas de inmutabilidad, corrección y trazabilidad de expedientes.
- Definir quién puede ver, editar o anular consultas terminadas.
- Separar eliminación lógica de eliminación física.
- Registrar actor, fecha y cambio anterior/nuevo para operaciones sensibles.
- Confirmar requisitos legales de retención, exportación y respaldo aplicables al país de operación.

### Modelo

- `DocumentType` actual no coincide con los tipos locales `lab`, `image`, `prescription`, `certificate`, `other`.
- `GroomingService.serviceType` global no incluye varios valores usados por la UI global.
- Falta decidir si estética será un rol real.
- Faltan contratos compartidos para agenda, cirugía, servicios y documentos.
- Faltan constraints para valores como temperatura, pesos, estados y fechas.

### Rendimiento

- Las pantallas filtran y ordenan arrays completos en cliente.
- Dashboard y tablas necesitarán queries agregadas, paginación y filtros server-side.
- RLS debe usar índices y helpers eficientes.
- Evitar `select *` en tablas clínicas grandes.
- Las búsquedas por paciente o tutor pueden requerir índices `pg_trgm` cuando aumente el volumen.

### Storage

- No almacenar URLs firmadas en DB.
- No usar buckets públicos para expedientes clínicos.
- Limpiar objetos huérfanos si falla el insert de metadata.
- Limpiar metadata si falla la subida.
- Versionar reemplazos cuando la trazabilidad sea necesaria.
- Añadir validación específica para videos antes de habilitarlos.

### Next.js y Supabase

- Definir qué lecturas serán Server Components, Server Actions o consultas de cliente.
- Evitar concentrar toda la data en un contexto React global cuando exista persistencia.
- Invalidar caché o refrescar rutas después de mutaciones.
- Mantener `service_role` exclusivamente en servidor.
- Generar tipos TypeScript desde el esquema Supabase y no duplicar manualmente contratos sin una capa de mapeo.

## 16. Criterios de salida

La implementación estará lista para una primera operación controlada cuando:

- No existan lecturas de `mock-data.ts` en rutas productivas.
- Todas las rutas privadas requieran sesión.
- Cada tabla expuesta tenga RLS habilitado y pruebas por rol.
- Los expedientes clínicos tengan trazabilidad de cambios.
- Los archivos clínicos estén en buckets privados con URLs firmadas temporales.
- Las tablas grandes usen paginación y filtros server-side.
- Login, pacientes, consulta, agenda, carnet, documentos y auditoría funcionen end-to-end.
- `pnpm lint`, `pnpm exec tsc --noEmit` y `pnpm build` pasen correctamente.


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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Label } from "@/components/ui/label";
import {
  FileText,
  Search,
  Filter,
  Download,
  Eye,
  Upload,
  File,
  FileImage,
  FlaskConical,
  Folder,
  Plus,
} from "lucide-react";
import { mockPatients } from "@/lib/mock-data";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import Link from "next/link";

interface Document {
  id: string;
  patientId: string;
  name: string;
  type: "lab" | "image" | "prescription" | "certificate" | "other";
  uploadedAt: string;
  uploadedBy: string;
  fileSize: string;
  description: string | null;
}

const mockAllDocuments: Document[] = [
  {
    id: "doc-1",
    patientId: "1",
    name: "Hemograma completo - Max",
    type: "lab",
    uploadedAt: "2024-01-15",
    uploadedBy: "Dr. García",
    fileSize: "245 KB",
    description: "Resultados de análisis de sangre",
  },
  {
    id: "doc-2",
    patientId: "1",
    name: "Radiografía torácica - Max",
    type: "image",
    uploadedAt: "2024-01-10",
    uploadedBy: "Dr. García",
    fileSize: "1.2 MB",
    description: "Estudio radiológico",
  },
  {
    id: "doc-3",
    patientId: "2",
    name: "Certificado de vacunación - Luna",
    type: "certificate",
    uploadedAt: "2024-01-20",
    uploadedBy: "Dr. López",
    fileSize: "156 KB",
    description: "Certificado para viaje",
  },
  {
    id: "doc-4",
    patientId: "3",
    name: "Receta médica - Rocky",
    type: "prescription",
    uploadedAt: "2024-01-18",
    uploadedBy: "Dr. García",
    fileSize: "98 KB",
    description: "Antibióticos post-operatorio",
  },
  {
    id: "doc-5",
    patientId: "2",
    name: "Ecografía abdominal - Luna",
    type: "image",
    uploadedAt: "2024-01-22",
    uploadedBy: "Dr. López",
    fileSize: "890 KB",
    description: "Control de gestación",
  },
  {
    id: "doc-6",
    patientId: "1",
    name: "Perfil bioquímico - Max",
    type: "lab",
    uploadedAt: "2024-01-25",
    uploadedBy: "Dr. García",
    fileSize: "312 KB",
    description: "Panel completo de bioquímica",
  },
];

const documentTypeLabels: Record<string, string> = {
  lab: "Laboratorio",
  image: "Imagen",
  prescription: "Receta",
  certificate: "Certificado",
  other: "Otro",
};

const documentTypeIcons: Record<string, typeof FlaskConical> = {
  lab: FlaskConical,
  image: FileImage,
  prescription: FileText,
  certificate: File,
  other: File,
};

const documentTypeColors: Record<string, string> = {
  lab: "bg-purple-100 text-purple-800",
  image: "bg-blue-100 text-blue-800",
  prescription: "bg-green-100 text-green-800",
  certificate: "bg-yellow-100 text-yellow-800",
  other: "bg-gray-100 text-gray-800",
};

export default function DocumentsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [documents, setDocuments] = useState<Document[]>(mockAllDocuments);

  const getPatient = (patientId: string) => {
    return mockPatients.find((p) => p.id === patientId);
  };

  const filteredDocuments = documents.filter((doc) => {
    const patient = getPatient(doc.patientId);
    const matchesSearch =
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient?.tutor?.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.description?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = typeFilter === "all" || doc.type === typeFilter;

    return matchesSearch && matchesType;
  });

  const sortedDocuments = [...filteredDocuments].sort(
    (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
  );

  const stats = {
    total: documents.length,
    lab: documents.filter((d) => d.type === "lab").length,
    images: documents.filter((d) => d.type === "image").length,
    prescriptions: documents.filter((d) => d.type === "prescription").length,
  };

  const handleUpload = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newDoc: Document = {
      id: `doc-${Date.now()}`,
      patientId: formData.get("patientId") as string,
      name: formData.get("name") as string,
      type: formData.get("type") as Document["type"],
      uploadedAt: format(new Date(), "yyyy-MM-dd"),
      uploadedBy: "Usuario Actual",
      fileSize: "0 KB",
      description: formData.get("description") as string,
    };

    setDocuments([newDoc, ...documents]);
    setIsDialogOpen(false);
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Documentos</h1>
            <p className="text-muted-foreground">
              Repositorio central de documentos de la clínica
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Subir Documento
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Subir Nuevo Documento</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleUpload} className="space-y-4">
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
                  <Label htmlFor="name">Nombre del Documento</Label>
                  <Input name="name" placeholder="Ej: Hemograma completo" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Tipo de Documento</Label>
                  <Select name="type" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="lab">Laboratorio</SelectItem>
                      <SelectItem value="image">Imagen Diagnóstica</SelectItem>
                      <SelectItem value="prescription">Receta</SelectItem>
                      <SelectItem value="certificate">Certificado</SelectItem>
                      <SelectItem value="other">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Descripción</Label>
                  <Input name="description" placeholder="Breve descripción del documento" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="file">Archivo</Label>
                  <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-border p-6 hover:border-primary/50">
                    <div className="text-center">
                      <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
                      <p className="mt-2 text-sm text-muted-foreground">
                        Arrastra un archivo o haz clic para seleccionar
                      </p>
                      <p className="text-xs text-muted-foreground">
                        PDF, JPG, PNG hasta 10MB
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit">Subir</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-primary/10 p-3">
                  <Folder className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.total}</p>
                  <p className="text-sm text-muted-foreground">Total Documentos</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-purple-100 p-3">
                  <FlaskConical className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.lab}</p>
                  <p className="text-sm text-muted-foreground">Laboratorio</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-blue-100 p-3">
                  <FileImage className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.images}</p>
                  <p className="text-sm text-muted-foreground">Imágenes</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-green-100 p-3">
                  <FileText className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.prescriptions}</p>
                  <p className="text-sm text-muted-foreground">Recetas</p>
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
                  placeholder="Buscar por nombre, paciente, descripción..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los tipos</SelectItem>
                  <SelectItem value="lab">Laboratorio</SelectItem>
                  <SelectItem value="image">Imagen Diagnóstica</SelectItem>
                  <SelectItem value="prescription">Receta</SelectItem>
                  <SelectItem value="certificate">Certificado</SelectItem>
                  <SelectItem value="other">Otro</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Table */}
        <Card>
          <CardHeader>
            <CardTitle>Listado de Documentos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Documento</TableHead>
                    <TableHead>Paciente</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Subido por</TableHead>
                    <TableHead>Tamaño</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedDocuments.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="py-8 text-center text-muted-foreground">
                        No se encontraron documentos
                      </TableCell>
                    </TableRow>
                  ) : (
                    sortedDocuments.map((doc) => {
                      const patient = getPatient(doc.patientId);
                      const IconComponent = documentTypeIcons[doc.type];
                      return (
                        <TableRow key={doc.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className={`rounded p-2 ${documentTypeColors[doc.type]}`}>
                                <IconComponent className="h-4 w-4" />
                              </div>
                              <div>
                                <p className="font-medium">{doc.name}</p>
                                {doc.description && (
                                  <p className="text-xs text-muted-foreground truncate max-w-48">
                                    {doc.description}
                                  </p>
                                )}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Link
                              href={`/patients/${doc.patientId}`}
                              className="hover:text-primary"
                            >
                              {patient?.name || "N/A"}
                            </Link>
                          </TableCell>
                          <TableCell>
                            <Badge className={documentTypeColors[doc.type]}>
                              {documentTypeLabels[doc.type]}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {format(new Date(doc.uploadedAt), "dd MMM yyyy", { locale: es })}
                          </TableCell>
                          <TableCell>{doc.uploadedBy}</TableCell>
                          <TableCell>{doc.fileSize}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-1">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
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

"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { MainLayout } from "@/components/layout";
import { PatientHeader, PatientSidebar } from "@/components/patients";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import {
  FileText,
  Plus,
  Download,
  Eye,
  Trash2,
  Upload,
  File,
  FileImage,
  FlaskConical,
} from "lucide-react";
import { mockPatients } from "@/lib/mock-data";
import { format } from "date-fns";
import { es } from "date-fns/locale";

// Mock documents data for the page
const mockDocuments = [
  {
    id: "doc-1",
    patientId: "1",
    name: "Hemograma completo",
    type: "lab",
    uploadedAt: "2024-01-15",
    uploadedBy: "Dr. García",
    description: "Resultados de análisis de sangre de rutina",
  },
  {
    id: "doc-2",
    patientId: "1",
    name: "Radiografía torácica",
    type: "image",
    uploadedAt: "2024-01-10",
    uploadedBy: "Dr. García",
    description: "Estudio radiológico de tórax",
  },
  {
    id: "doc-3",
    patientId: "1",
    name: "Receta vacunación",
    type: "prescription",
    uploadedAt: "2024-01-05",
    uploadedBy: "Dr. López",
    description: null,
  },
  {
    id: "doc-4",
    patientId: "2",
    name: "Certificado de salud",
    type: "certificate",
    uploadedAt: "2024-01-20",
    uploadedBy: "Dr. García",
    description: "Certificado para viaje internacional",
  },
];

const documentTypeIcons = {
  lab: FlaskConical,
  image: FileImage,
  prescription: FileText,
  certificate: File,
  other: File,
};

const documentTypeLabels = {
  lab: "Laboratorio",
  image: "Imagen",
  prescription: "Receta",
  certificate: "Certificado",
  other: "Otro",
};

export default function PatientDocumentsPage() {
  const params = useParams();
  const patient = mockPatients.find((p) => p.id === params.id);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedType, setSelectedType] = useState<string>("all");

  if (!patient) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-96">
          <p className="text-muted-foreground">Paciente no encontrado</p>
        </div>
      </MainLayout>
    );
  }

  const patientDocuments = mockDocuments.filter(
    (doc) => doc.patientId === patient.id
  );

  const filteredDocuments =
    selectedType === "all"
      ? patientDocuments
      : patientDocuments.filter((doc) => doc.type === selectedType);

  return (
    <MainLayout>
      <div className="space-y-6">
        <PatientHeader patient={patient} />

        <div className="flex flex-col gap-6 lg:flex-row">
          <PatientSidebar patientId={patient.id} />

          <div className="flex-1 space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold">Documentos</h2>
                <p className="text-sm text-muted-foreground">
                  Archivos y documentos del paciente
                </p>
              </div>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Subir Documento
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Subir Documento</DialogTitle>
                  </DialogHeader>
                  <DocumentUploadForm onClose={() => setIsDialogOpen(false)} />
                </DialogContent>
              </Dialog>
            </div>

            {/* Filter */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={selectedType === "all" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedType("all")}
                  >
                    Todos
                  </Button>
                  {Object.entries(documentTypeLabels).map(([key, label]) => (
                    <Button
                      key={key}
                      variant={selectedType === key ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedType(key)}
                    >
                      {label}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Documents Grid */}
            {filteredDocuments.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <FileText className="h-12 w-12 text-muted-foreground/50" />
                  <p className="mt-4 text-muted-foreground">
                    No hay documentos registrados
                  </p>
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={() => setIsDialogOpen(true)}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Subir primer documento
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredDocuments.map((doc) => {
                  const Icon =
                    documentTypeIcons[
                      doc.type as keyof typeof documentTypeIcons
                    ];
                  return (
                    <Card key={doc.id} className="group relative">
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          <div className="rounded-lg bg-primary/10 p-3">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium truncate">{doc.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {
                                documentTypeLabels[
                                  doc.type as keyof typeof documentTypeLabels
                                ]
                              }
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {format(new Date(doc.uploadedAt), "dd MMM yyyy", {
                                locale: es,
                              })}
                            </p>
                            {doc.description && (
                              <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                                {doc.description}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-2 mt-4">
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1"
                          >
                            <Eye className="mr-2 h-4 w-4" />
                            Ver
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1"
                          >
                            <Download className="mr-2 h-4 w-4" />
                            Descargar
                          </Button>
                          <Button size="sm" variant="ghost">
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}

            {/* Documents Table View */}
            {filteredDocuments.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Lista de Documentos</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nombre</TableHead>
                        <TableHead>Tipo</TableHead>
                        <TableHead>Fecha</TableHead>
                        <TableHead>Subido por</TableHead>
                        <TableHead className="text-right">Acciones</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredDocuments.map((doc) => (
                        <TableRow key={doc.id}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {(() => {
                                const Icon =
                                  documentTypeIcons[
                                    doc.type as keyof typeof documentTypeIcons
                                  ];
                                return (
                                  <Icon className="h-4 w-4 text-muted-foreground" />
                                );
                              })()}
                              <span className="font-medium">{doc.name}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">
                              {
                                documentTypeLabels[
                                  doc.type as keyof typeof documentTypeLabels
                                ]
                              }
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {format(new Date(doc.uploadedAt), "dd/MM/yyyy")}
                          </TableCell>
                          <TableCell>{doc.uploadedBy}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button size="sm" variant="ghost">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="ghost">
                                <Download className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="ghost">
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

function DocumentUploadForm({ onClose }: { onClose: () => void }) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Tipo de documento</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Seleccionar tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="lab">Resultado de laboratorio</SelectItem>
            <SelectItem value="image">Imagen (Rayos X, Ecografía)</SelectItem>
            <SelectItem value="prescription">Receta médica</SelectItem>
            <SelectItem value="certificate">Certificado</SelectItem>
            <SelectItem value="other">Otro</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Nombre del documento</Label>
        <Input placeholder="Ej: Hemograma completo" />
      </div>

      <div className="space-y-2">
        <Label>Archivo</Label>
        <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
          <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
          <p className="mt-2 text-sm text-muted-foreground">
            Arrastra un archivo aquí o haz clic para seleccionar
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            PDF, JPG, PNG hasta 10MB
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Descripción (opcional)</Label>
        <Textarea
          placeholder="Notas adicionales sobre el documento..."
          rows={3}
        />
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button onClick={onClose}>Subir Documento</Button>
      </div>
    </div>
  );
}

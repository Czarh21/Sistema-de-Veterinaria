"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { PawPrint } from "lucide-react"

export function SetupForm() {
  const [fullName, setFullName] = useState("")
  const [cedula, setCedula] = useState("")
  const [faculty, setFaculty] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [done, setDone] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres")
      return
    }

    setIsLoading(true)
    const supabase = createClient()

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo:
            process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ??
            `${window.location.origin}/auth/callback`,
          data: {
            full_name: fullName,
            cedula,
            faculty,
            role: "admin",
          },
        },
      })
      if (error) throw error
      setDone(true)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Ocurrió un error al crear la cuenta")
    } finally {
      setIsLoading(false)
    }
  }

  if (done) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Revisa tu correo</CardTitle>
          <CardDescription>
            Hemos enviado un enlace de confirmación a <strong>{email}</strong>. Confirma tu cuenta y
            luego inicia sesión como administrador.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full" onClick={() => router.push("/auth/login")}>
            Ir a iniciar sesión
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Crear administrador</CardTitle>
        <CardDescription>
          Esta es la cuenta principal del sistema. Desde ella podrás crear el resto de usuarios.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-4">
            <div className="grid gap-2">
              <Label htmlFor="fullName">Nombre completo</Label>
              <Input id="fullName" required value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="cedula">Cédula</Label>
                <Input id="cedula" value={cedula} onChange={(e) => setCedula(e.target.value)} />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="faculty">Facultad</Label>
                <Input id="faculty" value={faculty} onChange={(e) => setFaculty(e.target.value)} />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Correo electrónico</Label>
              <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mínimo 8 caracteres"
              />
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Creando..." : "Crear administrador"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

export function SetupHeader() {
  return (
    <div className="mb-8 flex flex-col items-center gap-2 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <PawPrint className="h-7 w-7" aria-hidden="true" />
      </div>
      <h1 className="text-2xl font-bold text-foreground">MedicalVet</h1>
      <p className="text-sm text-muted-foreground">Configuración inicial del sistema</p>
    </div>
  )
}

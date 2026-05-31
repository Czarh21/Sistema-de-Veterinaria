import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { createAdminClient } from "@/lib/supabase/admin"
import { SetupForm, SetupHeader } from "@/components/auth/setup-form"

export const dynamic = "force-dynamic"

export default async function SetupPage() {
  const admin = createAdminClient()
  const { count } = await admin.from("profiles").select("id", { count: "exact", head: true })

  const alreadyConfigured = (count ?? 0) > 0

  return (
    <div className="flex min-h-svh w-full items-center justify-center bg-background p-6 md:p-10">
      <div className="w-full max-w-md">
        <SetupHeader />
        {alreadyConfigured ? (
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Sistema ya configurado</CardTitle>
              <CardDescription>
                Ya existe un administrador. Los nuevos usuarios se crean desde la sección de Usuarios.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/auth/login">Ir a iniciar sesión</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <SetupForm />
        )}
      </div>
    </div>
  )
}

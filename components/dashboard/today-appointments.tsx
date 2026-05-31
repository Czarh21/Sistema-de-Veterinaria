"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { mockTodayAppointments } from "@/lib/mock-data"
import { Clock, ArrowRight } from "lucide-react"

export function TodayAppointments() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Citas de Hoy</CardTitle>
          <Button asChild variant="ghost" size="sm">
            <Link href="/appointments">
            Ver todas <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
      </CardHeader>
      <CardContent>
        {mockTodayAppointments.length === 0 ? (
          <p className="text-center text-muted-foreground py-4">
            No hay citas programadas para hoy
          </p>
        ) : (
          <div className="space-y-3">
            {mockTodayAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="flex items-center justify-between rounded-lg border border-border p-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                    <Clock className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium">{appointment.patientName}</p>
                    <p className="text-sm text-muted-foreground">
                      {appointment.tutorName}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant="secondary">{appointment.time}</Badge>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {appointment.type}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

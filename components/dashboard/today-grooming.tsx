"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { mockTodayGrooming } from "@/lib/mock-data"
import { Scissors, ArrowRight } from "lucide-react"

export function TodayGrooming() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Estética de Hoy</CardTitle>
          <Button asChild variant="ghost" size="sm">
            <Link href="/grooming">
            Ver todos <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
      </CardHeader>
      <CardContent>
        {mockTodayGrooming.length === 0 ? (
          <p className="text-center text-muted-foreground py-4">
            No hay servicios de estética programados
          </p>
        ) : (
          <div className="space-y-3">
            {mockTodayGrooming.map((grooming) => (
              <div
                key={grooming.id}
                className="flex items-center justify-between rounded-lg border border-border p-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Scissors className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{grooming.patientName}</p>
                    <p className="text-sm text-muted-foreground">
                      {grooming.tutorName}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant="outline">{grooming.time}</Badge>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {grooming.service}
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

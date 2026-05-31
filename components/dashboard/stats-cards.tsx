"use client"

import { memo } from "react"
import { Calendar, Scissors, Users, Clock, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mockTodayAppointments, mockTodayGrooming, mockPatients } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

interface StatCardProps {
  title: string
  value: string | number
  description: string
  icon: React.ElementType
  trend?: {
    value: number
    isPositive: boolean
  }
  className?: string
}

const StatCard = memo(function StatCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  className,
}: StatCardProps) {
  return (
    <Card className={cn("transition-shadow hover:shadow-md", className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold tabular-nums" aria-label={`${title}: ${value}`}>
          {value}
        </div>
        <div className="flex items-center gap-2">
          <p className="text-xs text-muted-foreground">{description}</p>
          {trend && (
            <span
              className={cn(
                "inline-flex items-center text-xs font-medium",
                trend.isPositive ? "text-green-600" : "text-red-600"
              )}
              aria-label={`Tendencia: ${trend.isPositive ? "+" : ""}${trend.value}%`}
            >
              <TrendingUp
                className={cn("mr-0.5 h-3 w-3", !trend.isPositive && "rotate-180")}
                aria-hidden="true"
              />
              {trend.isPositive ? "+" : ""}{trend.value}%
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  )
})

export function StatsCards() {
  const todayAppointmentsCount = mockTodayAppointments.length
  const todayGroomingCount = mockTodayGrooming.length
  const activePatients = mockPatients.length
  const nextAppointment = mockTodayAppointments[0]
  
  return (
    <section aria-label="Estadísticas del día">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Citas de Hoy"
          value={todayAppointmentsCount}
          description="consultas programadas"
          icon={Calendar}
          trend={{ value: 12, isPositive: true }}
        />

        <StatCard
          title="Estética de Hoy"
          value={todayGroomingCount}
          description="servicios agendados"
          icon={Scissors}
        />

        <StatCard
          title="Pacientes Activos"
          value={activePatients}
          description="en el sistema"
          icon={Users}
          trend={{ value: 8, isPositive: true }}
        />

        <StatCard
          title="Próxima Cita"
          value={nextAppointment?.time || "--:--"}
          description={nextAppointment ? nextAppointment.patientName : "Sin citas pendientes"}
          icon={Clock}
        />
      </div>
    </section>
  )
}

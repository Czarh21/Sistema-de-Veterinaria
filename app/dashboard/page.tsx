import { Suspense } from "react"
import { MainLayout } from "@/components/layout"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { TodayAppointments } from "@/components/dashboard/today-appointments"
import { TodayGrooming } from "@/components/dashboard/today-grooming"
import { RecentConsultations } from "@/components/dashboard/recent-consultations"
import { StatsSkeleton, CardSkeleton } from "@/components/ui/skeletons"
import { PageHeader } from "@/components/ui/page-header"

export default function DashboardPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <PageHeader
          title="Dashboard"
          description="Bienvenido a MedicalVet - Sistema de Gestión Veterinaria"
        />

        <QuickActions />
        
        <Suspense fallback={<StatsSkeleton />}>
          <StatsCards />
        </Suspense>

        <div className="grid gap-6 lg:grid-cols-2">
          <Suspense fallback={<CardSkeleton />}>
            <TodayAppointments />
          </Suspense>
          <Suspense fallback={<CardSkeleton />}>
            <TodayGrooming />
          </Suspense>
        </div>

        <Suspense fallback={<CardSkeleton />}>
          <RecentConsultations />
        </Suspense>
      </div>
    </MainLayout>
  )
}

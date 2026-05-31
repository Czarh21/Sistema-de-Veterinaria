import { MainLayout } from "@/components/layout"
import { CardSkeleton, StatsSkeleton, TableSkeleton } from "@/components/ui/skeletons"

export default function Loading() {
  return (
    <MainLayout>
      <div className="space-y-6" aria-label="Cargando contenido" aria-busy="true">
        <div className="space-y-2">
          <div className="h-8 w-48 animate-pulse rounded bg-muted" />
          <div className="h-4 w-72 max-w-full animate-pulse rounded bg-muted" />
        </div>
        <StatsSkeleton />
        <div className="grid gap-6 lg:grid-cols-2">
          <CardSkeleton />
          <CardSkeleton />
        </div>
        <TableSkeleton />
      </div>
    </MainLayout>
  )
}

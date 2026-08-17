import { StatsCard, RecentActivity, QuickActions, useDashboardStats, useRecentActivity } from '@/features/dashboard'
import { GradeChart } from '@/features/grades'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'

export default function HomePage() {
  const { data: stats, isLoading } = useDashboardStats()
  const { data: activity } = useRecentActivity()

  if (isLoading || !stats) return <LoadingSpinner message="Chargement du tableau de bord..." />

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-black tracking-tight text-slate-800">Vue d'ensemble</h1>
        <p className="mt-1 text-sm font-medium text-slate-400">Contrôle centralisé de l'établissement</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          label="Étudiants"
          value={stats.totalStudents}
          gradient="from-blue-600 to-blue-400"
          to="/students"
          trend={{ value: '+12%', positive: true }}
          icon={<svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
        />
        <StatsCard
          label="Enseignants"
          value={stats.totalTeachers}
          gradient="from-emerald-600 to-emerald-400"
          to="/teachers"
          icon={<svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>}
        />
        <StatsCard
          label="Classes"
          value={stats.totalClasses}
          gradient="from-sky-600 to-sky-400"
          to="/classes"
          icon={<svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>}
        />
        <StatsCard
          label="Moyenne Générale"
          value={`${stats.averageGrade}/20`}
          gradient="from-amber-600 to-amber-400"
          to="/grades"
          trend={{ value: '+0.8', positive: true }}
          icon={<svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>}
        />
      </div>

      {/* Charts + Activity + Quick Actions */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <GradeChart />
        </div>
        <div className="space-y-6">
          <QuickActions />
          {activity && <RecentActivity items={activity} />}
        </div>
      </div>
    </div>
  )
}

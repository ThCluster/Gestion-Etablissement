import { useParams, Link } from 'react-router-dom'
import { BulletinCard, useBulletin } from '@/features/grades'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'

export default function BulletinPage() {
  const { studentId } = useParams<{ studentId: string }>()
  const { data: bulletin, isLoading } = useBulletin(studentId!)

  if (isLoading || !bulletin) return <LoadingSpinner message="Génération du bulletin..." />

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-2 text-sm">
        <Link to="/students" className="font-medium text-primary-600 hover:underline">Étudiants</Link>
        <span className="text-slate-300">/</span>
        <Link to={`/students/${studentId}`} className="font-medium text-primary-600 hover:underline">{bulletin.studentName}</Link>
        <span className="text-slate-300">/</span>
        <span className="font-medium text-slate-500">Bulletin</span>
      </div>
      <BulletinCard bulletin={bulletin} />
    </div>
  )
}

import { createBrowserRouter, type RouteObject } from 'react-router-dom'
import { lazy, Suspense, type ComponentType } from 'react'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { ProtectedRoute } from '@/features/auth'

// ═══ Lazy Loading Helper ═══
function withSuspense<T extends object>(
  factory: () => Promise<{ default: ComponentType<T> }>
) {
  const LazyComponent = lazy(factory)
  return function SuspenseWrapper(props: T) {
    return (
      <Suspense fallback={<LoadingSpinner fullScreen />}>
        <LazyComponent {...props} />
      </Suspense>
    )
  }
}

// ═══ Lazy-loaded Layout ═══
const MainLayout = withSuspense(() => import('@/components/layout/MainLayout'))

// ═══ Lazy-loaded Pages ═══
const HomePage = withSuspense(() => import('@/pages/home/HomePage'))
const StudentsPage = withSuspense(() => import('@/pages/students/StudentsPage'))
const StudentDetailPage = withSuspense(() => import('@/pages/students/StudentDetailPage'))
const TeachersPage = withSuspense(() => import('@/pages/teachers/TeachersPage'))
const TeacherDetailPage = withSuspense(() => import('@/pages/teachers/TeacherDetailPage'))
const ClassesPage = withSuspense(() => import('@/pages/classes/ClassesPage'))
const ClassDetailPage = withSuspense(() => import('@/pages/classes/ClassDetailPage'))
const SubjectsPage = withSuspense(() => import('@/pages/subjects/SubjectsPage'))
const GradesPage = withSuspense(() => import('@/pages/grades/GradesPage'))
const BulletinPage = withSuspense(() => import('@/pages/grades/BulletinPage'))
const SchedulePage = withSuspense(() => import('@/pages/schedule/SchedulePage'))
const LoginPage = withSuspense(() => import('@/pages/auth/LoginPage'))
const RegisterPage = withSuspense(() => import('@/pages/auth/RegisterPage'))
const NotFoundPage = withSuspense(() => import('@/pages/not-found/NotFoundPage'))

// ═══ Route Configuration ═══
const routes: RouteObject[] = [
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <HomePage /> },
      { path: 'students', element: <StudentsPage /> },
      { path: 'students/:id', element: <StudentDetailPage /> },
      { path: 'teachers', element: <TeachersPage /> },
      { path: 'teachers/:id', element: <TeacherDetailPage /> },
      { path: 'classes', element: <ClassesPage /> },
      { path: 'classes/:id', element: <ClassDetailPage /> },
      { path: 'subjects', element: <SubjectsPage /> },
      { path: 'grades', element: <GradesPage /> },
      { path: 'grades/bulletin/:studentId', element: <BulletinPage /> },
      { path: 'schedule', element: <SchedulePage /> },
    ],
  },
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  { path: '*', element: <NotFoundPage /> },
]

export const router = createBrowserRouter(routes)


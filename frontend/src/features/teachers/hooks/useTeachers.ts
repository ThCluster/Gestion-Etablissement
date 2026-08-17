import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getTeachers, getTeacherById, createTeacher, updateTeacher, deleteTeacher } from '../api/teachersApi'
import type { CreateTeacherDTO, UpdateTeacherDTO } from '@/types/teacher'

export function useTeachers() {
  return useQuery({ queryKey: ['teachers'], queryFn: getTeachers })
}

export function useTeacher(id: string) {
  return useQuery({ queryKey: ['teachers', id], queryFn: () => getTeacherById(id), enabled: !!id })
}

export function useCreateTeacher() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: (data: CreateTeacherDTO) => createTeacher(data), onSuccess: () => { qc.invalidateQueries({ queryKey: ['teachers'] }); qc.invalidateQueries({ queryKey: ['dashboard'] }) } })
}

export function useUpdateTeacher() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: ({ id, data }: { id: string; data: UpdateTeacherDTO }) => updateTeacher(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: ['teachers'] }) })
}

export function useDeleteTeacher() {
  const qc = useQueryClient()
  return useMutation({ mutationFn: (id: string) => deleteTeacher(id), onSuccess: () => { qc.invalidateQueries({ queryKey: ['teachers'] }); qc.invalidateQueries({ queryKey: ['dashboard'] }) } })
}

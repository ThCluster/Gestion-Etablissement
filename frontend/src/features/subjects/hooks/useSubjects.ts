import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getSubjects, createSubject, updateSubject, deleteSubject } from '../api/subjectsApi'
import type { CreateSubjectDTO, UpdateSubjectDTO } from '@/types/subject'

export function useSubjects() { return useQuery({ queryKey: ['subjects'], queryFn: getSubjects }) }
export function useCreateSubject() { const qc = useQueryClient(); return useMutation({ mutationFn: (data: CreateSubjectDTO) => createSubject(data), onSuccess: () => qc.invalidateQueries({ queryKey: ['subjects'] }) }) }
export function useUpdateSubject() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, data }: { id: string; data: UpdateSubjectDTO }) => updateSubject(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: ['subjects'] }) }) }
export function useDeleteSubject() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteSubject(id), onSuccess: () => qc.invalidateQueries({ queryKey: ['subjects'] }) }) }

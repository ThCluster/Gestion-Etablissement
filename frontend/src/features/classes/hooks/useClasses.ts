import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getClasses, getClassById, createClass, updateClass, deleteClass } from '../api/classesApi'
import type { CreateClassDTO, UpdateClassDTO } from '@/types/class'

export function useClasses() { return useQuery({ queryKey: ['classes'], queryFn: getClasses }) }
export function useClass(id: string) { return useQuery({ queryKey: ['classes', id], queryFn: () => getClassById(id), enabled: !!id }) }
export function useCreateClass() { const qc = useQueryClient(); return useMutation({ mutationFn: (data: CreateClassDTO) => createClass(data), onSuccess: () => { qc.invalidateQueries({ queryKey: ['classes'] }); qc.invalidateQueries({ queryKey: ['dashboard'] }) } }) }
export function useUpdateClass() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, data }: { id: string; data: UpdateClassDTO }) => updateClass(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: ['classes'] }) }) }
export function useDeleteClass() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteClass(id), onSuccess: () => { qc.invalidateQueries({ queryKey: ['classes'] }); qc.invalidateQueries({ queryKey: ['dashboard'] }) } }) }

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getGrades, getGradesByStudent, createGrade, updateGrade, deleteGrade, getBulletin } from '../api/gradesApi'
import type { CreateGradeDTO, UpdateGradeDTO } from '@/types/grade'

export function useGrades() { return useQuery({ queryKey: ['grades'], queryFn: getGrades }) }
export function useStudentGrades(studentId: string) { return useQuery({ queryKey: ['grades', 'student', studentId], queryFn: () => getGradesByStudent(studentId), enabled: !!studentId }) }
export function useBulletin(studentId: string, semester: 1 | 2 = 1) { return useQuery({ queryKey: ['bulletin', studentId, semester], queryFn: () => getBulletin(studentId, semester), enabled: !!studentId }) }
export function useCreateGrade() { const qc = useQueryClient(); return useMutation({ mutationFn: (data: CreateGradeDTO) => createGrade(data), onSuccess: () => { qc.invalidateQueries({ queryKey: ['grades'] }); qc.invalidateQueries({ queryKey: ['dashboard'] }) } }) }
export function useUpdateGrade() { const qc = useQueryClient(); return useMutation({ mutationFn: ({ id, data }: { id: string; data: UpdateGradeDTO }) => updateGrade(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: ['grades'] }) }) }
export function useDeleteGrade() { const qc = useQueryClient(); return useMutation({ mutationFn: (id: string) => deleteGrade(id), onSuccess: () => qc.invalidateQueries({ queryKey: ['grades'] }) }) }

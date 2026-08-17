import { useQuery } from '@tanstack/react-query'
import { getSchedule, getScheduleByClass } from '../api/scheduleApi'

export function useSchedule() { return useQuery({ queryKey: ['schedule'], queryFn: getSchedule }) }
export function useClassSchedule(classId: string) { return useQuery({ queryKey: ['schedule', classId], queryFn: () => getScheduleByClass(classId), enabled: !!classId }) }

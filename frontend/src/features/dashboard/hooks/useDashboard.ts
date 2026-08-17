import { useQuery } from '@tanstack/react-query'
import { getStats, getRecentActivity } from '../api/dashboardApi'

export function useDashboardStats() {
  return useQuery({
    queryKey: ['dashboard', 'stats'],
    queryFn: getStats,
  })
}

export function useRecentActivity() {
  return useQuery({
    queryKey: ['dashboard', 'activity'],
    queryFn: getRecentActivity,
  })
}

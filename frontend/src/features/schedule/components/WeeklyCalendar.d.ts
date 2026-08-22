import type { TimeSlot } from '@/types/schedule';
interface WeeklyCalendarProps {
    slots: TimeSlot[];
    subjectNames?: Record<string, string>;
}
export declare function WeeklyCalendar({ slots, subjectNames }: WeeklyCalendarProps): import("react").JSX.Element;
export default WeeklyCalendar;

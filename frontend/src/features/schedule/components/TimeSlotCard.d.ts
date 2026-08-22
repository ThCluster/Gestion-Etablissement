import type { TimeSlot } from '@/types/schedule';
interface TimeSlotCardProps {
    slot: TimeSlot;
    subjectName?: string;
    teacherName?: string;
}
export declare function TimeSlotCard({ slot, subjectName, teacherName }: TimeSlotCardProps): import("react").JSX.Element;
export default TimeSlotCard;

export type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday';
export interface TimeSlot {
    id: string;
    classId: string;
    subjectId: string;
    teacherId: string;
    dayOfWeek: DayOfWeek;
    startTime: string;
    endTime: string;
    room: string;
}
export type CreateTimeSlotDTO = Omit<TimeSlot, 'id'>;
export type UpdateTimeSlotDTO = Partial<CreateTimeSlotDTO>;

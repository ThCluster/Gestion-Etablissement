import type { TimeSlot, CreateTimeSlotDTO } from '@/types/schedule';
export declare function getSchedule(): Promise<TimeSlot[]>;
export declare function getScheduleByClass(classId: string): Promise<TimeSlot[]>;
export declare function createSlot(data: CreateTimeSlotDTO): Promise<TimeSlot>;

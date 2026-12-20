import { Student } from '../../students/entities/student.entity';
import { Batch } from '../../batch/entities/batch.entity';
export declare class Review {
    id: string;
    rating: number;
    comment: string;
    studentId: string | null;
    student: Student;
    batchId: string | null;
    batch: Batch;
    createdAt: Date;
    updatedAt: Date;
}

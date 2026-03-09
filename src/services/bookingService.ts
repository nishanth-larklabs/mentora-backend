import { Booking } from '../models/Booking';
import { Student } from '../models/Student';
import { Lesson } from '../models/Lesson';

export class BookingService {
  private bookingModel: typeof Booking;
  private studentModel: typeof Student;
  private lessonModel: typeof Lesson;

  constructor(
    bookingModel: typeof Booking,
    studentModel: typeof Student,
    lessonModel: typeof Lesson
  ) {
    this.bookingModel = bookingModel;
    this.studentModel = studentModel;
    this.lessonModel = lessonModel;
  }

  async createBooking(parentId: number, studentId: number, lessonId: number) {
    // Verify student belongs to parent
    const student = await this.studentModel.findOne({ where: { id: studentId, parent_id: parentId } });
    if (!student) {
      throw new Error('Student not found or does not belong to you');
    }

    // Verify lesson exists
    const lesson = await this.lessonModel.findByPk(lessonId);
    if (!lesson) {
      throw new Error('Lesson not found');
    }

    // Check if booking already exists
    const existing = await this.bookingModel.findOne({ where: { student_id: studentId, lesson_id: lessonId } });
    if (existing) {
      throw new Error('Student is already enrolled in this lesson');
    }

    const booking = await this.bookingModel.create({
      student_id: studentId,
      lesson_id: lessonId,
    });

    return booking;
  }
}

import { Session } from '../models/Session';
import { Lesson } from '../models/Lesson';
import { SessionAttendance } from '../models/SessionAttendance';
import { Booking } from '../models/Booking';

export class SessionService {
  private sessionModel: typeof Session;
  private lessonModel: typeof Lesson;
  private bookingModel: typeof Booking;
  private sessionAttendanceModel: typeof SessionAttendance;

  constructor(
    sessionModel: typeof Session,
    lessonModel: typeof Lesson,
    bookingModel: typeof Booking,
    sessionAttendanceModel: typeof SessionAttendance
  ) {
    this.sessionModel = sessionModel;
    this.lessonModel = lessonModel;
    this.bookingModel = bookingModel;
    this.sessionAttendanceModel = sessionAttendanceModel;
  }

  async createSession(mentorId: number, lessonId: number, date: string, topic: string, summary: string) {
    const lesson = await this.lessonModel.findOne({ where: { id: lessonId, mentor_id: mentorId } });
    if (!lesson) {
      throw new Error('Lesson not found or you are not the mentor');
    }

    const session = await this.sessionModel.create({
      lesson_id: lessonId,
      date: new Date(date),
      topic,
      summary,
    });

    return session;
  }

  async getSessions(lessonId: number) {
    const sessions = await this.sessionModel.findAll({ where: { lesson_id: lessonId } });
    return sessions;
  }

  async joinSession(sessionId: number, studentId: number) {
    const session = await this.sessionModel.findByPk(sessionId);
    if (!session) {
      throw new Error('Session not found');
    }

    const booking = await this.bookingModel.findOne({ where: { student_id: studentId, lesson_id: session.lesson_id } });
    if (!booking) {
      throw new Error('Student is not enrolled in this lesson');
    }

    const [attendance, created] = await this.sessionAttendanceModel.findOrCreate({
      where: { session_id: sessionId, student_id: studentId },
    });

    if (!created) {
      throw new Error('Attendance already marked');
    }

    return attendance;
  }
}

import { AuthService } from './services/authService';
import { StudentService } from './services/studentService';
import { LessonService } from './services/lessonService';
import { BookingService } from './services/bookingService';
import { SessionService } from './services/sessionService';
import { LlmService } from './services/llmService';

import { User } from './models/User';
import { Student } from './models/Student';
import { Lesson } from './models/Lesson';
import { Booking } from './models/Booking';
import { Session } from './models/Session';
import { SessionAttendance } from './models/SessionAttendance';

export class Container {
  public readonly authService: AuthService;
  public readonly studentService: StudentService;
  public readonly lessonService: LessonService;
  public readonly bookingService: BookingService;
  public readonly sessionService: SessionService;
  public readonly llmService: LlmService;

  constructor() {
    this.authService = new AuthService(User);
    this.studentService = new StudentService(Student);
    this.lessonService = new LessonService(Lesson);
    this.bookingService = new BookingService(Booking, Student, Lesson);
    this.sessionService = new SessionService(Session, Lesson, Booking, SessionAttendance);
    this.llmService = new LlmService();
  }
}

// Export a singleton instance of the container
export const container = new Container();

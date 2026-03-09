import { sequelize } from '../config/database';
import { User } from './User';
import { Student } from './Student';
import { Lesson } from './Lesson';
import { Booking } from './Booking';
import { Session } from './Session';
import { SessionAttendance } from './SessionAttendance';

// Define relationships
// User (Parent) -> Student
User.hasMany(Student, { foreignKey: 'parent_id', as: 'students' });
Student.belongsTo(User, { foreignKey: 'parent_id', as: 'parent' });

// User (Mentor) -> Lesson
User.hasMany(Lesson, { foreignKey: 'mentor_id', as: 'lessons' });
Lesson.belongsTo(User, { foreignKey: 'mentor_id', as: 'mentor' });

// Student <-> Lesson (Through Booking)
Student.belongsToMany(Lesson, { through: Booking, foreignKey: 'student_id', otherKey: 'lesson_id', as: 'enrolledLessons' });
Lesson.belongsToMany(Student, { through: Booking, foreignKey: 'lesson_id', otherKey: 'student_id', as: 'enrolledStudents' });

// Lesson -> Session
Lesson.hasMany(Session, { foreignKey: 'lesson_id', as: 'sessions' });
Session.belongsTo(Lesson, { foreignKey: 'lesson_id', as: 'lesson' });

// Session <-> Student (Through SessionAttendance)
Session.belongsToMany(Student, { through: SessionAttendance, foreignKey: 'session_id', otherKey: 'student_id', as: 'attendees' });
Student.belongsToMany(Session, { through: SessionAttendance, foreignKey: 'student_id', otherKey: 'session_id', as: 'attendedSessions' });

export {
  sequelize,
  User,
  Student,
  Lesson,
  Booking,
  Session,
  SessionAttendance,
};

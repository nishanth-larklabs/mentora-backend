import { Student } from '../models/Student';

export class StudentService {
  private studentModel: typeof Student;

  constructor(studentModel: typeof Student) {
    this.studentModel = studentModel;
  }

  async createStudent(parentId: number, name: string) {
    const student = await this.studentModel.create({
      parent_id: parentId,
      name,
    });
    return student;
  }

  async getStudentsByParent(parentId: number) {
    const students = await this.studentModel.findAll({ where: { parent_id: parentId } });
    return students;
  }
}

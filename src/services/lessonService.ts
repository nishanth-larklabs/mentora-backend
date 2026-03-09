import { Lesson } from '../models/Lesson';

export class LessonService {
  private lessonModel: typeof Lesson;

  constructor(lessonModel: typeof Lesson) {
    this.lessonModel = lessonModel;
  }

  async createLesson(mentorId: number, title: string, description: string) {
    const lesson = await this.lessonModel.create({
      mentor_id: mentorId,
      title,
      description,
    });
    return lesson;
  }
}

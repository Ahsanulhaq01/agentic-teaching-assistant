import { z } from 'zod';

const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid MongoDB ObjectId');

const completedLessonSchema = z.object({
  lessonId: objectIdSchema,
});

const solvedProblemSchema = z.object({
  problemId: objectIdSchema,
});

export { completedLessonSchema, solvedProblemSchema };

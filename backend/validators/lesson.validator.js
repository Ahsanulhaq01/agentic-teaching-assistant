import { z } from 'zod';

const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid MongoDB ObjectId');

const lessonSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, 'Title must contain at least 2 characters')
    .max(150, 'Title cannot exceed 150 characters'),

  content: z
    .string()
    .trim()
    .min(1, 'Lesson content is required')
    .max(50000, 'Content cannot exceed 50000 characters'),

  topicId: objectIdSchema.optional(),

  order: z.number().int('Order must be an integer').min(0, 'Order cannot be negative').optional(),

  difficulty: z.enum(['Easy', 'Medium', 'Hard']).optional(),
});

const createLessonSchema = lessonSchema;

const updateLessonSchema = lessonSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, 'At least one field is required for an update');

const lessonParamsSchema = z.object({
  id: objectIdSchema,
});

const getLessonsQuerySchema = z.object({
  topicId: objectIdSchema.optional(),
});

export { createLessonSchema, updateLessonSchema, lessonParamsSchema, getLessonsQuerySchema };

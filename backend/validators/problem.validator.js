import { z } from 'zod';

const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid Problem ID');

const problemSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, 'Title must contain at least 2 characters')
    .max(150, 'Title cannot exceed 150 characters'),
  description: z
    .string()
    .trim()
    .min(1, 'Description is required')
    .max(10000, 'Description cannot exceed 10000 characters'),

  difficulty: z.enum(['Easy', 'Medium', 'Hard']).optional(),

  category: z.enum(['Programming', 'DSA']).optional(),

  starterCode: z.string().max(20000, 'Starter code cannot exceed 20000 characters').optional(),
  topicId: objectIdSchema,
});

const createProblemSchema = problemSchema;

const updateProblemSchema = problemSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, 'At least one field is required for an update');

const problemParamsSchema = z.object({
  id: objectIdSchema,
});

const getProblemsQuerySchema = z.object({
  category: z.enum(['Programming', 'DSA']).optional(),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']).optional(),
});

export { createProblemSchema, updateProblemSchema, problemParamsSchema, getProblemsQuerySchema };

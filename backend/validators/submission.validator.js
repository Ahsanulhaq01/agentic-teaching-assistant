import { z } from 'zod';

const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid problem ID');

const createSubmissionSchema = z.object({
  problemId: objectIdSchema,

  code: z.string().min(1, 'Code is required').max(50000, 'Code cannot exceed 50000 characters'),

  language: z
    .string()
    .trim()
    .min(1, 'Language is required')
    .max(50, 'Language cannot exceed 50 characters')
    .optional()
    .default('python'),
});

export { createSubmissionSchema };

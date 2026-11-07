import { z } from 'zod';

const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid topic ID');

const topicSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, 'Title must contain at least 2 characters')
    .max(100, 'Title cannot exceed 100 characters'),

  description: z.string().trim().max(1000, 'Description cannot exceed 1000 characters').optional(),

  category: z.enum(['Programming', 'DSA']).optional(),

  order: z.number().int('Order must be an integer').min(0, 'Order cannot be negative').optional(),

  isPublished: z.boolean().optional(),
});

const createTopicSchema = topicSchema;

const updateTopicSchema = topicSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, 'At least one field is required for an update');

const topicParamsSchema = z.object({
  id: objectIdSchema,
});

export { createTopicSchema, updateTopicSchema, topicParamsSchema };

import { z } from 'zod';

const textSchema = z.string().trim().min(1, 'This field is required');

const codeSchema = z
  .string()
  .refine((code) => code.trim().length > 0, 'Code is required')
  .max(50000, 'Code cannot exceed 50000 characters');

const explainSchema = z.object({
  concept: textSchema.max(200, 'Concept cannot exceed 200 characters'),
  topic: textSchema.max(200, 'Topic cannot exceed 200 characters'),
});

const hintSchema = z.object({
  problem: textSchema.max(10000, 'Problem cannot exceed 10000 characters'),
  student_code: z.string().max(50000, 'Code cannot exceed 50000 characters'),
});

const feedbackSchema = z.object({
  code: codeSchema,
  problem: textSchema.max(10000, 'Problem cannot exceed 10000 characters'),
});

const stepsSchema = z.object({
  problem: textSchema.max(10000, 'Problem cannot exceed 10000 characters'),
});
const chatSchema = z.object({
  message: textSchema.max(5000, 'Message cannot exceed 5000 characters'),
  history: z.array(z.unknown()).optional().default([]),
});

export { explainSchema, hintSchema, feedbackSchema, stepsSchema, chatSchema };

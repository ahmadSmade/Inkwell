import { z } from 'zod';
export const registerSchema = z.object({
  name: z.string().trim().min(2).max(60),
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(8).max(100),
});
export const loginSchema = z.object({ email: z.string().trim().toLowerCase().email(), password: z.string().min(1) });
export const postSchema = z.object({
  title: z.string().trim().min(3).max(150),
  content: z.string().trim().min(10).max(20000),
  category: z.string().trim().min(1).max(40).default('General'),
});

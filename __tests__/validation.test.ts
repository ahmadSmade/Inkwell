import { registerSchema, postSchema } from '@/lib/validation';
test('register normalises email and rejects short passwords', () => {
  expect(registerSchema.parse({ name: 'Ana', email: ' ANA@x.io ', password: 'longenough' }).email).toBe('ana@x.io');
  expect(() => registerSchema.parse({ name: 'Ana', email: 'ana@x.io', password: 'short' })).toThrow();
});
test('post requires title and content, defaults category', () => {
  expect(postSchema.parse({ title: 'Hello', content: 'Ten chars+ body' }).category).toBe('General');
  expect(() => postSchema.parse({ title: 'x', content: 'y' })).toThrow();
});

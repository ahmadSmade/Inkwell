/** @jest-environment node */
import { signToken, userIdFromRequest, COOKIE } from '@/lib/auth';
beforeAll(() => { process.env.JWT_SECRET = 'test-secret'; });
const req = (cookie?: string) => new Request('http://x', { headers: cookie ? { cookie } : {} });
test('valid token resolves user id', () => expect(userIdFromRequest(req(`${COOKIE}=${signToken('u9')}`))).toBe('u9'));
test('missing or tampered token is 401', () => {
  expect(() => userIdFromRequest(req())).toThrow('Not authenticated');
  expect(() => userIdFromRequest(req(`${COOKIE}=garbage`))).toThrow('Invalid or expired');
});

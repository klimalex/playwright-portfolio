import { test, expect } from '../../fixtures/test';
import { apiUser } from '../../test-data/users';

test.describe('Auth API', { tag: '@api' }, () => {
  test('login returns tokens and /auth/me returns the same user', { tag: '@smoke' }, async ({ auth }) => {
    const loginRes = await auth.login(apiUser.username, apiUser.password);
    expect(loginRes.status()).toBe(200);

    const session = await loginRes.json();
    expect(session).toMatchObject({
      username: apiUser.username,
      accessToken: expect.any(String),
      refreshToken: expect.any(String),
    });

    const meRes = await auth.me(session.accessToken);
    expect(meRes.status()).toBe(200);
    expect(await meRes.json()).toMatchObject({ id: session.id, username: apiUser.username });
  });

  test('login with a wrong password is rejected', async ({ auth }) => {
    const res = await auth.login(apiUser.username, 'wrong-password');

    expect(res.status()).toBe(400);
    expect(await res.json()).toEqual({ message: 'Invalid credentials' });
  });

  test('/auth/me without a token is unauthorized', async ({ auth }) => {
    const res = await auth.me();

    expect(res.status()).toBe(401);
  });

  test('/auth/me with a malformed token is unauthorized', async ({ auth }) => {
    const res = await auth.me('not-a-real-token');

    expect(res.status()).toBe(401);
  });
});

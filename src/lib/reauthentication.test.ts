import { Resource } from './ng2-rest';

describe('session-scoped 401 reauthentication', () => {
  it('shares a stable callback without merging independent authentication scopes', async () => {
    const origins = ['http://session-a.test', 'http://session-b.test'];
    const authenticated = [false, false];
    const requests = [0, 0];
    const callbacks = origins.map((_origin, index) => vi.fn(async () => {
      await new Promise(resolve => setTimeout(resolve, 30));
      authenticated[index] = true;
      return true;
    }));
    origins.forEach((origin, index) => {
      Resource.registerTransport('js-mock', async () => {
        requests[index]++;
        return Response.json({ ok: authenticated[index] }, { status: authenticated[index] ? 200 : 401 });
      }, origin);
    });
    const batch = () => Promise.all(origins.flatMap((origin, index) =>
      Array.from({ length: 4 }, () => Resource.create<{ ok: boolean }>(origin, '/protected', { strategy: 'js-mock' })
        .model().get(undefined, undefined, { reauthenticateOn401: callbacks[index] })),
    ));
    const responses = await batch();
    expect(responses.map(response => response.body.json)).toEqual(Array.from({ length: 8 }, () => ({ ok: true })));
    expect(callbacks.map(callback => callback.mock.calls.length)).toEqual([1, 1]);
    expect(requests).toEqual([8, 8]);
    authenticated.fill(false);
    await batch();
    expect(callbacks.map(callback => callback.mock.calls.length)).toEqual([2, 2]);
  });

  it('does not retry a protected request after a rejected refresh', async () => {
    const origin = 'http://failed-session.test';
    const transport = vi.fn(async () => Response.json({ error: 'unauthorized' }, { status: 401 }));
    Resource.registerTransport('js-mock', transport, origin);
    const refresh = vi.fn(async () => false);
    await expect(Resource.create(origin, '/protected', { strategy: 'js-mock' })
      .model().get(undefined, undefined, { reauthenticateOn401: refresh })).rejects.toBeDefined();
    expect(refresh).toHaveBeenCalledTimes(1);
    expect(transport).toHaveBeenCalledTimes(1);
  });
});

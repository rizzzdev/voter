import { container } from '$lib/container';
import { getOrSetCache } from '$lib/server';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ cookies }) => {
  const token = cookies.get('session_token');
  let user = null;

  if (token) {
    const response = await container.authService.verifySession(token);
    if (response.success && response.data) {
      user = response.data;
    }
  }

  // Load active election title for navbar if available.
  // Runs on EVERY page across the whole site, so this is cached with a short TTL —
  // uncached, it was the single largest contributor to DB pool contention under load
  // (see scripts/k6-load-test.js) since it fired on every anonymous/authenticated request alike.
  const activeElections = await getOrSetCache('elections:active', 15_000, () =>
    container.electionService.findActive()
  );
  const mainElection = activeElections.success && activeElections.data?.[0] ? activeElections.data[0] : null;

  return {
    user,
    electionTitle: mainElection?.title || undefined
  };
};

import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

/**
 * Centralized guard for every /voter/* page load — previously the identical 2-line check
 * (`if (!user) throw redirect(303, '/auth/login')` + `if (user.mustChangePassword) throw
 * redirect(303, '/auth/change-password')`) was copy-pasted into every single voter
 * +page.server.ts (dashboard, elections, elections/[id], elections/[id]/results, history — 5
 * files). This layout runs for the whole /voter subtree via SvelteKit's load waterfall, so a
 * new voter route is protected automatically without anyone having to remember to paste the
 * same guard again.
 *
 * EXCEPTION: /voter/vote is deliberately skipped here. It's the destination of the separate
 * token-login flow (/auth/token — no username/password), with a genuinely different auth model:
 * anonymous `?token=` query-string logins are legal there, its own "not logged in" redirect goes
 * to /auth/token (not /auth/login), and mustChangePassword is already enforced at the token
 * login action itself (src/routes/auth/token/+page.server.ts) before a session is ever created.
 * Applying this guard to it would break that flow outright (wrong redirect target, and it would
 * reject the page before its own load() gets a chance to process an incoming ?token=). Its
 * +page.server.ts remains fully self-guarded, exactly as before — see also the hooks.server.ts
 * lockdown that already confines a token-login session to /voter/vote and a short allow-list.
 */
export const load: LayoutServerLoad = async ({ parent, url }) => {
  const { user } = await parent();

  if (url.pathname === '/voter/vote') {
    return { user };
  }

  if (!user) {
    throw redirect(303, '/auth/login');
  }
  if (user.mustChangePassword) {
    throw redirect(303, '/auth/change-password');
  }

  return { user };
};

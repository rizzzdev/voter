import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

/**
 * Centralized guard for every /admin/* page load — previously this exact 3-line check
 * (`if (!user || user.role !== 'ADMIN') throw redirect(303, '/auth/login')`) was copy-pasted
 * into every single +page.server.ts under /admin (12+ files). That's not wrong today — every
 * one of them did have it — but it meant a brand-new admin route added later would be wide open
 * unless whoever wrote it remembered to paste the same 3 lines. This layout runs for the whole
 * /admin subtree via SvelteKit's load waterfall, so new routes are protected automatically.
 *
 * Deliberately load-only: form `actions` are NOT covered by layout `load()` in SvelteKit (they
 * run independently of the load chain), so every action's own `if (!user || user.role !== 'ADMIN')
 * return fail(401, ...)` check stays in place — that part isn't scattered/gap-prone in the same
 * way, since an action without its own check simply wouldn't compile against real usage patterns
 * here, and each one already has it. Not touched by this fix.
 */
export const load: LayoutServerLoad = async ({ parent }) => {
  const { user } = await parent();

  if (!user || user.role !== 'ADMIN') {
    throw redirect(303, '/auth/login');
  }

  return { user };
};

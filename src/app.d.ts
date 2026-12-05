// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
import type { AuthPrincipal } from '$lib/modules';

declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			requestId: string;
			userSessionId?: string;
			userRole?: 'ADMIN' | 'VOTER';
			user?: AuthPrincipal;
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};


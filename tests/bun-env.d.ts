// Ambient type reference so `import { describe, test, expect } from 'bun:test'` resolves under
// svelte-check/tsc, without touching tsconfig.json's `compilerOptions.types` — setting that
// globally would turn OFF TypeScript's default "auto-include everything under @types/*" behavior
// and silently drop @types/bcrypt, @types/pdfkit, @types/node, @types/pg, etc. for the rest of
// the project. Scoping the reference to this one ambient .d.ts file (already picked up by
// .svelte-kit/tsconfig.json's `include: ["../tests/**/*.ts"]`) avoids that blast radius entirely.
/// <reference types="bun-types" />

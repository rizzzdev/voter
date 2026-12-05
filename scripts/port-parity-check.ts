/**
 * Stage 6 — Port Parity Runtime Smoke Test
 *
 * Static parity (every production adapter fully implements the same Port interface as its
 * in-memory counterpart) is already enforced by `bun x tsc --noEmit` failing to compile
 * `productionAdapters`/`prototypeAdapters` against the shared `AppAdapters` type if a method
 * is missing or has a mismatched signature — see src/lib/adapters/types.ts.
 *
 * This script covers what the type system cannot: that identical inputs against the
 * prototype (in-memory) and production (Prisma/Disk/Db) adapters produce response DTOs with
 * the same SHAPE (same keys). It intentionally does NOT assert identical pass/fail BEHAVIOR
 * for auth, because InMemoryAuthAdapter's permissive password matching is a deliberate
 * Stage 3 prototyping convenience, not a production security boundary.
 */

import { prototypeAdapters } from '../src/lib/adapters/prototype';
import { productionAdapters } from '../src/lib/adapters/production';

let failures = 0;

function sameShape(label: string, a: unknown, b: unknown): void {
  const keysOf = (v: unknown): string[] =>
    v && typeof v === 'object' ? Object.keys(v as Record<string, unknown>).sort() : [];
  const ak = keysOf(a);
  const bk = keysOf(b);
  const match = JSON.stringify(ak) === JSON.stringify(bk);
  console.log(`${match ? '✅' : '❌'} ${label}`);
  if (!match) {
    failures++;
    console.log(`   prototype keys: ${ak.join(', ')}`);
    console.log(`   production keys: ${bk.join(', ')}`);
  }
}

async function checkCandidatePort(): Promise<void> {
  const electionId = 'elec-osis-2026';
  const input = {
    electionId,
    candidateNumber: 999,
    name: 'Parity Test Candidate',
    vision: 'Visi uji parity',
    mission: ['Misi uji parity'],
    workPrograms: ['Program uji parity']
  };

  const protoCreated = await prototypeAdapters.candidate.create(input);
  const prodCreated = await productionAdapters.candidate.create(input);
  sameShape('CandidatePort.create() shape', protoCreated, prodCreated);

  const protoUpdated = await prototypeAdapters.candidate.update(protoCreated.id, { name: 'Updated Parity' });
  const prodUpdated = await productionAdapters.candidate.update(prodCreated.id, { name: 'Updated Parity' });
  sameShape('CandidatePort.update() shape', protoUpdated, prodUpdated);

  const protoDeleted = await prototypeAdapters.candidate.softDelete(protoCreated.id, 'parity-script');
  const prodDeleted = await productionAdapters.candidate.softDelete(prodCreated.id, 'parity-script');
  console.log(`${protoDeleted === prodDeleted ? '✅' : '❌'} CandidatePort.softDelete() both return ${protoDeleted}`);
  if (protoDeleted !== prodDeleted) failures++;
}

async function checkAuthPort(): Promise<void> {
  const protoSession = await prototypeAdapters.auth.login({ username: 'admin', password: 'Admin123!' });
  const prodSession = await productionAdapters.auth.login({ username: 'admin', password: 'Admin123!' });
  sameShape('AuthPort.login() success shape', protoSession, prodSession);
  sameShape('AuthPort.login() user principal shape', protoSession?.user, prodSession?.user);

  const prodFail = await productionAdapters.auth.login({ username: 'admin', password: 'definitely-wrong' });
  console.log(`${prodFail === null ? '✅' : '❌'} AuthPort(production).login() rejects wrong password`);
  if (prodFail !== null) failures++;
}

async function checkFileStoragePort(): Promise<void> {
  const input = { name: 'parity-test.png', type: 'image/png', buffer: new Uint8Array([1, 2, 3, 4]).buffer };
  const protoStored = await prototypeAdapters.storage.upload(input);
  const prodStored = await productionAdapters.storage.upload(input);
  sameShape('FileStoragePort.upload() shape', protoStored, prodStored);

  await prototypeAdapters.storage.delete(protoStored.id);
  await productionAdapters.storage.delete(prodStored.id);
}

async function checkTaskLifecyclePort(): Promise<void> {
  const protoTask = await prototypeAdapters.task.startTask('REPORT_EXPORT', 10);
  const prodTask = await productionAdapters.task.startTask('REPORT_EXPORT', 10);
  sameShape('TaskLifecyclePort.startTask() shape', protoTask, prodTask);

  const protoProgress = await prototypeAdapters.task.updateProgress(protoTask.id, 5);
  const prodProgress = await productionAdapters.task.updateProgress(prodTask.id, 5);
  sameShape('TaskLifecyclePort.updateProgress() shape', protoProgress, prodProgress);

  const protoDone = await prototypeAdapters.task.completeTask(protoTask.id);
  const prodDone = await productionAdapters.task.completeTask(prodTask.id);
  sameShape('TaskLifecyclePort.completeTask() shape', protoDone, prodDone);
}

async function main(): Promise<void> {
  console.log('🔍 Port Parity Runtime Smoke Test (prototype vs production adapters)\n');

  await checkCandidatePort();
  await checkAuthPort();
  await checkFileStoragePort();
  await checkTaskLifecyclePort();

  if (failures > 0) {
    console.error(`\n❌ Port Parity FAILED: ${failures} shape mismatch(es) found.\n`);
    process.exit(1);
  }

  console.log('\n🎉 Port Parity PASSED: all tested ports return identically-shaped DTOs.\n');
  process.exit(0);
}

main().catch((err) => {
  console.error('❌ Port Parity script crashed:', err);
  process.exit(1);
});

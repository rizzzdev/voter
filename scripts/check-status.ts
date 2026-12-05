import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

interface StageRequirement {
	stage: number;
	name: string;
	marker: string;
	requiredFiles: string[];
}

const STAGE_REQUIREMENTS: Record<number, StageRequirement> = {
	1: {
		stage: 1,
		name: 'Stage 1: Discovery & Scope',
		marker: '### Stage 1: Discovery & Scope — [x] SELESAI',
		requiredFiles: ['SPEC.md', 'STATUS.md']
	},
	2: {
		stage: 2,
		name: 'Stage 2: Project Scaffolding & Prisma Schema Contract',
		marker: '### Stage 2: Project Scaffolding & Prisma Schema Contract — [x] SELESAI',
		requiredFiles: [
			'svelte.config.js',
			'vite.config.ts',
			'prisma/schema.prisma',
			'prisma.config.ts',
			'src/lib/db/client.ts',
			'src/lib/db/index.ts',
			'src/lib/db/generated/index.d.ts',
			'src/lib/components/atoms/index.ts',
			'src/lib/components/molecules/index.ts',
			'src/lib/components/organisms/index.ts',
			'src/lib/components/index.ts',
			'src/lib/adapters/types.ts',
			'src/lib/adapters/index.ts'
		]
	},
	3: {
		stage: 3,
		name: 'Stage 3: UI/UX Prototyping',
		marker: '### Stage 3: UI/UX Prototyping — [x] SELESAI',
		requiredFiles: [
			'src/lib/container.ts',
			'src/lib/modules/index.ts',
			'src/lib/modules/user/index.ts',
			'src/lib/modules/auth/index.ts',
			'src/lib/modules/election/index.ts',
			'src/lib/modules/candidate/index.ts',
			'src/lib/modules/eligibility/index.ts',
			'src/lib/modules/ballot/index.ts',
			'src/lib/modules/audit-log/index.ts',
			'src/lib/modules/storage/index.ts',
			'src/lib/modules/tasks/index.ts',
			'src/lib/modules/report/index.ts',
			'src/lib/adapters/prototype.ts',
			'src/lib/adapters/user/in-memory-user.adapter.ts',
			'src/lib/adapters/auth/in-memory-auth.adapter.ts',
			'src/lib/adapters/election/in-memory-election.adapter.ts',
			'src/lib/adapters/candidate/in-memory-candidate.adapter.ts',
			'src/lib/adapters/eligibility/in-memory-eligibility.adapter.ts',
			'src/lib/adapters/ballot/in-memory-ballot.adapter.ts',
			'src/lib/adapters/audit-log/in-memory-audit-log.adapter.ts',
			'src/lib/adapters/storage/in-memory-file.adapter.ts',
			'src/lib/adapters/tasks/mock-task.adapter.ts',
			'src/lib/adapters/report/mock-report.adapter.ts',
			'src/lib/components/atoms/button.svelte',
			'src/lib/components/atoms/input.svelte',
			'src/lib/components/atoms/select.svelte',
			'src/lib/components/atoms/badge.svelte',
			'src/lib/components/atoms/icon.svelte',
			'src/lib/components/atoms/skeleton.svelte',
			'src/lib/components/atoms/avatar.svelte',
			'src/lib/components/atoms/modal.svelte',
			'src/lib/components/molecules/form-group.svelte',
			'src/lib/components/molecules/search-bar.svelte',
			'src/lib/components/molecules/pagination-nav.svelte',
			'src/lib/components/molecules/progress-bar.svelte',
			'src/lib/components/molecules/stat-card.svelte',
			'src/lib/components/molecules/alert-banner.svelte',
			'src/lib/components/molecules/countdown-timer.svelte',
			'src/lib/components/organisms/navbar.svelte',
			'src/lib/components/organisms/sidebar.svelte',
			'src/lib/components/organisms/data-table.svelte',
			'src/lib/components/organisms/candidate-card.svelte',
			'src/lib/components/organisms/ballot-confirm-modal.svelte',
			'src/routes/+layout.server.ts',
			'src/routes/+layout.svelte',
			'src/routes/+page.server.ts',
			'src/routes/+page.svelte',
			'src/routes/auth/login/+page.server.ts',
			'src/routes/auth/login/+page.svelte',
			'src/routes/auth/change-password/+page.server.ts',
			'src/routes/auth/change-password/+page.svelte',
			'src/routes/auth/logout/+page.server.ts',
			'src/routes/voter/dashboard/+page.server.ts',
			'src/routes/voter/dashboard/+page.svelte',
			'src/routes/voter/elections/+page.server.ts',
			'src/routes/voter/elections/+page.svelte',
			'src/routes/voter/elections/[id]/+page.server.ts',
			'src/routes/voter/elections/[id]/+page.svelte',
			'src/routes/voter/history/+page.server.ts',
			'src/routes/voter/history/+page.svelte',
			'src/routes/admin/dashboard/+page.server.ts',
			'src/routes/admin/dashboard/+page.svelte',
			'src/routes/admin/elections/+page.server.ts',
			'src/routes/admin/elections/+page.svelte',
			'src/routes/admin/elections/[id]/candidates/+page.server.ts',
			'src/routes/admin/elections/[id]/candidates/+page.svelte',
			'src/routes/admin/elections/[id]/eligibility/+page.server.ts',
			'src/routes/admin/elections/[id]/eligibility/+page.svelte',
			'src/routes/admin/elections/[id]/results/+page.server.ts',
			'src/routes/admin/elections/[id]/results/+page.svelte',
			'src/routes/admin/users/+page.server.ts',
			'src/routes/admin/users/+page.svelte',
			'src/routes/admin/audit-logs/+page.server.ts',
			'src/routes/admin/audit-logs/+page.svelte'
		]
	},
	4: {
		stage: 4,
		name: 'Stage 4: Database Connection & Prisma Adapter Setup',
		marker: '### Stage 4: Database Connection & Prisma Adapter Setup — [x] SELESAI',
		requiredFiles: [
			'prisma/seed.ts',
			'src/lib/server/env.schema.ts',
			'src/lib/errors/index.ts',
			'src/lib/types/pagination.ts',
			'src/lib/security/hasher.port.ts',
			'src/lib/security/bun-hasher.adapter.ts',
			'src/lib/security/index.ts',
			'src/lib/db/client.ts',
			'src/lib/db/index.ts',
			'src/lib/adapters/production.ts',
			'src/lib/adapters/user/prisma-user.adapter.ts',
			'src/lib/adapters/auth/prisma-auth.adapter.ts',
			'src/lib/adapters/election/prisma-election.adapter.ts',
			'src/lib/adapters/candidate/prisma-candidate.adapter.ts',
			'src/lib/adapters/eligibility/prisma-eligibility.adapter.ts',
			'src/lib/adapters/ballot/prisma-ballot.adapter.ts',
			'src/lib/adapters/audit-log/prisma-audit-log.adapter.ts',
			'src/lib/adapters/storage/disk-file.adapter.ts',
			'src/lib/adapters/tasks/db-task.adapter.ts',
			'src/lib/adapters/report/prisma-report.adapter.ts'
		]
	},
	5: {
		stage: 5,
		name: 'Stage 5: Fullstack Wiring',
		marker: '### Stage 5: Fullstack Wiring — [x] SELESAI',
		requiredFiles: [
			'src/app.d.ts',
			'src/hooks.server.ts',
			'src/lib/server/logger.ts',
			'src/lib/server/rate-limiter.ts',
			'src/lib/server/index.ts',
			'src/routes/uploads/[...file]/+server.ts',
			'src/routes/api/health/+server.ts',
			'src/routes/api/tasks/[taskId]/+server.ts',
			'src/lib/shared/runes/task-poller.svelte.ts',
			'src/lib/shared/runes/index.ts',
			'src/lib/shared/index.ts'
		]
	},
	6: {
		stage: 6,
		name: 'Stage 6: Resilience Testing & Sanity Check',
		marker: '### Stage 6: Resilience Testing — [x] SELESAI',
		requiredFiles: [
			'scripts/port-parity-check.ts',
			'src/routes/api/upload/+server.ts'
		]
	},
	7: {
		stage: 7,
		name: 'Stage 7: Docker Packaging & VPS Deployment',
		marker: '### Stage 7: Deployment — [x] SELESAI',
		requiredFiles: [
			'Dockerfile',
			'.dockerignore',
			'docker-compose.yml',
			'.env.production.example',
			'.github/workflows/deploy.yml',
			'DEPLOYMENT.md'
		]
	}
};

const PORT_PARITY_TABLE_MARKER = '## Port Parity Registry';

function main(): void {
	const args = process.argv.slice(2);
	const targetStageArg = args[0];

	if (!targetStageArg) {
		console.error('❌ Error: Target stage number is required. Usage: bun run check:status <stage-number>');
		process.exit(1);
	}

	const targetStage = parseInt(targetStageArg, 10);
	if (isNaN(targetStage) || targetStage < 1 || targetStage > 7) {
		console.error(`❌ Error: Invalid stage number "${targetStageArg}". Must be between 1 and 7.`);
		process.exit(1);
	}

	const statusPath = resolve(process.cwd(), 'STATUS.md');
	if (!existsSync(statusPath)) {
		console.error('❌ Error: STATUS.md file not found in current working directory.');
		process.exit(1);
	}

	const statusContent = readFileSync(statusPath, 'utf-8');
	console.log(`\n🔍 Verifying Project Continuity Ledger (STATUS.md) for Stage ${targetStage}...\n`);

	let hasError = false;

	for (let s = 1; s <= targetStage; s++) {
		const req = STAGE_REQUIREMENTS[s];
		if (!req) {
			console.log(`ℹ️ Note: Automated artifact validators for Stage ${s} will be enforced in subsequent stages.`);
			continue;
		}

		console.log(`📋 Checking ${req.name}:`);

		// Check stage marker in STATUS.md
		if (!statusContent.includes(req.marker)) {
			console.error(`   ❌ [FAIL] Stage ${s} is not marked as completed in STATUS.md.`);
			console.error(`      Expected to find: "${req.marker}"`);
			hasError = true;
		} else {
			console.log(`   ✅ [PASS] Stage ${s} is marked as completed in STATUS.md.`);
		}

		// Check required files
		for (const file of req.requiredFiles) {
			const filePath = resolve(process.cwd(), file);
			if (!existsSync(filePath)) {
				console.error(`   ❌ [FAIL] Required file missing: ${file}`);
				hasError = true;
			} else {
				console.log(`   ✅ [PASS] Required file verified: ${file}`);
			}
		}
	}

	if (targetStage >= 6) {
		console.log('📋 Checking Port Parity Registry:');
		const tableStart = statusContent.indexOf(PORT_PARITY_TABLE_MARKER);
		if (tableStart === -1) {
			console.error('   ❌ [FAIL] Port Parity Registry table not found in STATUS.md.');
			hasError = true;
		} else {
			const tableSection = statusContent.slice(tableStart, statusContent.indexOf('\n## ', tableStart + 1));
			const rowLines = tableSection
				.split('\n')
				.filter((line) => line.trim().startsWith('|') && !line.includes('Port Interface') && !line.includes(':---'));

			if (rowLines.length === 0) {
				console.error('   ❌ [FAIL] Port Parity Registry table has no data rows.');
				hasError = true;
			}

			for (const row of rowLines) {
				const isPass = row.includes('✅');
				const portName = row.split('|')[1]?.trim() || row.trim();
				if (!isPass) {
					console.error(`   ❌ [FAIL] Port Parity not confirmed (must be ✅): ${portName}`);
					hasError = true;
				} else {
					console.log(`   ✅ [PASS] Port Parity confirmed: ${portName}`);
				}
			}
		}
	}

	if (hasError) {
		console.error(`\n❌ DoD Verification for Stage ${targetStage} FAILED. Please resolve the issues above.\n`);
		process.exit(1);
	}

	console.log(`\n🎉 DoD Verification for Stage ${targetStage} PASSED! All artifacts and statuses are valid.\n`);
	process.exit(0);
}

main();

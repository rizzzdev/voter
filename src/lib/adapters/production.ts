import type { AppAdapters } from './types';
import { PrismaUserAdapter } from './user';
import { PrismaAuthAdapter } from './auth';
import { PrismaElectionAdapter } from './election';
import { PrismaCandidateAdapter } from './candidate';
import { PrismaEligibilityAdapter } from './eligibility';
import { PrismaBallotAdapter } from './ballot';
import { PrismaAuditLogAdapter } from './audit-log';
import { DiskFileStorageAdapter } from './storage';
import { DbTaskLifecycleAdapter } from './tasks';
import { PrismaReportAdapter } from './report';
import { PrismaDebateQuestionCategoryAdapter, PrismaDebateQuestionAdapter } from './debate-question';
import { RedisTimerAdapter } from './debate-timer';
import { PrismaWaBlastAdapter } from './wa-blast';

const user = new PrismaUserAdapter();
const eligibility = new PrismaEligibilityAdapter(user);
const auth = new PrismaAuthAdapter(user, eligibility);
const election = new PrismaElectionAdapter();
const candidate = new PrismaCandidateAdapter();
const ballot = new PrismaBallotAdapter(eligibility);
const auditLog = new PrismaAuditLogAdapter(user);
const storage = new DiskFileStorageAdapter();
const task = new DbTaskLifecycleAdapter();
const report = new PrismaReportAdapter();
const debateQuestionCategory = new PrismaDebateQuestionCategoryAdapter();
const debateQuestion = new PrismaDebateQuestionAdapter();
const debateTimer = new RedisTimerAdapter();
const waBlast = new PrismaWaBlastAdapter();

export const productionAdapters: AppAdapters = {
  user,
  auth,
  election,
  candidate,
  eligibility,
  ballot,
  auditLog,
  storage,
  task,
  report,
  debateQuestionCategory,
  debateQuestion,
  debateTimer,
  waBlast
};

export {
  user as productionUserAdapter,
  auth as productionAuthAdapter,
  election as productionElectionAdapter,
  candidate as productionCandidateAdapter,
  eligibility as productionEligibilityAdapter,
  ballot as productionBallotAdapter,
  auditLog as productionAuditLogAdapter,
  storage as productionStorageAdapter,
  task as productionTaskAdapter,
  report as productionReportAdapter,
  debateQuestionCategory as productionDebateQuestionCategoryAdapter,
  debateQuestion as productionDebateQuestionAdapter,
  debateTimer as productionDebateTimerAdapter,
  waBlast as productionWaBlastAdapter
};

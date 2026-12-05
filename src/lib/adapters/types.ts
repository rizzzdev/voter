import type {
  UserPort,
  AuthPort,
  ElectionPort,
  CandidatePort,
  VoterEligibilityPort,
  BallotPort,
  AuditLogPort,
  FileStoragePort,
  TaskLifecyclePort,
  ReportPort,
  DebateQuestionCategoryPort,
  DebateQuestionPort,
  DebateTimerPort,
  WaBlastPort
} from '$lib/modules';

export type AdapterMode = 'in-memory' | 'prisma';

export interface AppAdapters {
  user: UserPort;
  auth: AuthPort;
  election: ElectionPort;
  candidate: CandidatePort;
  eligibility: VoterEligibilityPort;
  ballot: BallotPort;
  auditLog: AuditLogPort;
  storage: FileStoragePort;
  task: TaskLifecyclePort;
  report: ReportPort;
  debateQuestionCategory: DebateQuestionCategoryPort;
  debateQuestion: DebateQuestionPort;
  debateTimer: DebateTimerPort;
  waBlast: WaBlastPort;
}

import { productionAdapters } from '$lib/adapters';
import type { AppAdapters } from '$lib/adapters';
import {
  UserRepository,
  UserService,
  AuthRepository,
  AuthService,
  ElectionRepository,
  ElectionService,
  CandidateRepository,
  CandidateService,
  VoterEligibilityRepository,
  VoterEligibilityService,
  BallotRepository,
  BallotService,
  AuditLogRepository,
  AuditLogService,
  FileStorageService,
  TaskLifecycleService,
  ReportService,
  DebateQuestionCategoryRepository,
  DebateQuestionCategoryService,
  DebateQuestionRepository,
  DebateQuestionService,
  DebateTimerRepository,
  DebateTimerService,
  WaBlastService
} from '$lib/modules';

/**
 * ============================================================================
 * 🔀 SWAP POINT — TAHAP 4 (Database Connection & Prisma Adapter Setup)
 * ============================================================================
 * Di Tahap 4, seluruh service diinjeksi dengan Production Prisma Adapters.
 * Literal 1-line swap dari prototypeAdapters ke productionAdapters!
 * ============================================================================
 */
const adapters: AppAdapters = productionAdapters;

class AppContainer {
  // Repositories
  private readonly userRepo: UserRepository;
  private readonly authRepo: AuthRepository;
  private readonly electionRepo: ElectionRepository;
  private readonly candidateRepo: CandidateRepository;
  private readonly eligibilityRepo: VoterEligibilityRepository;
  private readonly ballotRepo: BallotRepository;
  private readonly auditLogRepo: AuditLogRepository;
  private readonly debateQuestionCategoryRepo: DebateQuestionCategoryRepository;
  private readonly debateQuestionRepo: DebateQuestionRepository;
  private readonly debateTimerRepo: DebateTimerRepository;

  // Services (Public API for Server Loaders, Form Actions & Server Routes)
  public readonly userService: UserService;
  public readonly authService: AuthService;
  public readonly electionService: ElectionService;
  public readonly candidateService: CandidateService;
  public readonly eligibilityService: VoterEligibilityService;
  public readonly ballotService: BallotService;
  public readonly auditLogService: AuditLogService;
  public readonly storageService: FileStorageService;
  public readonly taskService: TaskLifecycleService;
  public readonly reportService: ReportService;
  public readonly debateQuestionCategoryService: DebateQuestionCategoryService;
  public readonly debateQuestionService: DebateQuestionService;
  public readonly debateTimerService: DebateTimerService;
  public readonly waBlastService: WaBlastService;

  constructor(ad: AppAdapters) {
    // Injeksi Port ke Pure Repositories
    this.userRepo = new UserRepository(ad.user);
    this.authRepo = new AuthRepository(ad.auth);
    this.electionRepo = new ElectionRepository(ad.election);
    this.candidateRepo = new CandidateRepository(ad.candidate);
    this.eligibilityRepo = new VoterEligibilityRepository(ad.eligibility);
    this.ballotRepo = new BallotRepository(ad.ballot);
    this.auditLogRepo = new AuditLogRepository(ad.auditLog);
    this.debateQuestionCategoryRepo = new DebateQuestionCategoryRepository(ad.debateQuestionCategory);
    this.debateQuestionRepo = new DebateQuestionRepository(ad.debateQuestion);
    this.debateTimerRepo = new DebateTimerRepository(ad.debateTimer);

    // Injeksi Repositories ke Pure Services
    this.userService = new UserService(this.userRepo);
    this.authService = new AuthService(this.authRepo);
    this.electionService = new ElectionService(this.electionRepo);
    this.candidateService = new CandidateService(this.candidateRepo, this.electionRepo);
    this.eligibilityService = new VoterEligibilityService(this.eligibilityRepo);
    this.ballotService = new BallotService(this.ballotRepo);
    this.auditLogService = new AuditLogService(this.auditLogRepo);
    this.debateQuestionCategoryService = new DebateQuestionCategoryService(this.debateQuestionCategoryRepo);
    this.debateQuestionService = new DebateQuestionService(this.debateQuestionRepo, this.debateQuestionCategoryRepo);
    this.debateTimerService = new DebateTimerService(this.debateTimerRepo);

    // Direct Port-to-Service for storage, task, report
    this.storageService = new FileStorageService(ad.storage);
    this.taskService = new TaskLifecycleService(ad.task);
    this.reportService = new ReportService(ad.report);
    this.waBlastService = new WaBlastService(ad.waBlast);
  }
}

export const container = new AppContainer(adapters);

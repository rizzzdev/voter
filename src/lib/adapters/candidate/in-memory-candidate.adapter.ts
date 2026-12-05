import type { CandidatePort, CandidateEntity, CandidateWithVotes, CreateCandidateDto, UpdateCandidateDto } from '$lib/modules';

export class InMemoryCandidateAdapter implements CandidatePort {
  private candidates: Map<string, CandidateEntity> = new Map();
  private voteCounts: Map<string, number> = new Map();

  constructor(initialCandidates: CandidateEntity[] = []) {
    for (const candidate of initialCandidates) {
      this.candidates.set(candidate.id, { ...candidate });
      this.voteCounts.set(candidate.id, 0);
    }
  }

  async findByElectionId(electionId: string): Promise<CandidateEntity[]> {
    return Array.from(this.candidates.values())
      .filter((candidate) => !candidate.deletedAt && candidate.electionId === electionId)
      .sort((candidateA, candidateB) => candidateA.candidateNumber - candidateB.candidateNumber);
  }

  async findById(id: string): Promise<CandidateEntity | null> {
    const candidate = this.candidates.get(id);
    if (!candidate || candidate.deletedAt) return null;
    return { ...candidate };
  }

  async findWithVotesByElectionId(electionId: string): Promise<CandidateWithVotes[]> {
    const list = await this.findByElectionId(electionId);
    let totalVotes = 0;
    const withCounts = list.map((candidate) => {
      const votes = this.voteCounts.get(candidate.id) || 0;
      totalVotes += votes;
      return { ...candidate, voteCount: votes };
    });

    return withCounts.map((candidate) => ({
      ...candidate,
      votePercentage: totalVotes > 0 ? Math.round((candidate.voteCount / totalVotes) * 100) : 0
    }));
  }

  async create(data: CreateCandidateDto): Promise<CandidateEntity> {
    const id = crypto.randomUUID();
    const now = new Date();
    const candidate: CandidateEntity = {
      id,
      electionId: data.electionId,
      candidateType: data.candidateType || 'PAIRED',
      candidateNumber: data.candidateNumber,
      name: data.name,
      viceName: data.viceName || null,
      photoUrl: data.photoUrl || null,
      bannerOrientation: data.bannerOrientation || (data.candidateType === 'PAIRED' ? 'landscape' : 'portrait'),
      vision: data.vision,
      mission: data.mission,
      workPrograms: data.workPrograms ?? [],
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
      createdBy: data.createdBy || null,
      updatedBy: null,
      deletedBy: null
    };

    this.candidates.set(id, candidate);
    this.voteCounts.set(id, 0);
    return { ...candidate };
  }

  async update(id: string, data: UpdateCandidateDto): Promise<CandidateEntity | null> {
    const candidate = this.candidates.get(id);
    if (!candidate || candidate.deletedAt) return null;

    const updated: CandidateEntity = {
      ...candidate,
      candidateType: data.candidateType !== undefined ? data.candidateType : candidate.candidateType,
      candidateNumber: data.candidateNumber !== undefined ? data.candidateNumber : candidate.candidateNumber,
      name: data.name !== undefined ? data.name : candidate.name,
      viceName: data.viceName !== undefined ? data.viceName : candidate.viceName,
      photoUrl: data.photoUrl !== undefined ? data.photoUrl : candidate.photoUrl,
      bannerOrientation: data.bannerOrientation !== undefined ? data.bannerOrientation : candidate.bannerOrientation,
      vision: data.vision !== undefined ? data.vision : candidate.vision,
      mission: data.mission !== undefined ? data.mission : candidate.mission,
      workPrograms: data.workPrograms !== undefined ? data.workPrograms : candidate.workPrograms,
      updatedAt: new Date(),
      updatedBy: data.updatedBy || null
    };

    this.candidates.set(id, updated);
    return { ...updated };
  }

  async softDelete(id: string, deletedBy?: string): Promise<boolean> {
    const candidate = this.candidates.get(id);
    if (!candidate || candidate.deletedAt) return false;

    candidate.deletedAt = new Date();
    candidate.deletedBy = deletedBy || null;
    this.candidates.set(id, candidate);
    return true;
  }

  incrementVote(candidateId: string): void {
    const current = this.voteCounts.get(candidateId) || 0;
    this.voteCounts.set(candidateId, current + 1);
  }
}

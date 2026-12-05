import type {
  CandidatePort,
  CandidateEntity,
  CandidateWithVotes,
  CreateCandidateDto,
  UpdateCandidateDto
} from '$lib/modules';
import { prisma } from '$lib/db';

function parseArrayField(val: string): string | string[] {
  try {
    if (val.trim().startsWith('[')) {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) return parsed as string[];
    }
  } catch {
    // Ignore JSON parse error, fallback to newline split
  }
  if (val.includes('\n')) {
    return val.split('\n').map((entry) => entry.trim()).filter(Boolean);
  }
  return val;
}

function serializeArrayField(val: string | string[]): string {
  if (Array.isArray(val)) {
    return JSON.stringify(val);
  }
  return val;
}

export class PrismaCandidateAdapter implements CandidatePort {
  async findByElectionId(electionId: string): Promise<CandidateEntity[]> {
    const list = await prisma.candidate.findMany({
      where: { electionId, deletedAt: null },
      orderBy: { candidateNumber: 'asc' },
      include: {
        election: { select: { candidateType: true } }
      }
    });

    return list.map((candidate) => ({
      id: candidate.id,
      electionId: candidate.electionId,
      candidateNumber: candidate.candidateNumber,
      name: candidate.name,
      viceName: candidate.viceName,
      photoUrl: candidate.photoUrl,
      vision: candidate.vision,
      mission: parseArrayField(candidate.mission),
      workPrograms: parseArrayField(candidate.workPrograms),
      candidateType: candidate.election?.candidateType,
      bannerOrientation: candidate.bannerOrientation ?? (candidate.election?.candidateType === 'PAIRED' ? 'landscape' : 'portrait'),
      createdAt: candidate.createdAt,
      updatedAt: candidate.updatedAt,
      deletedAt: candidate.deletedAt,
      createdBy: candidate.createdBy,
      updatedBy: candidate.updatedBy,
      deletedBy: candidate.deletedBy
    }));
  }

  async findById(id: string): Promise<CandidateEntity | null> {
    const candidate = await prisma.candidate.findFirst({
      where: { id, deletedAt: null },
      include: {
        election: { select: { candidateType: true } }
      }
    });

    if (!candidate) return null;

    return {
      id: candidate.id,
      electionId: candidate.electionId,
      candidateNumber: candidate.candidateNumber,
      name: candidate.name,
      viceName: candidate.viceName,
      photoUrl: candidate.photoUrl,
      vision: candidate.vision,
      mission: parseArrayField(candidate.mission),
      workPrograms: parseArrayField(candidate.workPrograms),
      candidateType: candidate.election?.candidateType,
      bannerOrientation: candidate.bannerOrientation ?? (candidate.election?.candidateType === 'PAIRED' ? 'landscape' : 'portrait'),
      createdAt: candidate.createdAt,
      updatedAt: candidate.updatedAt,
      deletedAt: candidate.deletedAt,
      createdBy: candidate.createdBy,
      updatedBy: candidate.updatedBy,
      deletedBy: candidate.deletedBy
    };
  }

  async findWithVotesByElectionId(electionId: string): Promise<CandidateWithVotes[]> {
    const list = await prisma.candidate.findMany({
      where: { electionId, deletedAt: null },
      orderBy: { candidateNumber: 'asc' },
      include: {
        election: { select: { candidateType: true } },
        _count: {
          select: { ballots: true }
        }
      }
    });

    let totalVotes = 0;
    const withCounts = list.map((candidate) => {
      const voteCount = Number(candidate._count.ballots);
      totalVotes += voteCount;
      return {
        id: candidate.id,
        electionId: candidate.electionId,
        candidateNumber: candidate.candidateNumber,
        name: candidate.name,
        viceName: candidate.viceName,
        photoUrl: candidate.photoUrl,
        vision: candidate.vision,
        mission: parseArrayField(candidate.mission),
        workPrograms: parseArrayField(candidate.workPrograms),
        candidateType: candidate.election?.candidateType,
        bannerOrientation: candidate.bannerOrientation ?? (candidate.election?.candidateType === 'PAIRED' ? 'landscape' : 'portrait'),
        createdAt: candidate.createdAt,
        updatedAt: candidate.updatedAt,
        deletedAt: candidate.deletedAt,
        createdBy: candidate.createdBy,
        updatedBy: candidate.updatedBy,
        deletedBy: candidate.deletedBy,
        voteCount
      };
    });

    return withCounts.map((candidate) => ({
      ...candidate,
      votePercentage: totalVotes > 0 ? Math.round((candidate.voteCount / totalVotes) * 100) : 0
    }));
  }

  async create(data: CreateCandidateDto): Promise<CandidateEntity> {
    const election = await prisma.election.findUnique({
      where: { id: data.electionId }
    });

    const candidateType = data.candidateType || election?.candidateType || 'PAIRED';
    const bannerOrientation = data.bannerOrientation || (candidateType === 'PAIRED' ? 'landscape' : 'portrait');

    const created = await prisma.candidate.create({
      data: {
        electionId: data.electionId,
        candidateNumber: data.candidateNumber,
        name: data.name.trim(),
        viceName: data.viceName ? data.viceName.trim() : null,
        photoUrl: data.photoUrl || null,
        bannerOrientation,
        vision: data.vision.trim(),
        mission: serializeArrayField(data.mission),
        workPrograms: serializeArrayField(data.workPrograms ?? []),
        createdBy: data.createdBy || null
      }
    });

    return {
      id: created.id,
      electionId: created.electionId,
      candidateNumber: created.candidateNumber,
      name: created.name,
      viceName: created.viceName,
      photoUrl: created.photoUrl,
      vision: created.vision,
      mission: parseArrayField(created.mission),
      workPrograms: parseArrayField(created.workPrograms),
      candidateType,
      bannerOrientation: created.bannerOrientation ?? bannerOrientation,
      createdAt: created.createdAt,
      updatedAt: created.updatedAt,
      deletedAt: created.deletedAt,
      createdBy: created.createdBy,
      updatedBy: created.updatedBy,
      deletedBy: created.deletedBy
    };
  }

  async update(id: string, data: UpdateCandidateDto): Promise<CandidateEntity | null> {
    const existing = await this.findById(id);
    if (!existing) return null;

    const updated = await prisma.candidate.update({
      where: { id },
      data: {
        candidateNumber: data.candidateNumber !== undefined ? data.candidateNumber : undefined,
        name: data.name !== undefined ? data.name.trim() : undefined,
        viceName: data.viceName !== undefined ? data.viceName?.trim() || null : undefined,
        photoUrl: data.photoUrl !== undefined ? data.photoUrl || null : undefined,
        bannerOrientation: data.bannerOrientation !== undefined ? data.bannerOrientation : undefined,
        vision: data.vision !== undefined ? data.vision.trim() : undefined,
        mission: data.mission !== undefined ? serializeArrayField(data.mission) : undefined,
        workPrograms: data.workPrograms !== undefined ? serializeArrayField(data.workPrograms) : undefined,
        updatedBy: data.updatedBy || null
      },
      include: {
        election: { select: { candidateType: true } }
      }
    });

    const candidateType = data.candidateType || updated.election?.candidateType || 'PAIRED';

    return {
      id: updated.id,
      electionId: updated.electionId,
      candidateNumber: updated.candidateNumber,
      name: updated.name,
      viceName: updated.viceName,
      photoUrl: updated.photoUrl,
      vision: updated.vision,
      mission: parseArrayField(updated.mission),
      workPrograms: parseArrayField(updated.workPrograms),
      candidateType,
      bannerOrientation: updated.bannerOrientation ?? (candidateType === 'PAIRED' ? 'landscape' : 'portrait'),
      createdAt: updated.createdAt,
      updatedAt: updated.updatedAt,
      deletedAt: updated.deletedAt,
      createdBy: updated.createdBy,
      updatedBy: updated.updatedBy,
      deletedBy: updated.deletedBy
    };
  }

  async softDelete(id: string, deletedBy?: string): Promise<boolean> {
    const existing = await this.findById(id);
    if (!existing) return false;

    await prisma.candidate.update({
      where: { id },
      data: {
        deletedAt: new Date(),
        deletedBy: deletedBy || null
      }
    });
    return true;
  }
}

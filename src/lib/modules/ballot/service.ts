import { BallotRepository } from './repository';
import type { CastVoteDto } from './dto';
import type { BallotReceipt } from './types';
import type { ApiResponse } from '../common';
import { toSafeErrorMessage } from '../../errors';
import { castVoteSchema } from './validator';

export class BallotService {
  constructor(private readonly repo: BallotRepository) {}

  async castVote(dto: CastVoteDto): Promise<ApiResponse<BallotReceipt>> {
    const parse = castVoteSchema.safeParse(dto);
    if (!parse.success) {
      return { success: false, error: parse.error.issues[0]?.message || 'Data suara tidak valid' };
    }

    try {
      const receipt = await this.repo.castVote(dto);
      return { success: true, data: receipt, message: 'Suara Anda berhasil tercatat secara rahasia' };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal mencatat suara');
      return { success: false, error: errorMsg };
    }
  }

  async countAll(): Promise<ApiResponse<number>> {
    try {
      const count = await this.repo.countAll();
      return { success: true, data: count };
    } catch {
      return { success: true, data: 0 };
    }
  }

  async getReceiptsByUserId(userId: string): Promise<ApiResponse<BallotReceipt[]>> {
    try {
      const receipts = await this.repo.getReceiptsByUserId(userId);
      return { success: true, data: receipts };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memuat tanda terima suara');
      return { success: false, error: errorMsg };
    }
  }
}

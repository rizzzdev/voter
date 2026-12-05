import type { ReportPort } from './port';
import type { ElectionTallyReport, TurnoutSummary } from './types';
import type { ApiResponse } from '../common';
import { toSafeErrorMessage } from '../../errors';

export class ReportService {
  constructor(private readonly adapter: ReportPort) {}

  async getElectionTally(electionId: string): Promise<ApiResponse<ElectionTallyReport>> {
    try {
      const tally = await this.adapter.getElectionTally(electionId);
      if (!tally) return { success: false, error: 'Data rekapitulasi pemilihan tidak ditemukan' };
      return { success: true, data: tally };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memuat rekapitulasi suara');
      return { success: false, error: errorMsg };
    }
  }

  async getGlobalTurnout(): Promise<ApiResponse<TurnoutSummary>> {
    try {
      const summary = await this.adapter.getGlobalTurnout();
      return { success: true, data: summary };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memuat statistik partisipasi');
      return { success: false, error: errorMsg };
    }
  }

  async generateMinutesPdf(electionId: string): Promise<ApiResponse<{ filename: string; content: Buffer }>> {
    try {
      const result = await this.adapter.generateMinutesPdf(electionId);
      if (!result) return { success: false, error: 'Data pemilihan tidak ditemukan' };
      return { success: true, data: result };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal membuat berita acara resmi');
      return { success: false, error: errorMsg };
    }
  }
}

import type { WaBlastPort, SaveWaBlastSettingData } from './port';
import type { WaBlastSettingEntity } from './types';
import type { ApiResponse } from '../common';
import { toSafeErrorMessage } from '../../errors';

export class WaBlastService {
  constructor(private readonly adapter: WaBlastPort) {}

  async getSetting(): Promise<ApiResponse<WaBlastSettingEntity | null>> {
    try {
      const setting = await this.adapter.getSetting();
      return { success: true, data: setting };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memuat pengaturan WA Blast');
      return { success: false, error: errorMsg };
    }
  }

  async saveSetting(data: SaveWaBlastSettingData, updatedBy?: string): Promise<ApiResponse<WaBlastSettingEntity>> {
    if (!data.fonnteToken || !data.fonnteToken.trim()) {
      return { success: false, error: 'Fonnte API key wajib diisi' };
    }

    try {
      const saved = await this.adapter.saveSetting(data, updatedBy);
      return { success: true, data: saved, message: 'Pengaturan WA Blast berhasil disimpan' };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal menyimpan pengaturan WA Blast');
      return { success: false, error: errorMsg };
    }
  }

  async checkStatus(): Promise<ApiResponse<{ connected: boolean }>> {
    try {
      const setting = await this.adapter.getSetting();
      if (!setting) {
        return { success: false, error: 'Fonnte API key belum diatur' };
      }

      const result = await this.adapter.checkDeviceStatus(setting.fonnteToken);
      if (!result.success) {
        return { success: false, error: result.error || 'Token Fonnte tidak valid' };
      }
      return { success: true, data: { connected: result.connected } };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memeriksa status Fonnte');
      return { success: false, error: errorMsg };
    }
  }

  async sendMessage(phone: string, message: string): Promise<ApiResponse<boolean>> {
    try {
      const setting = await this.adapter.getSetting();
      if (!setting) {
        return { success: false, error: 'Fonnte API key belum diatur' };
      }

      const result = await this.adapter.sendMessage(phone, message, setting.fonnteToken);
      if (!result.success) {
        return { success: false, error: result.error || 'Gagal mengirim pesan WA' };
      }
      return { success: true, data: true };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal mengirim pesan WA');
      return { success: false, error: errorMsg };
    }
  }
}

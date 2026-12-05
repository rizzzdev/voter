import type { FileStoragePort } from './port';
import type { StoredFile } from './types';
import type { ApiResponse } from '../common';
import { toSafeErrorMessage } from '../../errors';

export class FileStorageService {
  constructor(private readonly adapter: FileStoragePort) {}

  async upload(file: { name: string; type: string; buffer: ArrayBuffer | Buffer }): Promise<ApiResponse<StoredFile>> {
    try {
      const stored = await this.adapter.upload(file);
      return { success: true, data: stored };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal mengunggah file');
      return { success: false, error: errorMsg };
    }
  }

  async delete(fileId: string): Promise<ApiResponse<boolean>> {
    try {
      const ok = await this.adapter.delete(fileId);
      return { success: true, data: ok };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal menghapus file');
      return { success: false, error: errorMsg };
    }
  }

  getUrl(fileId: string): string {
    return this.adapter.getUrl(fileId);
  }
}

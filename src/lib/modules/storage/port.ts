import type { StoredFile } from './types';

export interface FileStoragePort {
  upload(file: { name: string; type: string; buffer: ArrayBuffer | Buffer }): Promise<StoredFile>;
  delete(fileId: string): Promise<boolean>;
  getUrl(fileId: string): string;
}

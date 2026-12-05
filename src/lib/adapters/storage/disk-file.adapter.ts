import type { FileStoragePort, StoredFile } from '$lib/modules';
import { existsSync, mkdirSync, writeFileSync, unlinkSync } from 'node:fs';
import { resolve, join } from 'node:path';

export class DiskFileStorageAdapter implements FileStoragePort {
  private uploadDir: string;

  constructor(customUploadDir?: string) {
    const rawDir = customUploadDir || process.env.UPLOAD_DIR || './uploads';
    // Fallback if running on Windows and /app/uploads is specified
    if (process.platform === 'win32' && rawDir.startsWith('/app/')) {
      this.uploadDir = resolve(process.cwd(), 'uploads');
    } else {
      this.uploadDir = resolve(process.cwd(), rawDir);
    }

    if (!existsSync(this.uploadDir)) {
      try {
        mkdirSync(this.uploadDir, { recursive: true });
      } catch (err) {
        console.warn(`[DiskFileStorageAdapter] Could not create directory: ${this.uploadDir}. Falling back to ./uploads`, err);
        this.uploadDir = resolve(process.cwd(), 'uploads');
        mkdirSync(this.uploadDir, { recursive: true });
      }
    }
  }

  async upload(file: { name: string; type: string; buffer: ArrayBuffer | Buffer }): Promise<StoredFile> {
    const id = crypto.randomUUID();
    const ext = file.name.split('.').pop() || 'bin';
    const fileName = `${id}.${ext}`;
    const filePath = join(this.uploadDir, fileName);

    const buffer = Buffer.isBuffer(file.buffer)
      ? file.buffer
      : Buffer.from(file.buffer);

    writeFileSync(filePath, buffer);

    const url = `/uploads/${fileName}`;

    return {
      id,
      originalName: file.name,
      mimeType: file.type,
      size: buffer.byteLength,
      url,
      createdAt: new Date()
    };
  }

  async delete(fileId: string): Promise<boolean> {
    try {
      const fileName = fileId.includes('.') ? fileId : `${fileId}.png`;
      const filePath = join(this.uploadDir, fileName);
      if (existsSync(filePath)) {
        unlinkSync(filePath);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  getUrl(fileId: string): string {
    if (fileId.startsWith('/') || fileId.startsWith('http')) {
      return fileId;
    }
    const fileName = fileId.includes('.') ? fileId : `${fileId}.png`;
    return `/uploads/${fileName}`;
  }
}

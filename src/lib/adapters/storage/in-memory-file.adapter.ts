import type { FileStoragePort, StoredFile } from '$lib/modules';

export class InMemoryFileStorageAdapter implements FileStoragePort {
  private files: Map<string, { meta: StoredFile; buffer: ArrayBuffer | Buffer }> = new Map();

  async upload(file: { name: string; type: string; buffer: ArrayBuffer | Buffer }): Promise<StoredFile> {
    const id = crypto.randomUUID();
    const ext = file.name.split('.').pop() || 'png';
    const size = file.buffer.byteLength;

    // In memory, we generate a mock URL or data URL
    const url = `/uploads/mock-${id}.${ext}`;

    const meta: StoredFile = {
      id,
      originalName: file.name,
      mimeType: file.type,
      size,
      url,
      createdAt: new Date()
    };

    this.files.set(id, { meta, buffer: file.buffer });
    return meta;
  }

  async delete(fileId: string): Promise<boolean> {
    return this.files.delete(fileId);
  }

  getUrl(fileId: string): string {
    const item = this.files.get(fileId);
    return item?.meta.url || `/uploads/mock-default.png`;
  }
}

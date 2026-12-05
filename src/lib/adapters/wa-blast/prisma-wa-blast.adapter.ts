import type {
  WaBlastPort,
  WaBlastSettingEntity,
  SaveWaBlastSettingData,
  SendWaBlastMessageResult,
  WaBlastDeviceStatusResult
} from '$lib/modules';
import { prisma } from '$lib/db';
import { encryptSecret, decryptSecret } from '$lib/server/secret-box';

const SETTING_ID = 'singleton';
const FONNTE_SEND_URL = 'https://api.fonnte.com/send';
const FONNTE_DEVICE_URL = 'https://api.fonnte.com/device';
const SEND_TIMEOUT_MS = 15000;
const STATUS_TIMEOUT_MS = 10000;

export class PrismaWaBlastAdapter implements WaBlastPort {
  async getSetting(): Promise<WaBlastSettingEntity | null> {
    const setting = await prisma.waBlastSetting.findUnique({ where: { id: SETTING_ID } });
    if (!setting) return null;
    // fonnteToken tersimpan terenkripsi di DB — didekripsi di sini supaya sisa aplikasi
    // (service/adapter caller) tetap memperlakukannya sebagai plaintext biasa.
    return { ...setting, fonnteToken: decryptSecret(setting.fonnteToken) };
  }

  async saveSetting(data: SaveWaBlastSettingData, updatedBy?: string): Promise<WaBlastSettingEntity> {
    const encryptedToken = encryptSecret(data.fonnteToken);

    const saved = await prisma.waBlastSetting.upsert({
      where: { id: SETTING_ID },
      create: {
        id: SETTING_ID,
        fonnteToken: encryptedToken,
        defaultTemplate: data.defaultTemplate || null,
        updatedBy: updatedBy || null
      },
      update: {
        fonnteToken: encryptedToken,
        defaultTemplate: data.defaultTemplate !== undefined ? data.defaultTemplate || null : undefined,
        updatedBy: updatedBy || null
      }
    });

    return { ...saved, fonnteToken: data.fonnteToken };
  }

  async sendMessage(phone: string, message: string, apiKey: string): Promise<SendWaBlastMessageResult> {
    try {
      const response = await fetch(FONNTE_SEND_URL, {
        method: 'POST',
        headers: {
          Authorization: apiKey,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({ target: phone, message }),
        signal: AbortSignal.timeout(SEND_TIMEOUT_MS)
      });

      const body = await response.json().catch(() => null);

      if (!response.ok || !body || body.status === false) {
        const reason = body?.reason || body?.detail || `Fonnte merespons dengan status ${response.status}`;
        return { success: false, error: String(reason) };
      }

      return { success: true };
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Gagal menghubungi Fonnte';
      return { success: false, error: errorMessage };
    }
  }

  async checkDeviceStatus(apiKey: string): Promise<WaBlastDeviceStatusResult> {
    try {
      const response = await fetch(FONNTE_DEVICE_URL, {
        method: 'POST',
        headers: { Authorization: apiKey },
        signal: AbortSignal.timeout(STATUS_TIMEOUT_MS)
      });

      const body = await response.json().catch(() => null);

      if (!response.ok || !body || body.status !== true) {
        const reason = body?.reason || `Fonnte merespons dengan status ${response.status}`;
        return { success: false, connected: false, error: String(reason) };
      }

      return { success: true, connected: body.device_status === 'connect' };
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Gagal menghubungi Fonnte';
      return { success: false, connected: false, error: errorMessage };
    }
  }
}

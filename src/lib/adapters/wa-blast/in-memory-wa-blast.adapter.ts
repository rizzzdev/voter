import type {
  WaBlastPort,
  WaBlastSettingEntity,
  SaveWaBlastSettingData,
  SendWaBlastMessageResult,
  WaBlastDeviceStatusResult
} from '$lib/modules';

const SETTING_ID = 'singleton';

export class InMemoryWaBlastAdapter implements WaBlastPort {
  private setting: WaBlastSettingEntity | null = null;

  async getSetting(): Promise<WaBlastSettingEntity | null> {
    return this.setting ? { ...this.setting } : null;
  }

  async saveSetting(data: SaveWaBlastSettingData, updatedBy?: string): Promise<WaBlastSettingEntity> {
    this.setting = {
      id: SETTING_ID,
      fonnteToken: data.fonnteToken,
      defaultTemplate: data.defaultTemplate || null,
      updatedAt: new Date(),
      updatedBy: updatedBy || null
    };
    return { ...this.setting };
  }

  async sendMessage(): Promise<SendWaBlastMessageResult> {
    // Prototype/dev mock — tidak benar-benar memanggil Fonnte, selalu sukses.
    return { success: true };
  }

  async checkDeviceStatus(): Promise<WaBlastDeviceStatusResult> {
    // Prototype/dev mock — selalu terhubung, tidak benar-benar memanggil Fonnte.
    return { success: true, connected: true };
  }
}

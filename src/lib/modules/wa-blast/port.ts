import type { WaBlastSettingEntity, SendWaBlastMessageResult, WaBlastDeviceStatusResult } from './types';

export interface SaveWaBlastSettingData {
  fonnteToken: string;
  defaultTemplate?: string | null;
}

export interface WaBlastPort {
  getSetting(): Promise<WaBlastSettingEntity | null>;
  saveSetting(data: SaveWaBlastSettingData, updatedBy?: string): Promise<WaBlastSettingEntity>;
  sendMessage(phone: string, message: string, apiKey: string): Promise<SendWaBlastMessageResult>;
  checkDeviceStatus(apiKey: string): Promise<WaBlastDeviceStatusResult>;
}

import type { WaBlastSetting } from '$lib/db';

export type WaBlastSettingEntity = WaBlastSetting;

export interface SendWaBlastMessageResult {
  success: boolean;
  error?: string;
}

export interface WaBlastDeviceStatusResult {
  success: boolean;
  connected: boolean;
  error?: string;
}

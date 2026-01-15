
export enum DeviceType {
  LIGHT = 'LIGHT',
  FAN = 'FAN',
  AC = 'AC',
  LOCK = 'LOCK',
  ALARM = 'ALARM'
}

export enum Modality {
  AUDIO = 'AUDIO',
  TEXT = 'TEXT',
  IMAGE = 'IMAGE'
}

export interface SensorData {
  temperature: number;
  humidity: number;
  motionDetected: boolean;
  gasLevel: number; // in ppm
  lightLevel: number; // in lux
}

export interface DeviceStatus {
  id: string;
  name: string;
  type: DeviceType;
  isOn: boolean;
  value?: number; // For AC temp or dimmers
}

export interface AutomationRule {
  id: string;
  name: string;
  trigger: string;
  condition: string;
  action: string;
  isActive: boolean;
}

export interface EnergyLog {
  time: string;
  consumption: number;
}

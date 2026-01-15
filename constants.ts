
import { DeviceType, DeviceStatus } from './types';

export const INITIAL_SENSORS = {
  temperature: 24.5,
  humidity: 48,
  motionDetected: false,
  gasLevel: 120,
  lightLevel: 350
};

// Explicitly typed as DeviceStatus[] and using DeviceType enum values to ensure compatibility
export const INITIAL_DEVICES: DeviceStatus[] = [
  { id: '1', name: 'Living Room Light', type: DeviceType.LIGHT, isOn: false },
  { id: '2', name: 'Master Bedroom Fan', type: DeviceType.FAN, isOn: true },
  { id: '3', name: 'Main AC Unit', type: DeviceType.AC, isOn: false, value: 22 },
  { id: '4', name: 'Front Door', type: DeviceType.LOCK, isOn: true }, // Locked
  { id: '5', name: 'Security Alarm', type: DeviceType.ALARM, isOn: false }
];

export const ENERGY_HISTORY = [
  { time: '08:00', consumption: 1.2 },
  { time: '10:00', consumption: 2.1 },
  { time: '12:00', consumption: 3.5 },
  { time: '14:00', consumption: 2.8 },
  { time: '16:00', consumption: 1.9 },
  { time: '18:00', consumption: 4.2 },
  { time: '20:00', consumption: 5.1 },
  { time: '22:00', consumption: 3.2 }
];

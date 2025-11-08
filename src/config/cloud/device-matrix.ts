import { Capabilities } from '@wdio/types';

export interface DeviceCapability {
  platformName: string;
  platformVersion: string;
  deviceName?: string; // Optional - Sauce Labs can auto-select
  deviceId?: string; // Device ID for real devices
  app?: string;
  build?: string;
  name?: string;
  project?: string;
  [key: string]: any;
}

export const browserstackDevices: DeviceCapability[] = [
  {
    platformName: 'iOS',
    platformVersion: '17',
    deviceName: 'iPhone 15 Pro',
    build: 'Keet iOS Build',
    name: 'iOS Test Suite',
    project: 'Keet Mobile App',
  },
  {
    platformName: 'iOS',
    platformVersion: '16',
    deviceName: 'iPhone 14',
    build: 'Keet iOS Build',
    name: 'iOS Test Suite',
    project: 'Keet Mobile App',
  },
  {
    platformName: 'Android',
    platformVersion: '13.0',
    deviceName: 'Samsung Galaxy S23',
    build: 'Keet Android Build',
    name: 'Android Test Suite',
    project: 'Keet Mobile App',
  },
  {
    platformName: 'Android',
    platformVersion: '12.0',
    deviceName: 'Google Pixel 7',
    build: 'Keet Android Build',
    name: 'Android Test Suite',
    project: 'Keet Mobile App',
  },
];

export const saucelabsDevices: DeviceCapability[] = [
  // Only Android devices since we uploaded an APK (Android app)
  // Using Samsung Galaxy S23 FE - real device from user's account
  // Note: For real devices, we might need to use deviceId instead of deviceName
  {
    platformName: 'Android',
    platformVersion: '15.0',
    // Don't specify deviceName for real devices - use deviceId in sauce:options only
    deviceId: 'Samsung_Galaxy_S23_FE_free', // Device ID from Sauce Labs dashboard
    build: 'Keet Android Build',
    name: 'Android Test Suite',
    project: 'Keet Mobile App',
  },
];


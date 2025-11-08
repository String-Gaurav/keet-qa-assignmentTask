import { execSync } from 'child_process';
import * as path from 'path';

const truthyValues = new Set(['1', 'true', 'yes', 'y', 'on']);

const trimValue = (value?: string | null): string | undefined => {
  if (!value) {
    return undefined;
  }
  const trimmed = value.trim();
  return trimmed.length ? trimmed : undefined;
};

const memoizedAndroidVersion = new Map<string, string>();
let cachedAndroidDeviceId: string | undefined;

const safeExec = (command: string): string | undefined => {
  try {
    return execSync(command, { encoding: 'utf-8' }).trim();
  } catch {
    return undefined;
  }
};

export const envBoolean = (key: string, fallback: boolean): boolean => {
  const value = trimValue(process.env[key]);
  if (!value) {
    return fallback;
  }
  return truthyValues.has(value.toLowerCase());
};

export const resolveAppPath = (defaultRelativePath: string, envVar: string): string => {
  const override = trimValue(process.env[envVar]);
  const candidate = override || defaultRelativePath;
  return path.isAbsolute(candidate) ? candidate : path.resolve(process.cwd(), candidate);
};

export const detectAndroidDeviceId = (): string | undefined => {
  if (cachedAndroidDeviceId) {
    return cachedAndroidDeviceId;
  }
  const envUdid =
    trimValue(process.env.DEVICE_UDID) ||
    trimValue(process.env.ANDROID_DEVICE_UDID) ||
    trimValue(process.env.ANDROID_UDID);

  if (envUdid) {
    cachedAndroidDeviceId = envUdid;
    return envUdid;
  }

  const devicesOutput = safeExec('adb devices');
  if (!devicesOutput) {
    return undefined;
  }

  const deviceLine = devicesOutput
    .split('\n')
    .map(line => line.trim())
    .find(line => line && !line.includes('List') && line.includes('device'));

  if (!deviceLine) {
    return undefined;
  }

  cachedAndroidDeviceId = deviceLine.split('\t')[0]?.trim();
  return cachedAndroidDeviceId;
};

export const detectAndroidVersion = (deviceId?: string): string => {
  const cacheKey = deviceId || '__default__';
  const envVersion = trimValue(process.env.ANDROID_PLATFORM_VERSION);
  if (envVersion) {
    memoizedAndroidVersion.set(cacheKey, envVersion);
    return envVersion;
  }

  if (memoizedAndroidVersion.has(cacheKey)) {
    return memoizedAndroidVersion.get(cacheKey)!;
  }

  const deviceFlag = deviceId ? `-s ${deviceId}` : '';
  const version = safeExec(`adb ${deviceFlag} shell getprop ro.build.version.release`);
  const resolvedVersion = version && version.length ? version : '13';
  memoizedAndroidVersion.set(cacheKey, resolvedVersion);
  return resolvedVersion;
};

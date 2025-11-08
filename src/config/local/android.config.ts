import { RemoteOptions } from 'webdriverio';
import {
  detectAndroidDeviceId,
  detectAndroidVersion,
  envBoolean,
  resolveAppPath,
} from '../helpers/deviceInfo';

const deviceUdId = detectAndroidDeviceId();
const androidVersion = detectAndroidVersion(deviceUdId);
const appPath = resolveAppPath('apps/Keet.apk', 'ANDROID_APP_PATH');
const deviceName = process.env.ANDROID_DEVICE_NAME?.trim() || 'Android Device';
const automationName = process.env.ANDROID_AUTOMATION_NAME?.trim() || 'UiAutomator2';
const noReset = envBoolean('ANDROID_NO_RESET', true);
const fullReset = envBoolean('ANDROID_FULL_RESET', false);
const commandTimeout = Number(process.env.ANDROID_NEW_COMMAND_TIMEOUT) || 300;
const androidPort = Number(process.env.APPIUM_SERVER_PORT) || 4723;
const appiumPath = process.env.APPIUM_SERVER_PATH || '/wd/hub';

export const androidLocalConfig: RemoteOptions = {
  capabilities: {
    platformName: 'Android',
    'appium:platformVersion': androidVersion, // Get from connected device
    'appium:deviceName': deviceName, // Physical device
    'appium:automationName': automationName,
    'appium:app': appPath, // Path to Android app
    'appium:noReset': noReset,
    'appium:fullReset': fullReset,
    'appium:newCommandTimeout': commandTimeout,
    'appium:autoGrantPermissions': true,
    // Avoid failing on hidden API policy changes on Android 9+
    'appium:ignoreHiddenApiPolicyError': true,
    ...(deviceUdId ? { 'appium:udid': deviceUdId } : {}), // Use physical device UDID if available
  },
  port: androidPort,
  path: appiumPath,
  logLevel: 'info',
};

import { RemoteOptions } from 'webdriverio';
import { envBoolean, resolveAppPath } from '../helpers/deviceInfo';

const iosAppPath = resolveAppPath('apps/Keet.app', 'IOS_APP_PATH');
const platformVersion = process.env.IOS_PLATFORM_VERSION?.trim() || '17.0';
const deviceName = process.env.IOS_DEVICE_NAME?.trim() || 'iPhone 15 Pro';
const automationName = process.env.IOS_AUTOMATION_NAME?.trim() || 'XCUITest';
const noReset = envBoolean('IOS_NO_RESET', false);
const fullReset = envBoolean('IOS_FULL_RESET', false);
const commandTimeout = Number(process.env.IOS_NEW_COMMAND_TIMEOUT) || 300;
const iosPort = Number(process.env.APPIUM_SERVER_PORT) || 4723;
const appiumPath = process.env.APPIUM_SERVER_PATH || '/wd/hub';

export const iosLocalConfig: RemoteOptions = {
  capabilities: {
    platformName: 'iOS',
    'appium:platformVersion': platformVersion,
    'appium:deviceName': deviceName,
    'appium:automationName': automationName,
    'appium:app': iosAppPath, // Path to iOS app
    'appium:noReset': noReset,
    'appium:fullReset': fullReset,
    'appium:newCommandTimeout': commandTimeout,
  },
  port: iosPort,
  path: appiumPath,
  logLevel: 'info',
};

import { RemoteOptions } from 'webdriverio';
import { saucelabsDevices } from './device-matrix';

export function getSauceLabsConfig(): any {
  const username = process.env.SAUCE_USERNAME || '';
  const accessKey = process.env.SAUCE_ACCESS_KEY || '';
  const appId = process.env.SAUCE_APP_ID || '';

  if (!username || !accessKey) {
    throw new Error('SAUCE_USERNAME and SAUCE_ACCESS_KEY must be set');
  }

  return {
    user: username,
    key: accessKey,
    hostname: 'ondemand.eu-central-1.saucelabs.com',
    port: 443,
    path: '/wd/hub',
    logLevel: 'info',
    capabilities: saucelabsDevices.map((device) => {
      const baseCapabilities: any = {
        platformName: device.platformName,
        'appium:automationName': device.platformName === 'iOS' ? 'XCUITest' : 'UiAutomator2',
        'appium:app': appId ? `storage:${appId}` : device.app,
        'sauce:options': {
          username: username,
          accessKey: accessKey,
          build: device.build || 'Keet Build',
          name: device.name || 'Test Session',
          appiumVersion: 'latest',
          videoUploadOnPass: true,
          recordVideo: true,
          recordScreenshots: true,
        },
      };

      // For Real Device Cloud, use deviceId in sauce:options
      if (device.deviceId) {
        baseCapabilities['sauce:options'].deviceId = device.deviceId;
      } else {
        // For emulators, use platformVersion and deviceName
        if (device.platformVersion) {
          baseCapabilities['appium:platformVersion'] = device.platformVersion;
        }
        if (device.deviceName) {
          baseCapabilities['appium:deviceName'] = device.deviceName;
        }
      }

      return baseCapabilities;
    }),
  };
}


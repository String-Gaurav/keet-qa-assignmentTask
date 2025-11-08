import { RemoteOptions } from 'webdriverio';
import { browserstackDevices } from './device-matrix';

export function getBrowserStackConfig(): any {
  const username = process.env.BROWSERSTACK_USERNAME || '';
  const accessKey = process.env.BROWSERSTACK_ACCESS_KEY || '';
  const appId = process.env.BROWSERSTACK_APP_ID || '';

  if (!username || !accessKey) {
    throw new Error('BROWSERSTACK_USERNAME and BROWSERSTACK_ACCESS_KEY must be set');
  }

  return {
    user: username,
    key: accessKey,
    hostname: 'hub.browserstack.com',
    port: 443,
    path: '/wd/hub',
    logLevel: 'info',
    capabilities: browserstackDevices.map((device) => ({
      ...device,
      'bstack:options': {
        userName: username,
        accessKey: accessKey,
        appiumVersion: '2.0.0',
        buildName: device.build || 'Keet Build',
        projectName: device.project || 'Keet Mobile App',
        sessionName: device.name || 'Test Session',
        video: true,
        networkLogs: true,
        consoleLogs: 'info',
      },
      ...(appId && { app: appId }),
    })),
  };
}


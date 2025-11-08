import type { Options } from '@wdio/types';
import { getEnvironment, isCloudEnvironment } from './src/config/environment';
import { iosLocalConfig } from './src/config/local/ios.config';
import { androidLocalConfig } from './src/config/local/android.config';
import { getBrowserStackConfig } from './src/config/cloud/browserstack.config';
import { getSauceLabsConfig } from './src/config/cloud/saucelabs.config';

const environment = getEnvironment();

let baseConfig: any;

if (isCloudEnvironment()) {
  if (environment.testEnv === 'browserstack') {
    baseConfig = getBrowserStackConfig();
  } else {
    baseConfig = getSauceLabsConfig();
  }
} else {
  // Local environment
  baseConfig = environment.platform === 'ios' ? iosLocalConfig : androidLocalConfig;
}

export const config: any = {
  ...baseConfig,
  runner: 'local',
  specs: ['./src/tests/**/*.spec.ts'],
  exclude: [],
  maxInstances: environment.testEnv === 'local' ? 1 : 5,
  capabilities: Array.isArray(baseConfig.capabilities)
    ? baseConfig.capabilities
    : [baseConfig.capabilities as any],
  logLevel: 'info',
  bail: 0,
  baseUrl: '',
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,
  services: environment.testEnv === 'browserstack'
    ? ['@wdio/browserstack-service']
    : environment.testEnv === 'saucelabs'
    ? ['@wdio/sauce-service']
    : [],
  framework: 'mocha',
  reporters: [
    'spec',
    [
      'allure',
      {
        outputDir: 'reports/allure-results',
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: false,
      },
    ],
  ],
  mochaOpts: {
    ui: 'bdd',
    timeout: 300000,
  },
  before: function (capabilities: any, specs: string[]) {
    // Add any global setup here
  },
  after: function (result: any, capabilities: any, specs: string[]) {
    // Add any global teardown here
  },
  afterTest: async function (test: any, context: any, { error, result, duration, passed, retries }: any) {
    if (error) {
      // Take screenshot on failure
      const { browser } = await import('@wdio/globals');
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      await browser.saveScreenshot(`./reports/screenshots/failure-${timestamp}.png`);
    }
  },
  onComplete: function (exitCode: number, config: any, capabilities: any, results: any) {
    // Add any completion logic here
  },
};

export default config;


export type TestEnvironment = 'local' | 'browserstack' | 'saucelabs';
export type Platform = 'ios' | 'android';

export interface EnvironmentConfig {
  testEnv: TestEnvironment;
  platform: Platform;
}

export function getEnvironment(): EnvironmentConfig {
  const testEnv = (process.env.TEST_ENV as TestEnvironment) || 'local';
  const platform = (process.env.PLATFORM as Platform) || 'android';

  return {
    testEnv,
    platform,
  };
}

export function isCloudEnvironment(): boolean {
  const env = getEnvironment();
  return env.testEnv === 'browserstack' || env.testEnv === 'saucelabs';
}

export function isLocalEnvironment(): boolean {
  return getEnvironment().testEnv === 'local';
}
import { getEnvironment, isCloudEnvironment } from '../config/environment';

export class DeviceManager {
  /**
   * Get current platform
   */
  static getPlatform(): 'ios' | 'android' {
    return getEnvironment().platform;
  }

  /**
   * Check if running on iOS
   */
  static isIOS(): boolean {
    return this.getPlatform() === 'ios';
  }

  /**
   * Check if running on Android
   */
  static isAndroid(): boolean {
    return this.getPlatform() === 'android';
  }

  /**
   * Check if running on cloud
   */
  static isCloud(): boolean {
    return isCloudEnvironment();
  }

  /**
   * Get platform-specific locator
   * This allows using different locators for iOS and Android if needed
   */
  static getLocator(iosLocator: string, androidLocator: string): string {
    return this.isIOS() ? iosLocator : androidLocator;
  }

  /**
   * Wait for app to be ready
   */
  static async waitForAppReady(driver?: WebdriverIO.Browser): Promise<void> {
    // Platform-specific wait logic can be added here
    const browserInstance = driver || (await import('@wdio/globals')).browser;
    await browserInstance.pause(2000); // Generic wait
  }
}


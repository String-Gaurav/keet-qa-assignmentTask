import { browser } from '@wdio/globals';

export class BasePage {
  protected driver: WebdriverIO.Browser;
  protected platform: string;

  constructor(driver?: WebdriverIO.Browser) {
    this.driver = driver || browser;
    this.platform = process.env.PLATFORM?.toLowerCase() || 'android';
  }

  /**
   * Check if current platform is iOS
   */
  protected isIOS(): boolean {
    return this.platform === 'ios';
  }

  /**
   * Check if current platform is Android
   */
  protected isAndroid(): boolean {
    return this.platform === 'android';
  }

  /**
   * Filter locators based on platform
   * Removes platform-specific locators that don't match current platform
   */
  protected filterLocatorsByPlatform(locators: string[]): string[] {
    return locators.filter(locator => {
      // Android-specific locators (UiSelector, UiAutomator)
      if (locator.includes('android=') || locator.includes('UiSelector')) {
        return this.isAndroid();
      }
      // iOS-specific locators (predicateString, classChain)
      if (locator.includes('ios=') || locator.includes('-ios ')) {
        return this.isIOS();
      }
      // XPath with android.widget or android.view
      if (locator.includes('android.widget') || locator.includes('android.view')) {
        return this.isAndroid();
      }
      // XPath with XCUIElement
      if (locator.includes('XCUIElement')) {
        return this.isIOS();
      }
      // Universal locators (accessibility id, generic XPath)
      return true;
    });
  }

  /**
   * Find element using multiple locator strategies
   * Automatically filters locators based on current platform
   */
  async findElementByStrategies(
    locators: string[],
    timeout: number = 10000
  ): Promise<WebdriverIO.Element> {
    // Filter locators based on platform
    const platformLocators = this.filterLocatorsByPlatform(locators);
    
    const deadline = Date.now() + timeout;
    for (const locator of platformLocators) {
      const remaining = deadline - Date.now();
      if (remaining <= 0) {
        break;
      }
      try {
        const element = await this.driver.$(locator);
        const waitTimeout = Math.max(Math.min(remaining, timeout), 2000);
        await element.waitForDisplayed({ timeout: waitTimeout });
        return element;
      } catch {
        continue;
      }
    }
    throw new Error(`Element not found with any of the provided locators: ${platformLocators.join(', ')}`);
  }

  /**
   * Wait for element to be displayed
   */
  async waitForElement(locator: string, timeout: number = 10000): Promise<WebdriverIO.Element> {
    try {
      const element = await this.driver.$(locator);
      await element.waitForDisplayed({ timeout });
      return element;
    } catch (error) {
      // Try alternative locator strategies
      const altLocators = this.getAlternativeLocators(locator);
      if (altLocators.length > 0) {
        return await this.findElementByStrategies(altLocators, timeout);
      }
      throw error;
    }
  }

  /**
   * Generate alternative locator strategies
   */
  private getAlternativeLocators(locator: string): string[] {
    const alternatives: string[] = [];
    
    // If it's an accessibility ID, try XPath alternatives
    if (locator.startsWith('~')) {
      const id = locator.substring(1);
      alternatives.push(`//*[@content-desc="${id}"]`);
      alternatives.push(`//*[@name="${id}"]`);
      alternatives.push(`//*[@text="${id}"]`);
      alternatives.push(`//*[contains(@text, "${id}")]`);
      alternatives.push(`//*[contains(@content-desc, "${id}")]`);
      // Try class name variants
      alternatives.push(`//android.widget.*[contains(@resource-id, "${id}")]`);
    }
    
    // Try case-insensitive variations
    if (locator.includes('Sign') || locator.includes('sign')) {
      alternatives.push(`//*[contains(translate(@text, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), "sign")]`);
      alternatives.push(`//*[contains(translate(@content-desc, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), "sign")]`);
    }
    
    return alternatives;
  }

  /**
   * Click on element
   */
  async click(locator: string): Promise<void> {
    const element = await this.waitForElement(locator);
    await element.click();
  }

  /**
   * Type text into element
   */
  async type(locator: string, text: string): Promise<void> {
    const element = await this.waitForElement(locator);
    await element.clearValue();
    await element.setValue(text);
  }

  /**
   * Get text from element
   */
  async getText(locator: string): Promise<string> {
    const element = await this.waitForElement(locator);
    return await element.getText();
  }

  /**
   * Check if element is displayed
   */
  async isDisplayed(locator: string): Promise<boolean> {
    try {
      const element = await this.driver.$(locator);
      return await element.isDisplayed();
    } catch {
      return false;
    }
  }

  /**
   * Wait for element to be enabled
   */
  async waitForEnabled(locator: string, timeout: number = 10000): Promise<void> {
    const element = await this.waitForElement(locator);
    await element.waitForEnabled({ timeout });
  }

  /**
   * Scroll to element
   */
  async scrollToElement(locator: string): Promise<void> {
    const element = await this.driver.$(locator);
    await element.scrollIntoView();
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(fileName: string): Promise<void> {
    await this.driver.saveScreenshot(fileName);
  }
}


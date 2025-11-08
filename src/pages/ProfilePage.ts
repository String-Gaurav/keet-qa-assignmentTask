import { BasePage } from '../utils/BasePage';
import * as fs from 'fs';

export class ProfilePage extends BasePage {
  private readonly profileTabButton = [
    '~lobby_btn_profile',
    '//*[@resource-id="lobby_btn_profile"]',
    '//android.widget.TextView[@text="Profile"]',
    '//*[@content-desc="lobby_btn_profile"]',
  ];

  private readonly settingsButton = [
    '//*[@text="Settings"]',
    '//android.widget.TextView[@text="Settings"]',
    '//*[contains(@text, "Settings")]',
    '~profile_btn_settings',
    '//*[@resource-id="profile_btn_settings"]',
  ];

  private readonly privacyAndSecurityOption = [
    '//*[@text="Privacy & Security"]',
    '//*[@text="Privacy and Security"]',
    '//android.widget.TextView[contains(@text, "Privacy")]',
    '~settings_option_privacy',
    '//*[@resource-id="settings_option_privacy"]',
  ];

  private readonly deleteAccountButton = '//android.widget.TextView[@text="Delete account"]';

  private readonly deleteAccountConfirmCheckbox = '//android.view.ViewGroup[@resource-id="checkbox_checked"]';

  private readonly deleteAccountConfirmButton = '//android.widget.TextView[@text="Delete account"]';

  private readonly recoveryPhraseOption = [
    '~privacy_btn_recovery_phrase',
    '//*[@resource-id="privacy_btn_recovery_phrase"]',
    '//*[contains(@text, "Recovery Phrase")]',
    '//*[@content-desc[contains(., "recovery_phrase")]]',
  ];

  private readonly secureLocationCheckbox = [
    '~recovery_checkbox_secure_location',
    '//*[@resource-id="recovery_checkbox_secure_location"]',
    '//*[@class="android.widget.CheckBox" and (contains(@text, "secure location") or contains(@content-desc, "secure location"))]',
  ];

  private readonly viewPhraseButton = [
    '~recovery_btn_view_phrase',
    '//*[@resource-id="recovery_btn_view_phrase"]',
    '//*[@text="View phrase"]',
    '//*[@content-desc[contains(., "view_phrase")]]',
  ];

  private readonly recoveryPhraseText = [
    '~recovery_text_phrase',
    '//*[@resource-id="recovery_text_phrase"]',
    '//*[@resource-id[contains(., "recovery_phrase")]]',
    '//*[contains(@text, " ") and contains(@resource-id, "phrase")]', // fallback
  ];

  private readonly copyPhraseButton = [
    '~recovery_btn_copy_phrase',
    '//*[@resource-id="recovery_btn_copy_phrase"]',
    '//*[@text="Copy"]',
    '//*[@content-desc[contains(., "copy")]]',
  ];

  private readonly recoveryDoneButton = [
    '~recovery_btn_done',
    '//*[@resource-id="recovery_btn_done"]',
    '//*[@text="Done"]',
    '//*[@content-desc[contains(., "done")]]',
  ];

  private readonly shareTooltipNextButton = [
    '~tooltip_btn_profile',
    '//*[@resource-id="tooltip_btn_profile"]',
    "//*[@text='Next' and contains(@resource-id, 'tooltip')]",
    "//*[@content-desc='Next' and contains(@resource-id, 'tooltip')]",
    "//*[contains(@resource-id, 'next') and contains(@resource-id, 'tooltip')]",
    "//*[@text='Next']",
    "//android.view.ViewGroup[.//*[@text='Share contact']]//*[@text='Next']/parent::*",
    "//android.view.ViewGroup[.//*[@text='Share contact']]//*[@text='Next']",
  ];

  private readonly shareTooltipCloseButton = [
    '~tooltip_btn_close',
    '//*[@resource-id="tooltip_btn_close"]',
    "//*[@content-desc='tooltip_btn_close']",
    "//*[@text='×' or @text='X' or @text='✕']",
    "//android.view.ViewGroup[.//*[@text='Share contact']]//*[@text='×' or @text='X' or contains(@content-desc,'close')]",
  ];

  private readonly shareTooltipBackdrop = [
    '~tooltip_backdrop',
    '//*[@resource-id="tooltip_backdrop"]',
  ];

  private readonly shareContactCardHeading = [
    "//*[@text='Share contact']",
    "//*[contains(@text, 'Share contact')]",
    "//*[@content-desc='Share contact']",
    "//*[contains(@content-desc, 'Share contact')]",
  ];

  private readonly shareContactNextButtons = [
    "//android.view.ViewGroup[.//*[@text='Share contact']]//*[@text='Next']/parent::*",
    "//android.view.ViewGroup[.//*[@text='Share contact']]//*[@text='Next']",
    "//android.view.ViewGroup[.//*[@content-desc='Share contact' or contains(@content-desc,'Share contact')]]//*[@content-desc='Next']",
    "//*[@content-desc='Next']",
    "//*[contains(@content-desc, 'Next') and contains(@resource-id, 'tooltip')]",
    "//*[contains(@resource-id, 'next') and (contains(@resource-id, 'tooltip') or contains(@resource-id, 'share'))]",
    "//*[@text='Next']",
  ];

  private readonly shareContactDismissButtons = [
    "//android.view.ViewGroup[.//*[@text='Share contact']]//*[@text='×' or @text='X' or contains(@content-desc,'close')]",
    "//android.widget.TextView[@resource-id='icon-icomoon' and @text='']",
    "//android.widget.TextView[@resource-id='icon-icomoon' and @text='']/parent::*",
    "android=new UiSelector().text(\"\")",
    "//android.view.ViewGroup[.//*[@content-desc='Share contact' or contains(@content-desc,'Share contact')]]//*[@content-desc='Close']",
    "//*[@text='×' or @text='X' or @text='✕']",
    "//*[@content-desc='tooltip_btn_close']",
    "//*[contains(@resource-id,'close') and (contains(@resource-id,'tooltip') or contains(@resource-id,'share'))]",
  ];

  async openProfileTab(): Promise<void> {
    console.log('Opening Profile tab...');
    
    // First, try to dismiss any share contact dialogs that might be blocking
    await this.dismissAnyShareContactDialog();
    
    // Try to find and click Profile tab using multiple locators
    for (const locator of this.profileTabButton) {
      try {
        const profileTab = await this.driver.$(locator);
        await profileTab.waitForDisplayed({ timeout: 3000 });
        console.log(`Found Profile tab with locator: ${locator}`);
        
        // Try regular click first
        try {
          await profileTab.click();
          await this.driver.pause(1500);
          console.log('[SUCCESS] Profile tab clicked');
          
          // Verify we're on profile screen by checking for Settings
          const settingsCheck = await this.driver.$('//*[@text="Settings"]');
          const isOnProfile = await settingsCheck.isDisplayed().catch(() => false);
          
          if (isOnProfile) {
            console.log('[SUCCESS] Profile screen confirmed');
            return;
          } else {
            console.log('[WARNING]  Profile tab clicked but Settings not visible, trying parent element...');
            // Try clicking parent element
            const parent = await this.driver.$(`${locator}/parent::*`);
            await parent.click();
            await this.driver.pause(1500);
            return;
          }
        } catch (clickErr: any) {
          console.log(`Regular click failed: ${clickErr?.message || ''}, trying tap gesture...`);
          // Try tap gesture as fallback
          const location = await profileTab.getLocation();
          const size = await profileTab.getSize();
          await this.driver.execute('mobile: clickGesture', {
            x: location.x + size.width / 2,
            y: location.y + size.height / 2,
          });
          await this.driver.pause(1500);
          console.log('[SUCCESS] Profile tab tapped via gesture');
          return;
        }
      } catch (e: any) {
        console.log(`Locator ${locator} failed: ${e?.message || ''}`);
        continue;
      }
    }
    
    throw new Error('Profile tab not available with any locator');
  }

  async openSettings(): Promise<void> {
    console.log('Opening Settings...');
    
    for (const locator of this.settingsButton) {
      try {
        const settings = await this.driver.$(locator);
        await settings.waitForDisplayed({ timeout: 3000 });
        console.log(`Found Settings with locator: ${locator}`);
        await settings.click();
        await this.driver.pause(1000);
        console.log('[SUCCESS] Settings opened');
        return;
      } catch (e: any) {
        console.log(`Settings locator ${locator} failed: ${e?.message || ''}`);
        continue;
      }
    }
    
    throw new Error('Settings not available with any locator');
  }

  async openPrivacyAndSecurity(): Promise<void> {
    console.log('Opening Privacy & Security...');
    
    for (const locator of this.privacyAndSecurityOption) {
      try {
        const privacy = await this.driver.$(locator);
        await privacy.waitForDisplayed({ timeout: 3000 });
        console.log(`Found Privacy & Security with locator: ${locator}`);
        await privacy.click();
        await this.driver.pause(1000);
        console.log('[SUCCESS] Privacy & Security opened');
        return;
      } catch (e: any) {
        console.log(`Privacy & Security locator ${locator} failed: ${e?.message || ''}`);
        continue;
      }
    }
    
    throw new Error('Privacy & Security not available with any locator');
  }

  async deleteAccount(): Promise<void> {
    console.log('Deleting account...');
    
    // Step 1: Click first "Delete account" button (in Privacy & Security screen)
    try {
      const deleteBtn = await this.driver.$(this.deleteAccountButton);
      await deleteBtn.waitForDisplayed({ timeout: 5000 });
      await deleteBtn.click();
      await this.driver.pause(1500);
      console.log('[SUCCESS] Step 1: Clicked first Delete account button');
    } catch (e: any) {
      console.log(`First Delete account button not found: ${e?.message || ''}`);
      throw new Error('First Delete account button not available');
    }

    // Step 2: Click second "Delete account" button (confirmation popup header)
    try {
      await this.driver.pause(1500);
      const deleteBtn2 = await this.driver.$('//android.widget.TextView[@text="Delete account"]');
      await deleteBtn2.waitForDisplayed({ timeout: 5000 });
      await deleteBtn2.click();
      await this.driver.pause(2000);
      console.log('[SUCCESS] Step 2: Clicked second Delete account button (popup header)');
    } catch (e: any) {
      console.log(`Second Delete account button not found: ${e?.message || ''}`);
      throw new Error('Second Delete account button not available');
    }

    // Step 3: Click checkbox to confirm
    try {
      const checkboxLocators = [
        '//android.view.ViewGroup[@resource-id="checkbox_checked"]',
        '//*[@resource-id="checkbox_checked"]',
        '//android.view.ViewGroup[@resource-id="io.keet.app:id/checkbox_checked"]',
        '//*[@resource-id="io.keet.app:id/checkbox_checked"]',
        'android=new UiSelector().resourceId("checkbox_checked")',
        'android=new UiSelector().resourceId("io.keet.app:id/checkbox_checked")',
        '//android.view.ViewGroup[contains(@resource-id, "checkbox")]',
        '//*[contains(@resource-id, "checkbox")]',
        '//android.widget.CheckBox',
        '//*[@class="android.widget.CheckBox"]',
        'android=new UiSelector().className("android.widget.CheckBox")',
        'android=new UiSelector().checkable(true)',
      ];
      
      let clicked = false;
      for (const locator of checkboxLocators) {
        try {
          const checkbox = await this.driver.$(locator);
          await checkbox.waitForDisplayed({ timeout: 2000 });
          await checkbox.click();
          await this.driver.pause(1000);
          console.log(`[SUCCESS] Step 3: Checked confirmation checkbox with: ${locator}`);
          clicked = true;
          break;
        } catch (e: any) {
          console.log(`Checkbox locator ${locator} failed, trying next...`);
          continue;
        }
      }
      
      if (!clicked) {
        throw new Error('Checkbox not found with any locator');
      }
    } catch (e: any) {
      console.log(`Confirmation checkbox not found: ${e?.message || ''}`);
      throw new Error('Confirmation checkbox not available');
    }

    // Step 4: Click third (final) "Delete account" button at bottom of popup
    try {
      await this.driver.pause(1000);
      
      const finalDeleteLocators = [
        '//android.widget.TextView[@text="Delete account"]',
        '(//android.widget.TextView[@text="Delete account"])[2]',
        '(//android.widget.TextView[@text="Delete account"])[last()]',
        'android=new UiSelector().text("Delete account").instance(1)',
      ];
      
      let clicked = false;
      for (const locator of finalDeleteLocators) {
        try {
          const deleteBtn3 = await this.driver.$(locator);
          await deleteBtn3.waitForDisplayed({ timeout: 3000 });
          await deleteBtn3.click();
          await this.driver.pause(3000);
          console.log(`[SUCCESS] Step 4: Clicked final Delete account button with: ${locator}`);
          clicked = true;
          break;
        } catch (e: any) {
          console.log(`Final delete locator ${locator} failed, trying next...`);
          continue;
        }
      }
      
      if (!clicked) {
        throw new Error('Final delete button not found with any locator');
      }
      
      console.log('[SUCCESS] Account deleted successfully');
    } catch (e: any) {
      console.log(`Final Delete account button error: ${e?.message || ''}`);
      throw new Error('Final Delete account button not available');
    }
  }

  async openRecoveryPhrase(): Promise<void> {
    await this.clickWithFallback(this.recoveryPhraseOption);
    await this.driver.pause(1000);
  }

  async acknowledgeSecureLocation(): Promise<void> {
    try {
      const checkbox = await this.findElementByStrategies(this.secureLocationCheckbox, 2000);
      if (!(await checkbox.isSelected?.())) {
        await checkbox.click();
        await this.driver.pause(500);
      }
    } catch {
      // Checkbox not present, continue
    }
  }

  async viewRecoveryPhrase(): Promise<void> {
    await this.clickWithFallback(this.viewPhraseButton);
    await this.driver.pause(1500);
  }

  async copyRecoveryPhrase(): Promise<void> {
    try {
      await this.clickWithFallback(this.copyPhraseButton);
      await this.driver.pause(500);
    } catch {
      // Copy button might be absent; ignore
    }
  }

  async getRecoveryPhrase(): Promise<string> {
    const element = await this.findElementByStrategies(this.recoveryPhraseText, 3000);
    return (await element.getText()).trim();
  }

  async closeRecoveryPhrase(): Promise<void> {
    await this.clickWithFallback(this.recoveryDoneButton);
    await this.driver.pause(1000);
  }

  private async clickWithFallback(locators: string[]): Promise<void> {
    const element = await this.findElementByStrategies(locators);
    await element.click();
  }

  private async dismissShareTooltip(): Promise<boolean> {
    const deadline = Date.now() + 12000;
    let dismissed = false;
    let attempts = 0;

    while (Date.now() < deadline) {
      attempts += 1;
      let handled = false;

      if (await this.isShareContactCardVisible()) {
        handled = await this.tryDismissShareContactCard();
      } else {
        handled =
          (await this.clickIfDisplayed(this.shareTooltipCloseButton, 'tooltip close button')) ||
          (await this.clickIfDisplayed(this.shareTooltipNextButton, 'tooltip next button'));
      }

      if (!handled) {
        if (await this.clickIfDisplayed(this.shareTooltipBackdrop, 'tooltip backdrop')) {
          handled = true;
        } else if (await this.isTooltipBackdropVisible()) {
          try {
            await this.driver.execute('mobile: clickGesture', { x: 540, y: 1980 });
            await this.driver.pause(250);
            handled = true;
          } catch {}
        } else if (attempts % 2 === 0) {
          try {
            await this.driver.execute('mobile: clickGesture', { x: 960, y: 1860 });
            await this.driver.pause(250);
            handled = true;
          } catch {}
        }
      }

      if (handled) {
        dismissed = true;
        await this.driver.pause(300);
      }

      if (!(await this.isTooltipBackdropVisible()) && !(await this.isShareContactCardVisible())) {
        break;
      }
    }

    if (!(await this.isTooltipBackdropVisible()) && !(await this.isShareContactCardVisible())) {
      return true;
    }

    try {
      const profileTab = await this.findElementByStrategies(
        ['//*[@content-desc="lobby_btn_profile"]', '//*[@resource-id="lobby_btn_profile"]'],
        500
      );
      await profileTab.click();
      await this.driver.pause(300);
      return true;
    } catch {}

    return dismissed;
  }

  private async tryDismissShareContactCard(): Promise<boolean> {
    let heading: WebdriverIO.Element | null = null;
    try {
      heading = await this.waitForAnyDisplayed(this.shareContactCardHeading, 3000, 200);
    } catch {
      return false;
    }

    if (
      (await this.clickIfDisplayed(this.shareContactDismissButtons, 'share contact dismiss button')) ||
      (await this.clickIfDisplayed(this.shareTooltipCloseButton, 'tooltip close button')) ||
      (await this.clickIfDisplayed(this.shareTooltipNextButton, 'tooltip next button')) ||
      (await this.clickIfDisplayed(this.shareContactNextButtons, 'share contact next button'))
    ) {
      return true;
    }

    if (heading) {
      try {
        const location = await heading.getLocation();
        const size = await heading.getSize();
        await this.driver.execute('mobile: clickGesture', {
          x: location.x + size.width - 24,
          y: location.y + 24,
        });
        await this.driver.pause(300);
        return true;
      } catch {}
    }

    try {
      await this.driver.execute('mobile: clickGesture', { x: 960, y: 1860 });
      await this.driver.pause(300);
      if (!(await this.isShareContactCardVisible())) {
        return true;
      }
    } catch {}

    try {
      await this.driver.back();
      await this.driver.pause(300);
      if (!(await this.isShareContactCardVisible())) {
        return true;
      }
    } catch {}

    return false;
  }

  private async isShareContactCardVisible(): Promise<boolean> {
    try {
      const card = await this.waitForAnyDisplayed(this.shareContactCardHeading, 3000, 200);
      return await card.isDisplayed();
    } catch {
      return false;
    }
  }

  private async isTooltipBackdropVisible(): Promise<boolean> {
    try {
      const backdrop = await this.driver.$('//*[@resource-id="tooltip_backdrop"]');
      return await backdrop.isDisplayed();
    } catch {
      return false;
    }
  }

  private async clickIfDisplayed(locators: string[], label: string): Promise<boolean> {
    for (const locator of locators) {
      try {
        const element = await this.driver.$(locator);
        if (await element.isDisplayed()) {
          console.log(`ProfilePage: clicking ${label} via ${locator}`);
          try {
            await element.click();
          } catch {
            const location = await element.getLocation();
            const size = await element.getSize();
            await this.driver.execute('mobile: clickGesture', {
              x: location.x + size.width / 2,
              y: location.y + size.height / 2,
            });
          }
          await this.driver.pause(300);
          return true;
        }
      } catch {
        continue;
      }
    }
    return false;
  }

  private async dismissAnyShareContactDialog(): Promise<void> {
    console.log('Checking for share contact dialog...');
    
    const shareContactLocators = [
      '//android.widget.TextView[@resource-id="icon-icomoon" and @text=""]',
      '(//android.widget.TextView[@resource-id="icon-icomoon"])[last()]',
      '//*[@text="×"]',
      '//*[@text="✕"]',
      '//*[@content-desc="tooltip_btn_close"]',
    ];
    
    for (const locator of shareContactLocators) {
      try {
        const closeBtn = await this.driver.$(locator);
        const isDisplayed = await closeBtn.isDisplayed().catch(() => false);
        
        if (isDisplayed) {
          console.log(`Found share contact close button with: ${locator}`);
          await closeBtn.click();
          await this.driver.pause(1000);
          console.log('[SUCCESS] Dismissed share contact dialog');
          return;
        }
      } catch (e: any) {
        continue;
      }
    }
    
    // Try coordinate tap as last resort
    try {
      await this.driver.execute('mobile: clickGesture', { x: 939, y: 1496 });
      await this.driver.pause(500);
      console.log('[SUCCESS] Attempted coordinate tap for share dialog');
    } catch {}
    
    console.log('ℹ️  No share contact dialog found');
  }

  private async isOnProfileScreen(): Promise<boolean> {
    for (const locator of this.settingsButton) {
      try {
        const settings = await this.driver.$(locator);
        await settings.waitForDisplayed({ timeout: 800 });
        return await settings.isDisplayed();
      } catch {
        continue;
      }
    }
    return false;
  }

  private async tryTapGoToProfileCta(): Promise<boolean> {
    const locators = [
      "//*[@text='Go to Profile']",
      "//android.widget.TextView[contains(@text, 'Go to Profile')]",
    ];
    for (const locator of locators) {
      try {
        const element = await this.findElementByStrategies([locator], 800);
        if (await element.isDisplayed()) {
          await element.click();
          return true;
        }
      } catch {
        continue;
      }
    }
    return false;
  }

  private async logCurrentScreenState(label: string): Promise<void> {
    try {
      const source = await this.driver.getPageSource();
      const workspace = '/Users/saurabh/keet-automation-framework';
      const xmlPath = `${workspace}/tmp-${label}.xml`;
      const pngPath = `${workspace}/tmp-${label}.png`;
      await this.driver.saveScreenshot(pngPath).catch(() => {});
      fs.writeFileSync(xmlPath, source, { encoding: 'utf-8' });
      console.log(`[ProfilePage] Saved debugging context to ${xmlPath} and ${pngPath}`);
    } catch (error: any) {
      console.log(`[ProfilePage] Unable to capture screen state: ${error?.message || error}`);
    }
  }

  private async waitForAnyDisplayed(
    locators: string[],
    timeout: number = 5000,
    interval: number = 250
  ): Promise<WebdriverIO.Element> {
    const deadline = Date.now() + timeout;
    let lastError: any;
    while (Date.now() < deadline) {
      for (const locator of locators) {
        try {
          const element = await this.driver.$(locator);
          await element.waitForDisplayed({ timeout: interval, interval });
          return element;
        } catch (error: any) {
          lastError = error;
        }
      }
      await this.driver.pause(interval);
    }
    throw new Error(
      `Element(s) not visible for locators: ${locators.join(', ')}${
        lastError?.message ? ` | last error: ${lastError.message}` : ''
      }`
    );
  }
}


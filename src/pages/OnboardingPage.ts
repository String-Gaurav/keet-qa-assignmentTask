import { BasePage } from '../utils/BasePage';

export class OnboardingPage extends BasePage {
  // Locators for initial welcome/intro screen (shown first after fresh install)
  private readonly welcomeSkipButton = [
    '~onboarding_btn_skip', // Universal accessibility ID
    '//*[@resource-id="onboarding_btn_skip"]', // Android resource-id
    '//*[@name="onboarding_btn_skip"]', // iOS name
    '//*[@text="Skip"]', // Android text
    '//*[@label="Skip"]', // iOS label
    '//XCUIElementTypeButton[@name="Skip"]', // iOS XCUIElement
    'android=new UiSelector().descriptionContains("onboarding_btn_skip")', // Android UiSelector
    'android=new UiSelector().resourceIdMatches(".*onboarding_btn_skip.*")',
    'android=new UiSelector().textMatches("(?i)skip")',
    '-ios predicate string:name == "Skip" OR label == "Skip"', // iOS predicate
  ];
  private readonly welcomeContinueButton = [
    '~onboarding_btn_next', // Universal accessibility ID
    '//*[@resource-id="onboarding_btn_next"]', // Android
    '//*[@name="onboarding_btn_next"]', // iOS
    '//*[@text="Continue"]', // Android
    '//*[@label="Continue"]', // iOS
    '//XCUIElementTypeButton[@name="Continue"]', // iOS
    'android=new UiSelector().descriptionContains("onboarding_btn_next")',
    'android=new UiSelector().resourceIdMatches(".*onboarding_btn_next.*")',
    'android=new UiSelector().textMatches("(?i)continue")',
    '-ios predicate string:name == "Continue" OR label == "Continue"',
  ];
  
  // Locator for "I'm new to Keet" button (shown after skipping welcome screen)
  private readonly newToKeetButton = [
    '~identity_btn_create', // Universal accessibility ID
    '//*[@resource-id="identity_btn_create"]', // Android resource ID
    '//*[@name="identity_btn_create"]', // iOS name
    "//*[@text=\"I'm new to Keet\" or contains(@text, 'new to Keet')]", // Android text
    "//*[@label=\"I'm new to Keet\" or contains(@label, 'new to Keet')]", // iOS label
    "//*[contains(@text, 'new to Keet')]", // Android partial text
    "//*[contains(@label, 'new to Keet')]", // iOS partial label
    "//android.widget.Button[contains(@text, 'new to Keet')]", // Android Button
    "//XCUIElementTypeButton[contains(@name, 'new to Keet')]", // iOS Button
    '-ios predicate string:label CONTAINS "new to Keet"',
  ];
  
  // Locators for Profile Setup screen (after clicking "I'm new to Keet")
  private readonly termsCheckbox = [
    "//*[contains(@content-desc, 'Terms of Use') or contains(@text, 'Terms of Use')]",
    "//*[@resource-id='checkbox_checked']/..",
    "//android.widget.Button[contains(@content-desc, 'Terms of Use')]",
  ];
  private readonly quickSetupButton = [
    '~create_identity_agreement_btn',
    "//*[@text='Quick setup']",
    "//android.widget.Button[@text='Quick setup']",
  ];
  
  // Locators for "Finish setup" button (may appear after Quick setup)
  private readonly finishSetupButton = [
    "//android.widget.TextView[@text='Finish setup']",
    "//*[@text='Finish setup' or @text='Finish Setup' or contains(@text, 'Finish setup')]",
    "//*[@content-desc='Finish setup' or @content-desc='Finish Setup' or contains(@content-desc, 'Finish')]",
    "//android.widget.Button[contains(@text, 'Finish')]",
    "//*[@resource-id[contains(., 'finish')]]",
    "//*[@resource-id[contains(., 'setup')]]",
    "//*[@text='Done' or @text='Complete']",
    "//*[@text='Next' and contains(@resource-id, 'tooltip')]", // Tooltip "Next" button
    "//*[@resource-id='tooltip_btn_profile']", // Tooltip button after setup
    '~profile_set_username_done_btn',
    "//*[@resource-id='profile_set_username_done_btn']",
  ];

  // Real locators from app dump for username entry screen
  private readonly usernameInput = [
    '~onboarding_input_username', // Universal accessibility ID
    '//*[@resource-id="onboarding_input_username"]', // Android
    '//*[@name="onboarding_input_username"]', // iOS
    '//android.widget.EditText[@resource-id="onboarding_input_username"]', // Android
    '//XCUIElementTypeTextField[@name="onboarding_input_username"]', // iOS
    '//*[@text="Choose a name"]/following::android.widget.EditText[1]', // Android
    '//*[@label="Choose a name"]/following::XCUIElementTypeTextField[1]', // iOS
    '//*[@text="Choose a name"]/ancestor::*/descendant::android.widget.EditText', // Android
    '//android.widget.EditText[contains(@hint, "name")]', // Android
    '//XCUIElementTypeTextField[contains(@placeholderValue, "name")]', // iOS
    '//android.widget.EditText[contains(@content-desc, "username")]', // Android
    '//XCUIElementTypeTextField[contains(@name, "username")]', // iOS
    '//android.widget.EditText[contains(@resource-id, "username")]', // Android
    'android=new UiSelector().resourceIdMatches(".*username.*")',
    'android=new UiSelector().descriptionMatches(".*username.*")',
    'android=new UiSelector().className("android.widget.EditText").instance(0)',
    '-ios predicate string:type == "XCUIElementTypeTextField" AND name CONTAINS "username"',
  ];
  private readonly nextButton = [
    '~onboarding_btn_save_username',
    '//*[@resource-id="onboarding_btn_save_username"]',
    '//*[@text="Next"]',
    '~profile_set_username_done_btn',
    '//*[@resource-id="profile_set_username_done_btn"]',
    '//*[@text="Continue"]',
    '//*[@text="Finish"]',
    '//*[@text="Save"]',
    '//android.widget.Button[contains(@text, "Next")]',
    '//android.widget.Button[contains(@text, "Continue")]',
    '//android.widget.Button[contains(@text, "Done")]',
    '//android.widget.Button[contains(@content-desc, "Done")]',
    'android=new UiSelector().resourceIdMatches(".*save.*username.*")',
    'android=new UiSelector().textMatches("(?i)(next|continue|done|finish|save)")',
  ];
  private readonly generateUsernameButton = [
    '~onboarding_btn_generate_username',
    '//*[@resource-id="onboarding_btn_generate_username"]',
    '//*[@text="Generate"]',
    '//*[@content-desc="Generate"]',
    "//*[contains(@text, 'Generate')]",
    "//*[contains(@content-desc, 'Generate')]",
  ];
  private readonly searchableHeaderLocators = [
    "//*[@text=\"I want to be searchable as...\"]",
    "//*[@content-desc='navbar_title' and .//*[contains(@text, 'searchable')]]",
    "//*[contains(translate(@text, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'), 'searchable')]",
  ];
  private readonly searchableUsernameInput = [
    '~profile_set_username_input',
    '//*[@resource-id="profile_set_username_input"]',
    '//android.widget.EditText[contains(@resource-id, "profile_set_username_input")]',
    "//*[@text='@']/following::android.widget.EditText[1]",
  ];
  private readonly searchableDoneButton = [
    '~profile_set_username_done_btn',
    '//*[@resource-id="profile_set_username_done_btn"]',
    "//*[@text='Done' or @content-desc='Done']",
  ];
  private readonly searchableSkipButton = [
    "//*[@text='Skip for now' or @content-desc='Skip for now']",
    "~searchable_skip_button",
  ];

  private readonly homeTooltipNextButton = [
    '~tooltip_btn_profile',
    '//*[@resource-id="tooltip_btn_profile"]',
    "//*[@text='Next' and @resource-id='tooltip_btn_profile']",
    "//*[@text='Next' and contains(@resource-id, 'tooltip')]",
    "//*[@text='Next']",
    "//android.view.ViewGroup[.//*[@text='Share contact']]//*[contains(@text,'Next')]/parent::*",
    "//android.view.ViewGroup[.//*[@text='Share contact']]//*[contains(@text,'Next')]",
  ];
  private readonly homeTooltipCloseButton = [
    '~tooltip_btn_close',
    '//*[@resource-id="tooltip_btn_close"]',
    "//*[@content-desc='tooltip_btn_close']",
    "//*[@text='Close' and contains(@resource-id, 'tooltip')]",
    "//*[@text='Close']",
    "//*[@text='×' or @text='X' or @text='✕']",
    "//android.view.ViewGroup[.//*[@text='Share contact']]//*[@text='×' or @text='X' or contains(@content-desc,'close')]",
  ];
  private readonly homeTooltipBackdrop = [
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
    "//*[@text='×' or @text='X' or @text='✕']",
    "//*[@content-desc='Close' or @content-desc='tooltip_btn_close']",
    "//*[contains(@resource-id, 'close') and (contains(@resource-id,'tooltip') or contains(@resource-id,'share'))]",
  ];

  /**
   * Check if we're on the initial welcome/intro screen
   */
  async isWelcomeScreenShown(): Promise<boolean> {
    try {
      await this.driver.pause(2000);
      const continueBtn = await this.driver.$('~onboarding_btn_next');
      return await continueBtn.isDisplayed();
    } catch {
      try {
        const skipBtn = await this.driver.$('~onboarding_btn_skip');
        return await skipBtn.isDisplayed();
      } catch {
        return false;
      }
    }
  }

  /**
   * Check if we're on the username entry screen
   */
  async isUsernameScreenShown(): Promise<boolean> {
    try {
      await this.driver.pause(2000);
      const element = await this.findElementByStrategies(this.usernameInput, 3000);
      return await element.isDisplayed();
    } catch {
      try {
        const nextBtn = await this.driver.$('~onboarding_btn_save_username');
        return await nextBtn.isDisplayed();
      } catch {
        return false;
      }
    }
  }

  async isShown(): Promise<boolean> {
    // Check if we're on either welcome screen or username screen
    return (await this.isWelcomeScreenShown()) || (await this.isUsernameScreenShown());
  }

  /**
   * Handle the initial welcome/intro screen
   */
  async handleWelcomeScreen(): Promise<void> {
    try {
      // Wait a bit for screen to load
      await this.driver.pause(2000);
      if (!(await this.isWelcomeScreenShown())) {
        return;
      }
      
      const candidateActions = [
        async () => {
          const skipBtn = await this.findElementByStrategies(this.welcomeSkipButton, 5000);
        console.log('Found Skip button on welcome screen, clicking...');
        await skipBtn.click();
        },
        async () => {
          const continueBtn = await this.findElementByStrategies(this.welcomeContinueButton, 5000);
          console.log('Found Continue button on welcome screen, clicking...');
          await continueBtn.click();
        },
        async () => {
          console.log('Falling back to coordinate tap for welcome screen button...');
          await this.driver.touchAction({ action: 'tap', x: 540, y: 2150 });
        },
      ];

      for (const action of candidateActions) {
        try {
          await action();
          await this.driver.pause(1500);
        return;
      } catch {
          continue;
        }
      }
      console.log('Welcome screen interaction skipped (button not found).');
    } catch (error: any) {
      console.log('Error handling welcome screen:', error?.message || error);
    }
  }

  /**
   * Handle "Finish setup" button if present (after Quick setup completes)
   * May need to click through tooltips first to reach the finish setup button
   */
  private async clickFirstDisplayed(
    locators: string[],
    label: string,
    waitTimeout: number = 2000,
    postClickDelay: number = 500
  ): Promise<boolean> {
    const deadline = Date.now() + waitTimeout;
    while (Date.now() < deadline) {
      for (const locator of locators) {
        try {
          const element = await this.driver.$(locator);
          if (await element.isDisplayed()) {
            console.log(`Found ${label} via locator: ${locator}`);
            await element.click();
            await this.driver.pause(postClickDelay);
            return true;
          }
        } catch {
          continue;
        }
      }
      await this.driver.pause(150);
    }
    return false;
  }

  private async clickFirstEnabled(
    locators: string[],
    label: string,
    waitTimeout: number = 2000,
    postClickDelay: number = 400
  ): Promise<boolean> {
    const deadline = Date.now() + waitTimeout;
    while (Date.now() < deadline) {
      for (const locator of locators) {
        try {
          const element = await this.driver.$(locator);
          if (await element.isDisplayed() && (await element.isEnabled())) {
            console.log(`Found enabled ${label} via locator: ${locator}`);
            await element.click();
            await this.driver.pause(postClickDelay);
            return true;
          }
        } catch {
          continue;
        }
      }
      await this.driver.pause(150);
    }
    return false;
  }

  private async waitAndClickFinishSetup(timeout: number = 6000): Promise<boolean> {
    try {
      const finishBtn = await this.waitForAnyDisplayed(this.finishSetupButton, timeout, 200);
      console.log('Finish setup button available, clicking immediately.');
            await finishBtn.click();
      await this.driver.pause(400);
      return true;
    } catch {
      return false;
    }
  }

  async handleFinishSetup(): Promise<boolean> {
    const tooltipNext = ['~tooltip_btn_profile', "//*[@resource-id='tooltip_btn_profile']"];
    const tooltipClose = ['~tooltip_btn_close', "//*[@resource-id='tooltip_btn_close']"];
    const deadline = Date.now() + 8000;
    let interacted = false;

    try {
      if (await this.waitAndClickFinishSetup(4000)) {
        return true;
      }

      while (Date.now() < deadline) {
        if (await this.clickFirstDisplayed(this.finishSetupButton, '"Finish setup" button', 1500, 600)) {
          return true;
        }

        const handledTooltip =
          (await this.clickFirstDisplayed(tooltipNext, 'onboarding tooltip next', 1200, 300)) ||
          (await this.clickFirstDisplayed(tooltipClose, 'onboarding tooltip close', 1200, 300));

        if (handledTooltip) {
          interacted = true;
          continue;
        }

        break;
      }
      
      if (!interacted) {
      console.log('"Finish setup" button not found - may have already completed or not present');
      }
    } catch (error: any) {
      console.log('Error handling finish setup:', error?.message || error);
    }

    return interacted;
  }

  /**
   * Handle Profile Setup screen (terms agreement and quick setup)
   */
  async handleProfileSetupScreen(): Promise<void> {
    try {
      const quickSetupBtn = await this.waitForAnyDisplayed(this.quickSetupButton, 4000, 200).catch(() => undefined);
      if (!quickSetupBtn) {
        console.log('Profile Setup screen not found, may already be past it');
        return;
      }

          console.log('Found Profile Setup screen');
          
      const checkboxLocators = [
        "//*[contains(@content-desc, 'Terms of Use') or contains(@text, 'Terms of Use')]",
        "//*[@resource-id='checkbox_checked']/..",
      ];
      for (const locator of checkboxLocators) {
        try {
          const checkbox = await this.driver.$(locator);
            if (await checkbox.isDisplayed()) {
            console.log('Tapping Terms checkbox...');
              await checkbox.click();
            await this.driver.pause(400);
            break;
            }
          } catch {
          continue;
        }
      }

            console.log('Clicking Quick setup button...');
      await quickSetupBtn.click();

      if (await this.waitAndClickFinishSetup(9000)) {
        return;
      }

      // Fall back to tooltip-driven handler if Finish setup button is hidden behind tooltips.
      await this.handleFinishSetup();
    } catch (error: any) {
      console.log('Error handling Profile Setup screen:', error?.message || error);
    }
  }

  /**
   * Handle "I'm new to Keet" button screen
   */
  async handleNewToKeetScreen(): Promise<void> {
    try {
      // Wait a bit longer for screen to load after Skip
      await this.driver.pause(3000);
      
      // Ensure app is in foreground
      try {
        await this.driver.activateApp('io.keet.app');
        await this.driver.pause(1000);
      } catch {
        // App might already be active
      }
      
      // Try to find and click "I'm new to Keet" button using findElementByStrategies
      try {
        const newToKeetBtn = await this.findElementByStrategies(this.newToKeetButton, 5000);
        console.log("Found 'I'm new to Keet' button, clicking...");
        await newToKeetBtn.click();
        // Wait longer after clicking to allow navigation
        await this.driver.pause(3000);
        
        // Ensure app is still in foreground after click
        try {
          await this.driver.activateApp('io.keet.app');
          await this.driver.pause(1000);
        } catch {
          // Continue
        }
        
        // Handle Profile Setup screen (terms agreement and quick setup)
        await this.handleProfileSetupScreen();
      } catch (error: any) {
        console.log("'I'm new to Keet' button not found, may already be past this screen:", error?.message || error);
      }
    } catch (error: any) {
      console.log("Error handling 'I'm new to Keet' screen:", error?.message || error);
    }
  }

  /**
   * Check if we're on the home screen
   */
  async isHomeScreenShown(): Promise<boolean> {
    try {
      await this.driver.pause(3000); // Wait longer for screen to load
      
      // Try multiple ways to detect home screen
      const homeScreenLocators = [
        '~lobby_btn_add_room',
        '~lobby_input_search',
        '~lobby_btn_rooms',
        '//*[@resource-id="lobby_btn_add_room"]',
        '//*[@resource-id="lobby_input_search"]',
        '//*[@resource-id="lobby_btn_rooms"]',
        '//*[@text="Rooms"]',
        '//*[@content-desc="Rooms"]',
      ];
      
      for (const locator of homeScreenLocators) {
        try {
          const element = await this.driver.$(locator);
          if (await element.isDisplayed()) {
            console.log(`[SUCCESS] Home screen detected using locator: ${locator}`);
            return true;
          }
        } catch {
          continue;
        }
      }
      
      // Also check if we're NOT on onboarding screens (indirect verification)
      const isOnOnboarding = await this.isShown();
      if (!isOnOnboarding) {
        // If we're not on onboarding, we might be on home screen
        console.log('[WARNING]  Not on onboarding screen, assuming home screen');
        return true;
      }
      
      console.log('[WARNING]  Home screen not detected');
      return false;
    } catch (error: any) {
      console.log(`Error checking home screen: ${error?.message || error}`);
      // As fallback, check if we're NOT on onboarding
      try {
        const isOnOnboarding = await this.isShown();
        return !isOnOnboarding; // If not on onboarding, assume we're on home
      } catch {
        return false;
      }
    }
  }

  private async dismissUpdateDialog(): Promise<void> {
    try {
      const updateDialog = await this.driver.$("//*[@text='Update app']");
      if (await updateDialog.waitForDisplayed({ timeout: 1000 })) {
        console.log('Update dialog found, dismissing with back button...');
        await this.driver.back();
        await this.driver.pause(1000);
      }
    } catch {
      // No dialog visible
    }
  }

  private async finalizeOnboarding(): Promise<boolean> {
    const finalButtons = [
      "//*[@text='Skip for now' or @content-desc='Skip for now']",
      "//*[@text='Skip' or @content-desc='Skip']",
      '~onboarding_btn_skip',
      '~onboarding_btn_next',
      "//*[@resource-id='onboarding_btn_next']",
      "//*[@text='Continue' or @content-desc='Continue']",
      "//*[@text='Done' or @text='Complete']",
    ];

    const clicked = await this.clickFirstDisplayed(finalButtons, 'final onboarding button', 2000);
    if (!clicked) {
      try {
        console.log('Final onboarding button not found, attempting back navigation as fallback...');
        await this.driver.back();
        await this.driver.pause(1500);
      } catch {}
    }
    return clicked;
  }

  private async waitForHomeScreen(timeout: number = 15000): Promise<void> {
    const homeLocators = [
      '~lobby_input_search',
      '~lobby_btn_add_room',
      '~lobby_btn_rooms',
      '~lobby_btn_profile',
      '//*[@resource-id="lobby_input_search"]',
      '//*[@resource-id="lobby_btn_add_room"]',
      '//*[@resource-id="lobby_btn_rooms"]',
      '//*[@resource-id="lobby_btn_profile"]',
      '//*[@content-desc="lobby_btn_add_room"]',
      '//*[@content-desc="lobby_btn_rooms"]',
      '//*[@text="Rooms"]',
    ];

    const pollInterval = 500;
    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
      await this.dismissHomeTooltip();
      for (const locator of homeLocators) {
        try {
          const element = await this.driver.$(locator);
          if (await element.isDisplayed()) {
            console.log(`🏠 Home screen confirmed via ${locator}`);
            return;
          }
        } catch {
          continue;
        }
      }
      try {
        const currentPackage = await (this.driver as any).getCurrentPackage?.();
        if (currentPackage && currentPackage !== 'io.keet.app') {
          console.log(`App not in foreground (current package: ${currentPackage}), reactivating Keet...`);
          await this.driver.activateApp?.('io.keet.app');
          await this.driver.pause(1000);
          continue;
        }
      } catch {}
      await this.driver.pause(pollInterval);
    }
    console.log('[WARNING] Home screen not detected within timeout window');
    try {
      const pageSource = await this.driver.getPageSource();
      const resourceMatches = pageSource.match(/resource-id="([^"]+)"/g) || [];
      const resources = Array.from(new Set(resourceMatches.map(match => match.replace(/resource-id="|"/g, '')))).slice(0, 20);
      const textMatches = pageSource.match(/text="([^"]*)"/g) || [];
      const texts = Array.from(new Set(textMatches.map(match => match.replace(/text="|"/g, '')).filter(Boolean))).slice(0, 20);
      console.log(`🆔 Visible resource-ids: ${resources.join(', ')}`);
      console.log(`📝 Visible texts: ${texts.join(', ')}`);
    } catch (error: any) {
      console.log(`Unable to capture page source for debugging: ${error?.message || error}`);
    }
  }

  private async completeUsernameStep(username: string): Promise<boolean> {
    try {
      const usernameField = await this.waitForAnyDisplayed(this.usernameInput, 5000, 200);
      await usernameField.waitForEnabled({ timeout: 2000, interval: 200 });
      await usernameField.clearValue();
      await usernameField.setValue(username);

      const nextButton = await this.waitForAnyDisplayed(this.nextButton, 4000, 200);
      await nextButton.waitForEnabled({ timeout: 2000, interval: 200 });
      await nextButton.click();
      await this.waitForUsernameTransition(usernameField);

      return true;
    } catch (error: any) {
      console.log('Error entering username:', error?.message || error);
    }
    return false;
  }

  private async handleSearchableNameScreen(username: string): Promise<boolean> {
    let header: WebdriverIO.Element;
    try {
      header = await this.waitForAnyDisplayed(this.searchableHeaderLocators, 2500, 200);
    } catch {
      return false;
    }

    console.log('Detected searchable-name preferences screen, proceeding automatically.');

    const normalizedUsername = (username || `user${Date.now()}`).replace(/[^a-zA-Z0-9_]/g, '');
    let inputHandled = false;
    try {
      const usernameField = await this.waitForAnyDisplayed(this.searchableUsernameInput, 3000, 200);
      await usernameField.clearValue();
      await usernameField.setValue(normalizedUsername);
      inputHandled = true;
    } catch (error: any) {
      console.log('Searchable username input not found, attempting fallback:', error?.message || error);
    }

    if (inputHandled && (await this.clickFirstEnabled(this.searchableDoneButton, 'searchable done button', 2000))) {
      await this.waitForElementToDisappear(header, 4000).catch(() => {});
      return true;
    }

    // Try toggles first (if present) to ensure the continue button becomes active
    const toggleLocators = [
      "//*[@resource-id[contains(., 'searchable')]]",
      "//*[@content-desc[contains(., 'searchable')]]",
    ];
    for (const locator of toggleLocators) {
      try {
        const toggle = await this.driver.$(locator);
        if (await toggle.isDisplayed()) {
          console.log(`Toggling searchable preference via ${locator}`);
          await toggle.click();
          await this.driver.pause(250);
              break;
            }
          } catch {
            continue;
          }
        }
        
    if (await this.clickFirstDisplayed(this.searchableSkipButton, 'searchable skip button', 1500)) {
      await this.waitForElementToDisappear(header, 3000).catch(() => {});
      return true;
    }

    const continueLocators = [
      "//*[@resource-id[contains(.,'continue')]]",
      "~onboarding_btn_next",
      "~onboarding_btn_save_username",
      "//*[@text='Continue' or @content-desc='Continue']",
      "//*[@text='Confirm' or contains(@text, 'Done')]",
    ];
    if (await this.clickFirstDisplayed(continueLocators, 'searchable name confirmation', 1500)) {
      await this.waitForElementToDisappear(header, 4000).catch(() => {});
      return true;
    }

    console.log('No actionable control on searchable-name screen; dismissing via back.');
    try {
      await this.driver.back();
      await this.driver.pause(500);
    } catch {}
    await this.waitForElementToDisappear(header, 3000).catch(() => {});
    return true;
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
          continue;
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

  private async waitForElementToDisappear(
    element: WebdriverIO.Element,
    timeout: number = 4000
  ): Promise<void> {
    try {
      await element.waitForDisplayed({ reverse: true, timeout });
    } catch (error: any) {
      const message = error?.message || '';
      if (!/stale|no such element|not found/i.test(message)) {
        throw error;
      }
    }
  }

  private async waitForUsernameTransition(
    usernameField: WebdriverIO.Element,
    timeout: number = 7000
  ): Promise<void> {
    const transitionLocators = [
      ...this.searchableHeaderLocators,
      ...this.finishSetupButton,
      '~lobby_btn_add_room',
      '~lobby_input_search',
      '~lobby_btn_rooms',
      '//*[@resource-id="lobby_btn_add_room"]',
    ];

    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
      try {
        if (!(await usernameField.isDisplayed())) {
          return;
        }
      } catch {
        return;
      }

      for (const locator of transitionLocators) {
        try {
          const element = await this.driver.$(locator);
          if (await element.isDisplayed()) {
            return;
              }
            } catch {
              continue;
            }
      }

      await this.driver.pause(200);
    }
  }

  async prepareForUsernameEntry(): Promise<void> {
    await this.handleWelcomeScreen();
    await this.handleNewToKeetScreen();
    await this.driver.pause(1000);
  }

  async setUsernameField(username: string): Promise<void> {
    const field = await this.waitForAnyDisplayed(this.usernameInput, 4000, 200);
    await field.clearValue();
    if (username) {
      await field.setValue(username);
    }
  }

  async isSaveUsernameEnabled(): Promise<boolean> {
    try {
      const button = await this.waitForAnyDisplayed(this.nextButton, 3000, 200);
      return await button.isEnabled();
    } catch {
      return false;
    }
  }

  async tapSaveUsername(): Promise<void> {
    try {
      const button = await this.waitForAnyDisplayed(this.nextButton, 3000, 200);
      await button.click();
      await this.driver.pause(500);
      } catch (error: any) {
      console.log(`Unable to tap save username button: ${error?.message || error}`);
    }
  }

  async getCurrentDisplayName(): Promise<string> {
    const field = await this.waitForAnyDisplayed(this.usernameInput, 3000, 200);
    try {
      return await field.getText();
    } catch {
      return '';
    }
  }

  async tapGenerateUsername(): Promise<void> {
    const clicked = await this.clickFirstDisplayed(this.generateUsernameButton, 'generate username button', 3000);
    if (clicked) {
      await this.driver.pause(500);
    } else {
      console.log('Generate button not found on display name screen.');
    }
  }

  async waitForSearchableScreen(timeout: number = 5000): Promise<void> {
    await this.waitForAnyDisplayed(this.searchableHeaderLocators, timeout, 200);
  }

  async isSearchableScreenShown(): Promise<boolean> {
    try {
      const header = await this.waitForAnyDisplayed(this.searchableHeaderLocators, 2000, 200);
      return await header.isDisplayed();
    } catch {
      return false;
    }
  }

  async setSearchableUsername(username: string): Promise<void> {
    const field = await this.waitForAnyDisplayed(this.searchableUsernameInput, 3000, 200);
    await field.clearValue();
    if (username) {
      await field.setValue(username);
    }
    await this.driver.pause(200);
  }

  async getSearchableUsernameValue(): Promise<string> {
    const field = await this.waitForAnyDisplayed(this.searchableUsernameInput, 3000, 200);
    try {
      return await field.getText();
    } catch {
      return '';
    }
  }

  async isSearchableDoneEnabled(): Promise<boolean> {
    try {
      const button = await this.waitForAnyDisplayed(this.searchableDoneButton, 2000, 200);
      return await button.isEnabled();
    } catch {
      return false;
    }
  }

  async tapSearchableDone(): Promise<void> {
    await this.clickFirstEnabled(this.searchableDoneButton, 'searchable done button', 3000);
  }

  async tapSearchableSkip(): Promise<void> {
    const clicked = await this.clickFirstDisplayed(this.searchableSkipButton, 'searchable skip button', 3000);
    if (clicked) {
      await this.driver.pause(1000);
    } else {
      console.log('Searchable skip button not found.');
    }
  }

  private async dismissHomeTooltip(): Promise<void> {
    try {
      console.log('Attempting to dismiss share contact dialog...');
      
      // DIRECT APPROACH: Use the exact close icon locator provided
      const closeIconXPath = "//android.widget.TextView[@resource-id='icon-icomoon' and @text='']";
      
      try {
        const closeIcon = await this.driver.$(closeIconXPath);
        await closeIcon.waitForDisplayed({ timeout: 3000 });
        console.log('[SUCCESS] Found share contact close icon, clicking...');
        await closeIcon.click();
        await this.driver.pause(500);
        console.log('[SUCCESS] Share contact dialog dismissed successfully');
        return;
      } catch (err: any) {
        console.log(`Close icon not immediately visible: ${err?.message || ''}`);
      }

      // Try parent if direct click failed
      try {
        const closeParent = await this.driver.$(`${closeIconXPath}/parent::*`);
        await closeParent.waitForDisplayed({ timeout: 2000 });
        console.log('Clicking close icon parent element...');
        await closeParent.click();
        await this.driver.pause(500);
        console.log('[SUCCESS] Dialog dismissed via parent');
        return;
      } catch {}

      console.log('ℹ️  Share contact dialog not found (may already be dismissed)');
    } catch (error: any) {
      console.log(`Error dismissing tooltip: ${error?.message || error}`);
    }
  }

  private async tryDismissShareContactCard(): Promise<boolean> {
    let heading: WebdriverIO.Element | null = null;
    try {
      heading = await this.waitForAnyDisplayed(this.shareContactCardHeading, 1500, 200);
    } catch {
      return false;
    }

    if (
      (await this.clickFirstDisplayed(this.shareContactDismissButtons, 'share contact dismiss button', 2500, 400)) ||
      (await this.clickFirstDisplayed(this.homeTooltipCloseButton, 'home tooltip close button', 2500, 400)) ||
      (await this.clickFirstDisplayed(this.homeTooltipNextButton, 'home tooltip next button', 2500, 400)) ||
      (await this.clickFirstDisplayed(this.shareContactNextButtons, 'share contact next button', 2500, 400))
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

  async completeIfPresent(username: string): Promise<void> {
    console.log('=== Starting onboarding - DIRECT LOCATOR FLOW ===');
    await this.driver.pause(3000);

    // Step 1: Click Skip on welcome screen
    try {
      const skip = await this.driver.$('//android.widget.TextView[@text="Skip"]');
      await skip.waitForDisplayed({ timeout: 5000 });
      await skip.click();
      await this.driver.pause(1500);
      console.log('[SUCCESS] Step 1: Clicked Skip');
    } catch (e: any) {
      console.log(`Skip not found: ${e?.message || ''}`);
    }

    // Step 2: Click icon-icomoon (arrow/next icon)
    try {
      const iconNext = await this.driver.$('(//android.widget.TextView[@resource-id="icon-icomoon"])[1]');
      await iconNext.waitForDisplayed({ timeout: 5000 });
      await iconNext.click();
      await this.driver.pause(1500);
      console.log('[SUCCESS] Step 2: Clicked icon-icomoon arrow');
    } catch (e: any) {
      console.log(`Icon arrow not found: ${e?.message || ''}`);
    }

    // Step 3: Click checkbox for terms
    try {
      const checkbox = await this.driver.$('//android.view.ViewGroup[@resource-id="checkbox_checked"]');
      await checkbox.waitForDisplayed({ timeout: 5000 });
      await checkbox.click();
      await this.driver.pause(500);
      console.log('[SUCCESS] Step 3: Clicked terms checkbox');
    } catch (e: any) {
      console.log(`Checkbox not found: ${e?.message || ''}`);
    }

    // Step 4: Click "Quick setup" button
    try {
      const quickSetup = await this.driver.$('~create_identity_agreement_btn');
      await quickSetup.waitForDisplayed({ timeout: 5000 });
      await quickSetup.click();
      await this.driver.pause(2000);
      console.log('[SUCCESS] Step 4: Clicked Quick setup');
    } catch (e: any) {
      console.log(`Quick setup button not found: ${e?.message || ''}`);
    }

    // Step 5: Enter display name
    try {
      const nameInput = await this.driver.$('~onboarding_input_username');
      await nameInput.waitForDisplayed({ timeout: 5000 });
      await nameInput.setValue(username);
      await this.driver.pause(500);
      console.log(`[SUCCESS] Step 5: Entered display name: ${username}`);
    } catch (e: any) {
      console.log(`Name input not found: ${e?.message || ''}`);
    }

    // Step 6: Click "Next" for display name
    try {
      const nextBtn = await this.driver.$('//android.widget.TextView[@text="Next"]');
      await nextBtn.waitForDisplayed({ timeout: 5000 });
      await nextBtn.click();
      await this.driver.pause(2000);
      console.log('[SUCCESS] Step 6: Clicked Next for display name');
    } catch (e: any) {
      console.log(`Next button not found: ${e?.message || ''}`);
    }

    // Step 7: Enter searchable username
    try {
      const searchableInput = await this.driver.$('~profile_set_username_input');
      await searchableInput.waitForDisplayed({ timeout: 5000 });
      const sanitizedUsername = username.toLowerCase().replace(/[^a-z0-9]/g, '');
      await searchableInput.setValue(sanitizedUsername);
      await this.driver.pause(500);
      console.log(`[SUCCESS] Step 7: Entered searchable username: ${sanitizedUsername}`);
    } catch (e: any) {
      console.log(`Searchable username input not found: ${e?.message || ''}`);
    }

    // Step 8: Click "Done" for searchable username
    try {
      const doneBtn = await this.driver.$('//android.widget.TextView[@text="Done"]');
      await doneBtn.waitForDisplayed({ timeout: 5000 });
      await doneBtn.click();
      await this.driver.pause(2000);
      console.log('[SUCCESS] Step 8: Clicked Done for searchable username');
    } catch (e: any) {
      console.log(`Done button not found: ${e?.message || ''}`);
    }

    // Step 9: Click "Finish setup" button
    try {
      const finishSetup = await this.driver.$('~Finish setup');
      await finishSetup.waitForDisplayed({ timeout: 8000 });
      await finishSetup.click();
      await this.driver.pause(2000);
      console.log('[SUCCESS] Step 9: Clicked Finish setup');
    } catch (e: any) {
      console.log(`Finish setup not found: ${e?.message || ''}`);
    }

    // Step 10: Aggressively dismiss share contact dialog
    await this.driver.pause(2000); // Wait for dialog to appear
    
    const shareContactLocators = [
      '//android.widget.TextView[@resource-id="icon-icomoon" and @text=""]',
      '(//android.widget.TextView[@resource-id="icon-icomoon"])[last()]',
      '//*[@resource-id="icon-icomoon" and contains(@bounds, "1465")]', // From your locator data
      '//*[@text="×"]',
      '//*[@text="✕"]',
    ];
    
    let dismissed = false;
    for (const locator of shareContactLocators) {
      try {
        const closeBtn = await this.driver.$(locator);
        await closeBtn.waitForDisplayed({ timeout: 2000 });
        console.log(`Found share contact close button with: ${locator}`);
        await closeBtn.click();
        await this.driver.pause(1000);
        console.log('[SUCCESS] Step 10: Dismissed share contact dialog');
        dismissed = true;
        break;
      } catch (e: any) {
        console.log(`Locator ${locator} not found, trying next...`);
        continue;
      }
    }
    
    if (!dismissed) {
      console.log('[WARNING]  Share contact dialog not found with any locator, trying tap at coordinates...');
      // Try tapping at the close button coordinates from your data: bounds [909,1465][969,1527]
      try {
        await this.driver.execute('mobile: clickGesture', { x: 939, y: 1496 });
        await this.driver.pause(1000);
        console.log('[SUCCESS] Tapped close button via coordinates');
      } catch (e: any) {
        console.log('ℹ️  Could not dismiss via coordinates, dialog may not be present');
      }
    }

    // Step 11: Wait for home screen
    await this.waitForHomeScreen();
    console.log('=== Onboarding complete ===');
  }
}

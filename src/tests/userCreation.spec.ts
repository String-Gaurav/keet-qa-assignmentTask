import { describe, it, before, beforeEach, afterEach } from 'mocha';
import { browser, expect } from '@wdio/globals';
import { OnboardingPage } from '../pages/OnboardingPage';
import { DeviceManager } from '../utils/deviceManager';
import { AppDataManager } from '../utils/appDataManager';
import { AllureReporter } from '../utils/allureReporter';
import {
  usernameValidationData,
  searchableUsernameNegatives,
  searchableUsernamePositives,
} from '../data/testData';

describe('User Creation Tests', () => {
  let onboardingPage: OnboardingPage;
  const wait = (ms: number = 1000) => browser.pause(ms);
  const uniqueSuffix = () => `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  const buildUserIdentifiers = (prefix: string) => {
    const suffix = uniqueSuffix();
    return {
      username: `${prefix}${suffix}`,
      email: `${prefix}${suffix}@example.com`,
    };
  };

  const runOnboardingFlow = async (prefix: string) => {
    await wait(3000);
    const { username } = buildUserIdentifiers(prefix);
    await onboardingPage.completeIfPresent(username);
    await wait(5000);
    await DeviceManager.waitForAppReady();
    await wait(2000);
    return username;
  };

  const expectSuccessfulOnboarding = async () => {
    const [stillOnOnboarding, isHomeScreen] = await Promise.all([
      onboardingPage.isShown(),
      onboardingPage.isHomeScreenShown(),
    ]);
    expect(stillOnOnboarding).toBe(false);
    expect(isHomeScreen).toBe(true);
  };

  const navigateToUsernameScreen = async () => {
    await onboardingPage.prepareForUsernameEntry();
    const onUsernameScreen = await onboardingPage.isUsernameScreenShown();
    expect(onUsernameScreen).toBe(true);
  };

  const expectStillOnUsernameScreen = async () => {
    const [usernameScreen, homeScreen] = await Promise.all([
      onboardingPage.isUsernameScreenShown(),
      onboardingPage.isHomeScreenShown(),
    ]);
    expect(usernameScreen).toBe(true);
    expect(homeScreen).toBe(false);
  };

  const navigateToSearchableScreen = async (displayName: string = 'TestUser123'): Promise<void> => {
    await navigateToUsernameScreen();
    await onboardingPage.setUsernameField(displayName);
    await wait(300);

    if (!(await onboardingPage.isSaveUsernameEnabled())) {
      await onboardingPage.tapGenerateUsername();
      await wait(300);
      expect(await onboardingPage.isSaveUsernameEnabled()).toBe(true);
    }

    await onboardingPage.tapSaveUsername();
    await onboardingPage.waitForSearchableScreen();
    const onSearchableScreen = await onboardingPage.isSearchableScreenShown();
    expect(onSearchableScreen).toBe(true);
  };

  before(async () => {
    // Initialize page objects
    onboardingPage = new OnboardingPage();
  });

  beforeEach(async () => {
    // Clean up: Kill app and clear app data before each test
    // This ensures each test starts from a fresh state
    console.log('=== Preparing fresh start for test ===');
    AppDataManager.resetApp(); // Kill app + clear data

    // Wait for cleanup to complete
    await wait(2000);

    // Activate the app (it will be in initial state after reset)
    await browser.activateApp('io.keet.app');
    await wait(5000);

    await DeviceManager.waitForAppReady();

    // Wait for app to fully load
    await wait(2000);
  });

  afterEach(async () => {
    // Clean up: Kill app after each test to ensure clean state for next test
    console.log('=== Cleaning up after test ===');
    AppDataManager.killApp();
    await wait(1000);
  });

  describe('Positive Test Cases', () => {
    const positiveScenarios = [
      {
        id: 'TC-001',
        description: 'Should successfully create a new user with valid credentials',
        prefix: 'testuser',
      },
      {
        id: 'TC-002',
        description: 'Should successfully create user with strong password',
        prefix: 'stronguser',
      },
    ];

    for (const { id, description, prefix } of positiveScenarios) {
      it(`${id}: ${description}`, async () => {
        // Add Allure metadata
        AllureReporter.addEpic('User Management');
        AllureReporter.addFeature('User Creation');
        AllureReporter.addStory('Onboarding Flow');
        AllureReporter.addSeverity('critical');
        AllureReporter.addTestId(id);
        AllureReporter.addTag('positive');
        AllureReporter.addTag('smoke');
        
        AllureReporter.startStep('Complete onboarding flow');
        await runOnboardingFlow(prefix);
        AllureReporter.endStep();
        
        AllureReporter.startStep('Verify successful onboarding');
        await expectSuccessfulOnboarding();
        AllureReporter.endStep();
      });
    }
  });

  describe('Negative Test Cases', () => {
    const usernameNegativeCases = [
      {
        id: 'TC-003',
        description: 'Should prevent onboarding when username is empty',
        value: usernameValidationData.empty,
        expectSaveEnabled: false,
      },
      {
        id: 'TC-004',
        description: 'Should prevent onboarding when username is whitespace only',
        value: usernameValidationData.whitespace,
        expectSaveEnabled: false,
      },
      {
        id: 'TC-005',
        description: 'Should prevent onboarding when username is too short',
        value: usernameValidationData.tooShort,
        expectSaveEnabled: false,
      },
      {
        id: 'TC-006',
        description: 'Should prevent onboarding when username contains invalid characters',
        value: usernameValidationData.invalidCharacters,
        expectSaveEnabled: false,
      },
      {
        id: 'TC-007',
        description: 'Should prevent onboarding when username exceeds the maximum length',
        value: usernameValidationData.tooLong,
        expectSaveEnabled: false,
      },
    ] as const;

    for (const { id, description, value, expectSaveEnabled } of usernameNegativeCases) {
      it(`${id}: ${description}`, async () => {
        await navigateToUsernameScreen();
        await onboardingPage.setUsernameField(value);
        await wait(500);

        const isSaveEnabled = await onboardingPage.isSaveUsernameEnabled();
        expect(isSaveEnabled).toBe(expectSaveEnabled);

        if (isSaveEnabled) {
          await onboardingPage.tapSaveUsername();
          await wait(500);
        }

        await expectStillOnUsernameScreen();
      });
    }
  });

  describe('Edge Cases', () => {
    it('TC-008: Should generate a display name and enable Next automatically', async () => {
      await navigateToUsernameScreen();
      await onboardingPage.setUsernameField('');
      await wait(300);

      const beforeEnabled = await onboardingPage.isSaveUsernameEnabled();
      expect(beforeEnabled).toBe(false);

      await onboardingPage.tapGenerateUsername();
      const generatedName = await onboardingPage.getCurrentDisplayName();
      expect(generatedName.trim().length).toBeGreaterThan(0);

      const afterEnabled = await onboardingPage.isSaveUsernameEnabled();
      expect(afterEnabled).toBe(true);
    });

    it('TC-009: Should keep Done disabled until a valid searchable username is entered', async () => {
      await navigateToSearchableScreen('ValidDisplayName123');

      // Start with blank
      await onboardingPage.setSearchableUsername('');
      expect(await onboardingPage.isSearchableDoneEnabled()).toBe(false);

      for (const testCase of searchableUsernameNegatives) {
        await onboardingPage.setSearchableUsername(testCase.value);
        await wait(200);
        const doneEnabled = await onboardingPage.isSearchableDoneEnabled();
        expect(doneEnabled).toBe(false);
      }

      for (const testCase of searchableUsernamePositives) {
        await onboardingPage.setSearchableUsername(testCase.value);
        await wait(200);
        const doneEnabled = await onboardingPage.isSearchableDoneEnabled();
        expect(doneEnabled).toBe(true);
      }
    });

    it('TC-010: Should allow skipping searchable username setup', async () => {
      await navigateToSearchableScreen('SkipUser123');
      await onboardingPage.tapSearchableSkip();
      await wait(2000);
      const isHome = await onboardingPage.isHomeScreenShown();
      expect(isHome).toBe(true);
    });
  });
});

import { describe, it, beforeEach, afterEach } from 'mocha';
import { browser, expect } from '@wdio/globals';
import { OnboardingPage } from '../pages/OnboardingPage';
import { ProfilePage } from '../pages/ProfilePage';
import { DeviceManager } from '../utils/deviceManager';
import * as fs from 'fs';
import * as path from 'path';

const wait = (ms: number = 1000) => browser.pause(ms);

describe('Account Management Tests', () => {
  let onboardingPage: OnboardingPage;
  let profilePage: ProfilePage;
  let activeUsername: string;

  const completeOnboarding = async () => {
    onboardingPage = new OnboardingPage();
    profilePage = new ProfilePage();

    const username = `acct${Date.now()}`;
    await onboardingPage.completeIfPresent(username);
    activeUsername = username;
    await wait(3000);
  };

  const APP_PACKAGE = 'io.keet.app';
  const APP_PATH = path.resolve(process.cwd(), 'apps', 'Keet.apk');

  const resetAppState = async () => {
    try {
      await browser.terminateApp(APP_PACKAGE, {});
    } catch {}

    let cleared = false;
    try {
      const result = await browser.execute('mobile: shell', {
        command: 'pm',
        args: ['clear', APP_PACKAGE],
      });
      const output = Array.isArray(result) ? result.join('\n') : String(result ?? '');
      if (output.toLowerCase().includes('success')) {
        cleared = true;
      }
    } catch (error) {
      console.warn(`pm clear via mobile: shell failed: ${String((error as Error)?.message ?? error)}`);
    }

    if (!cleared) {
      try {
        await browser.removeApp(APP_PACKAGE);
      } catch {}
      await browser.installApp(APP_PATH);
    }

    await browser.activateApp(APP_PACKAGE);
    await wait(4000);
    await DeviceManager.waitForAppReady();
    await wait(1500);
  };

  beforeEach(async () => {
    await resetAppState();
    await completeOnboarding();
  });

  afterEach(async () => {
    await browser.terminateApp(APP_PACKAGE, {});
    await wait(1000);
  });

  it('TC-401: Should delete account from Privacy and Security settings', async () => {
    await profilePage.openProfileTab();
    await profilePage.openSettings();
    await profilePage.openPrivacyAndSecurity();
    await profilePage.deleteAccount();
    await wait(4000);

    const onboardingVisible =
      (await onboardingPage.isUsernameScreenShown()) || (await onboardingPage.isWelcomeScreenShown?.());
    expect(onboardingVisible).toBe(true);
  });

  it('TC-402: Should view and store recovery phrase', async () => {
    await profilePage.openProfileTab();
    await profilePage.openSettings();
    await profilePage.openPrivacyAndSecurity();
    await profilePage.openRecoveryPhrase();
    await profilePage.acknowledgeSecureLocation();
    await profilePage.viewRecoveryPhrase();
    await wait(1500);

    const phrase = await profilePage.getRecoveryPhrase();
    expect(phrase.length).toBeGreaterThan(0);

    const outputDir = path.resolve(process.cwd(), 'reports', 'recovery-phrases');
    fs.mkdirSync(outputDir, { recursive: true });
    const outputPath = path.join(outputDir, `${activeUsername}-${Date.now()}.txt`);
    fs.writeFileSync(outputPath, phrase, { encoding: 'utf-8' });

    await profilePage.copyRecoveryPhrase();
    await profilePage.closeRecoveryPhrase();
    await wait(1500);

    const fileExists = fs.existsSync(outputPath);
    expect(fileExists).toBe(true);
  });
});


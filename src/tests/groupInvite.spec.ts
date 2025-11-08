import { describe, it, beforeEach, afterEach } from 'mocha';
import { browser, expect } from '@wdio/globals';
import { OnboardingPage } from '../pages/OnboardingPage';
import { GroupChatPage } from '../pages/GroupChatPage';
import { DeviceManager } from '../utils/deviceManager';
import * as path from 'path';

const wait = (ms: number = 1000) => browser.pause(ms);

describe('Group Invite and Membership Tests', () => {
  let onboardingPage: OnboardingPage;
  let groupChatPage: GroupChatPage;

  const bootstrapUser = async (usernamePrefix: string) => {
    onboardingPage = new OnboardingPage();
    groupChatPage = new GroupChatPage();
    const username = `${usernamePrefix}${Date.now()}`;
    await onboardingPage.completeIfPresent(username);
    await wait(3000);
    return username;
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
    await bootstrapUser('host');
  });

  afterEach(async () => {
    await browser.terminateApp(APP_PACKAGE, {});
    await wait(1000);
  });

  it('TC-501: Should generate invite link and allow a new user to join and chat', async () => {
    const groupName = `Automation Group ${Date.now()}`;
    await groupChatPage.createGroupChat(groupName, 'Automated invite flow');

    const inviteData = await groupChatPage.generateInvite('Peer', '2 hours');
    expect(inviteData.url.length).toBeGreaterThan(0);

    await resetAppState();
    await bootstrapUser('guest');
    await groupChatPage.joinGroupViaDeepLink(inviteData.url);
    await wait(5000);

    const isChatVisible = await groupChatPage.isChatScreenDisplayed();
    expect(isChatVisible).toBe(true);

    const guestMessage = `Hello from guest ${Date.now()}`;
    await groupChatPage.sendMessage(guestMessage);
    const messageDisplayed = await groupChatPage.isMessageDisplayed(guestMessage);
    expect(messageDisplayed).toBe(true);
  });

  it('TC-502: Should allow member to leave the room via group settings', async () => {
    const groupName = `Temp Group ${Date.now()}`;
    await groupChatPage.createGroupChat(groupName, 'Leave room scenario');
    await wait(3000);

    await groupChatPage.leaveCurrentRoom();
    await wait(3000);

    const homeScreenDetected = await onboardingPage.isHomeScreenShown();
    expect(homeScreenDetected).toBe(true);
  });
});


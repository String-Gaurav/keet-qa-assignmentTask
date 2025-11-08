import { BasePage } from '../utils/BasePage';

export class GroupChatPage extends BasePage {
  // Locators for opening create group flow
  private readonly addRoomButton = [
    '~lobby_btn_add_room',
    '//*[@resource-id="lobby_btn_add_room"]',
    '//android.widget.Button[@content-desc="lobby_btn_add_room"]',
  ];

  private readonly roomsTabButton = [
    '~lobby_btn_rooms',
    '//*[@resource-id="lobby_btn_rooms"]',
    '//*[@content-desc="lobby_btn_rooms"]',
    '//*[@text="Rooms"]',
  ];

  private readonly newGroupChatButton = [
    '~list_item_newGroupChat',
    '//*[@resource-id="list_item_newGroupChat"]',
    '//*[@text="New group chat"]',
  ];

  // Locators for create group form
  private readonly roomNameInput = [
    '~lobby_input_room_name',
    '//*[@resource-id="lobby_input_room_name"]',
    '//android.widget.EditText[@hint="Give your private room a name"]',
  ];

  private readonly roomDescriptionInput = [
    '~lobby_input_room_description',
    '//*[@resource-id="lobby_input_room_description"]',
    '//android.widget.EditText[@hint="Add a short description"]',
  ];

  private readonly createButton = [
    '~lobby_btn_submit',
    '//*[@resource-id="lobby_btn_submit"]',
    '//android.widget.Button[@text="Create group chat"]',
    '//*[@content-desc="lobby_btn_submit"]',
  ];

  private readonly inviteButton = [
    '~chat_btn_add_member',
    '//*[@resource-id="chat_btn_add_member"]',
    '//*[@content-desc="chat_btn_add_member"]',
    '//android.widget.ImageButton[contains(@content-desc, "Add") or contains(@content-desc, "invite")]',
  ];

  private readonly inviteRoleDropdown = [
    '~invite_dropdown_role',
    '//*[@resource-id="invite_dropdown_role"]',
    '//*[@content-desc[contains(., "invite_role")]]',
    '//*[contains(@text, "Invite type")]',
  ];

  private readonly inviteExpiryDropdown = [
    '~invite_dropdown_expiry',
    '//*[@resource-id="invite_dropdown_expiry"]',
    '//*[@content-desc[contains(., "invite_expiry")]]',
    '//*[contains(@text, "Expires in")]',
  ];

  private readonly generateInviteButton = [
    '~invite_btn_generate',
    '//*[@resource-id="invite_btn_generate"]',
    '//*[@text="Generate invite"]',
    '//*[@content-desc[contains(., "generate_invite")]]',
  ];

  private readonly inviteUrlField = [
    '~invite_text_url',
    '//*[@resource-id="invite_text_url"]',
    '//*[@content-desc[contains(., "invite_url")]]',
    '//android.widget.TextView[contains(@text, "http")]',
  ];

  private readonly inviteCopyButton = [
    '~invite_btn_copy',
    '//*[@resource-id="invite_btn_copy"]',
    '//*[@text="Copy link"]',
    '//*[@content-desc[contains(., "copy")]]',
  ];

  private readonly inviteDoneButton = [
    '~invite_btn_done',
    '//*[@resource-id="invite_btn_done"]',
    '//*[@text="Done"]',
    '//*[@content-desc[contains(., "done")]]',
  ];

  private readonly chatTitleButton = [
    '~chat_header_title',
    '//*[@resource-id="chat_header_title"]',
    '//*[@content-desc[contains(., "chat_header")]]',
  ];

  private readonly leaveRoomButton = [
    '~chat_btn_leave_room',
    '//*[@resource-id="chat_btn_leave_room"]',
    '//*[@text="Leave room"]',
    '//*[@content-desc[contains(., "leave_room")]]',
  ];

  private readonly leaveRoomConfirmButton = [
    '~chat_btn_confirm_leave_room',
    '//*[@resource-id="chat_btn_confirm_leave_room"]',
    '//*[@text="Leave"]',
    '//*[@text="Leave room"]',
  ];

  // Locators for chat screen (message input and send button) - robust fallbacks
  private readonly messageInput = [
    '~chat_input_message',
    '~message_input',
    '~chat_input',
    '//*[@resource-id[contains(., "message")]]',
    '//*[@resource-id[contains(., "input")]]',
    '//*[@content-desc[contains(., "message")]]',
    '//*[@content-desc[contains(., "input")]]',
    '//android.widget.EditText[contains(@hint, "message") or contains(@hint, "Message") or contains(@text, "message")]',
  ];

  private readonly sendButton = [
    '~chat_btn_send',
    '~send_button',
    '~chat_send_button',
    '//*[@resource-id[contains(., "send")]]',
    '//*[@content-desc[contains(., "send") or contains(., "Send")]]',
    '//android.widget.Button[contains(@text, "Send")]',
  ];

  /**
   * Navigate to home screen if not already there
   */
  async navigateToHome(): Promise<void> {
    try {
      // Check if we're on home screen by looking for the add room button or start chat tile
      const addRoomBtn = await this.driver.$('~lobby_btn_add_room');
      if (await addRoomBtn.isDisplayed()) {
        console.log('Already on home screen (add room visible)');
        return;
      }
    } catch {
      // ignore and fall through
    }

    try {
      const newGroupTile = await this.driver.$('~list_item_newGroupChat');
      if (await newGroupTile.isDisplayed()) {
        console.log('Already on home screen (start chat tile visible)');
        return;
      }
    } catch {
      // ignore and continue navigation attempts
    }

    // Try to reactivate the app first (this will bring us to the main screen)
    try {
      await this.driver.activateApp('io.keet.app');
      await this.driver.pause(3000);
      
      // Check if we're now on home
      try {
        const addRoomBtn = await this.driver.$('~lobby_btn_add_room');
        if (await addRoomBtn.isDisplayed()) {
          return;
        }
      } catch {
        // Still not on home, try gentle back navigation
      }
      try {
        const newGroupTile = await this.driver.$('~list_item_newGroupChat');
        if (await newGroupTile.isDisplayed()) {
          return;
        }
      } catch {
        // ignore
      }
    } catch (error: any) {
      console.log('Error activating app:', error?.message || error);
    }

    // Try gentle back navigation (max 3 times to avoid crashes)
    for (let i = 0; i < 3; i++) {
      try {
        const addRoomBtn = await this.driver.$('~lobby_btn_add_room');
        if (await addRoomBtn.isDisplayed()) {
          break;
        }
      } catch {
        try {
          const newGroupTile = await this.driver.$('~list_item_newGroupChat');
          if (await newGroupTile.isDisplayed()) {
            break;
          }
        } catch {}
        try {
          await this.driver.back();
          await this.driver.pause(1500);
        } catch (error: any) {
          console.log('Error pressing back:', error?.message || error);
          break; // Stop if back button fails
        }
      }
    }

    // Final wait
    await this.driver.pause(2000);
  }

  /**
   * Open the create group chat flow
   */
  async openCreateGroup(): Promise<void> {
    // Ensure we're on home screen first
    await this.navigateToHome();
    
    // Dismiss any call UI that might be present
    await this.dismissCallUI();
    
    let startSheetVisible = await this.isLocatorDisplayed(this.newGroupChatButton, 1500);

    if (!startSheetVisible) {
      try {
        await this.clickWithFallback(this.addRoomButton);
        await this.driver.pause(2000);
        await this.dismissCallUI();
        startSheetVisible = await this.isLocatorDisplayed(this.newGroupChatButton, 2000);
      } catch (error: any) {
        console.log(`Add room button not available: ${error?.message || error}`);
      }
    }

    if (!startSheetVisible) {
      // The start chat sheet may already be present; attempt direct tap as fallback
      startSheetVisible = await this.tapIfDisplayed(this.newGroupChatButton, 'new group chat tile');
    }

    if (!startSheetVisible) {
      console.log('New group chat tile still not shown after fallbacks; attempting Rooms tab refresh.');
      await this.tapIfDisplayed(this.roomsTabButton, 'rooms tab');
      await this.driver.pause(1000);
      startSheetVisible =
        (await this.tapIfDisplayed(this.newGroupChatButton, 'new group chat tile after rooms tap')) ||
        (await this.tryOpenStartChatViaSearch());
    }

    if (!startSheetVisible) {
      throw new Error('Unable to open Start chat sheet; new group chat option not visible.');
    }

    await this.clickWithFallback(this.newGroupChatButton);
    await this.driver.pause(2000);
    await this.dismissCallUI();
  }

  /**
   * Fill in the group name
   */
  async fillGroupName(name: string): Promise<void> {
    await this.typeWithFallback(this.roomNameInput, name);
  }

  /**
   * Fill in the group description
   */
  async fillDescription(description: string): Promise<void> {
    await this.typeWithFallback(this.roomDescriptionInput, description);
  }

  /**
   * Create the group chat
   */
  async createGroup(): Promise<void> {
    await this.clickWithFallback(this.createButton);
    await this.driver.pause(5000); // Wait longer for navigation and potential call to start
    
    // Handle call/video call UI if it appears
    await this.dismissCallUI();
    
    // Wait a bit more after dismissing call
    await this.driver.pause(2000);
  }

  /**
   * Create a group chat with name and description
   */
  async createGroupChat(name: string, description?: string): Promise<void> {
    await this.openCreateGroup();
    await this.fillGroupName(name);
    if (description) {
      await this.fillDescription(description);
    }
    await this.createGroup();
  }

  private async isLocatorDisplayed(locators: string[], timeout: number = 1000): Promise<boolean> {
    const deadline = Date.now() + timeout;
    while (Date.now() < deadline) {
      for (const locator of locators) {
        try {
          const element = await this.driver.$(locator);
          if (await element.isDisplayed()) {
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

  private async tapIfDisplayed(locators: string[], label: string, waitAfter: number = 500): Promise<boolean> {
    for (const locator of locators) {
      try {
        const element = await this.driver.$(locator);
        if (await element.isDisplayed()) {
          console.log(`GroupChatPage: tapping ${label} via ${locator}`);
          await element.click();
          await this.driver.pause(waitAfter);
          return true;
        }
      } catch {
        continue;
      }
    }
    return false;
  }

  private async tryOpenStartChatViaSearch(): Promise<boolean> {
    try {
      const searchInput = await this.driver.$('~lobby_input_search');
      if (await searchInput.isDisplayed()) {
        await searchInput.click();
        await this.driver.pause(500);
        await this.driver.back();
        await this.driver.pause(500);
        return await this.isLocatorDisplayed(this.newGroupChatButton, 1000);
      }
    } catch {
      // ignore
    }
    return false;
  }

  /**
   * Send a text message in the chat
   */
  async sendMessage(message: string): Promise<void> {
    // Dismiss any call/video call UI first
    await this.dismissCallUI();
    
    // Wait a bit to ensure call UI is fully dismissed
    await this.driver.pause(2000);
    
    // Focus input if needed
    const inputEl = await this.findElementByStrategies(this.messageInput);
    await inputEl.click();
    await inputEl.clearValue();
    await inputEl.setValue(message);
    await this.driver.pause(500);
    // Send via button; if not found, press Enter
    try {
      await this.clickWithFallback(this.sendButton);
    } catch {
      await this.driver.pressKeyCode?.(66); // Android Enter key
    }
    await this.driver.pause(2000); // Wait longer for message to appear
  }

  /**
   * Check if message is displayed in chat
   */
  async isMessageDisplayed(messageText: string): Promise<boolean> {
    try {
      const messageLocator = `//*[@text="${messageText}"]`;
      const element = await this.driver.$(messageLocator);
      return await element.isDisplayed();
    } catch {
      return false;
    }
  }

  /**
   * Check if we're on the chat screen
   */
  async isChatScreenDisplayed(): Promise<boolean> {
    try {
      // First, dismiss any call UI that might be overlaying
      await this.dismissCallUI();
      
      await this.findElementByStrategies(this.messageInput, 3000);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Dismiss call UI if present (handles both voice and video calls)
   */
  private async dismissCallUI(): Promise<void> {
    // Quick check first - if no call UI, return immediately
    try {
      // Check if we're on a known non-call screen
      const addRoomBtn = await this.driver.$('~lobby_btn_add_room');
      if (await addRoomBtn.isDisplayed()) {
        return; // We're on home screen, no call
      }
      const newGroupBtn = await this.driver.$('~list_item_newGroupChat');
      if (await newGroupBtn.isDisplayed()) {
        return; // We're on start chat screen, no call
      }
    } catch {
      // Might be on call screen, continue
    }

    // Try to find and dismiss call UI (max 2 attempts to avoid timeout)
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        // Most common locators - prioritize Cancel button for video calls
        const callDismissLocators = [
          '//*[@text="Cancel"]', // Video call cancel button
          '//*[@content-desc[contains(., "cancel") or contains(., "Cancel")]]',
          '//android.widget.Button[@text="Cancel"]',
          '//*[@text="End" or @text="End Call" or @text="Hang Up"]',
          '//*[@text="Leave" or @text="Leave Call"]',
          '//*[@content-desc[contains(., "end") or contains(., "End")]]',
          '//android.widget.Button[contains(@text, "End")]',
          '//*[@resource-id[contains(., "cancel")]]',
          '//*[@resource-id[contains(., "end")]]',
        ];
        
        for (const locator of callDismissLocators) {
          try {
            const callButton = await this.driver.$(locator);
            if (await callButton.isDisplayed()) {
              const buttonText = await callButton.getText().catch(() => '');
              console.log(`Call/Video Call UI detected (${buttonText}), dismissing...`);
              await callButton.click();
              await this.driver.pause(3000); // Wait for call UI to dismiss
              // Press back once to ensure we exit call screen
              try {
                await this.driver.back();
                await this.driver.pause(2000);
              } catch {
                // Back might not work, that's okay
              }
              return; // Successfully dismissed
            }
          } catch {
            continue;
          }
        }
        
        // If no call button found, we're probably not in a call
        return;
      } catch {
        // Continue to next attempt or exit
        if (attempt === 1) {
          // Last attempt failed, try pressing back as fallback
          try {
            await this.driver.back();
            await this.driver.pause(2000);
          } catch {
            // Can't press back, continue anyway
          }
        }
      }
      
      // Short wait before next attempt
      await this.driver.pause(1000);
    }
  }

  /**
   * Helper to type with fallback locators
   */
  private async typeWithFallback(locators: string[], text: string): Promise<void> {
    const element = await this.findElementByStrategies(locators);
    await element.clearValue();
    await element.setValue(text);
  }

  /**
   * Helper to click with fallback locators
   */
  private async clickWithFallback(locators: string[]): Promise<void> {
    const element = await this.findElementByStrategies(locators);
    await element.click();
  }

  private getInviteRoleOption(role: 'Peer' | 'Moderator' | 'Admin'): string {
    return `//*[@text='${role}']`;
  }

  private getInviteExpiryOption(label: '2 hours' | '2 days' | '2 weeks'): string {
    return `//*[@text='${label}']`;
  }

  async openInvitePanel(): Promise<void> {
    await this.clickWithFallback(this.inviteButton);
    await this.driver.pause(1500);
  }

  async selectInviteRole(role: 'Peer' | 'Moderator' | 'Admin'): Promise<void> {
    await this.clickWithFallback(this.inviteRoleDropdown);
    await this.driver.pause(500);
    await this.click(this.getInviteRoleOption(role));
    await this.driver.pause(500);
  }

  async selectInviteExpiry(expiry: '2 hours' | '2 days' | '2 weeks'): Promise<void> {
    await this.clickWithFallback(this.inviteExpiryDropdown);
    await this.driver.pause(500);
    await this.click(this.getInviteExpiryOption(expiry));
    await this.driver.pause(500);
  }

  async generateInvite(role: 'Peer' | 'Moderator' | 'Admin', expiry: '2 hours' | '2 days' | '2 weeks'): Promise<{ url: string }> {
    await this.openInvitePanel();
    await this.selectInviteRole(role);
    await this.selectInviteExpiry(expiry);
    await this.clickWithFallback(this.generateInviteButton);
    await this.driver.pause(2000);
    const urlElement = await this.findElementByStrategies(this.inviteUrlField, 3000);
    const inviteUrl = (await urlElement.getText()).trim();

    try {
      await this.clickWithFallback(this.inviteCopyButton);
      await this.driver.pause(500);
    } catch {
      // Copy button might not exist; ignore
    }

    await this.clickWithFallback(this.inviteDoneButton);
    await this.driver.pause(1000);

    return { url: inviteUrl };
  }

  async joinGroupViaDeepLink(inviteUrl: string): Promise<void> {
    if (!inviteUrl) {
      throw new Error('Invite URL is empty');
    }
    const deepLinkArgs: Record<string, any> = {
      url: inviteUrl,
      package: 'io.keet.app',
    };
    try {
      await this.driver.execute('mobile: deepLink', deepLinkArgs);
    } catch {
      await this.driver.url?.(inviteUrl);
    }
    await this.driver.pause(5000);
  }

  async openGroupDetails(): Promise<void> {
    await this.clickWithFallback(this.chatTitleButton);
    await this.driver.pause(1500);
  }

  async leaveCurrentRoom(): Promise<void> {
    await this.openGroupDetails();
    try {
      const leaveButton = await this.findElementByStrategies(this.leaveRoomButton, 3000);
      await leaveButton.scrollIntoView();
    } catch {
      // scroll fallback
    }
    await this.clickWithFallback(this.leaveRoomButton);
    await this.driver.pause(500);
    await this.clickWithFallback(this.leaveRoomConfirmButton);
    await this.driver.pause(3000);
  }
}


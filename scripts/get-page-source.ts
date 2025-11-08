import { remote } from 'webdriverio';
import * as fs from 'fs';
import * as path from 'path';

async function getPageSource() {
  const noResetEnv = process.env.NO_RESET?.toLowerCase();
  const noReset = noResetEnv ? noResetEnv !== 'false' : true;
  const fullReset = process.env.FULL_RESET?.toLowerCase() === 'true';

  const capabilities = {
    platformName: 'Android',
    'appium:platformVersion': '13',
    'appium:deviceName': 'Android Device',
    'appium:automationName': 'UiAutomator2',
    'appium:app': path.resolve(process.cwd(), 'apps/Keet.apk'),
    'appium:noReset': noReset,
    'appium:fullReset': fullReset,
    'appium:newCommandTimeout': 300,
    'appium:autoGrantPermissions': true,
    'appium:ignoreHiddenApiPolicyError': true,
    'appium:udid': 'L7WG7H498XQOG6WW',
  };

  console.log('Connecting to Appium...');
  const driver = await remote({
    hostname: '127.0.0.1',
    port: 4723,
    path: '/wd/hub',
    capabilities,
  });

  try {
    console.log('Waiting for app to load...');
    await driver.pause(5000);

    console.log('Getting page source (screen 1)...');
    const pageSource = await driver.getPageSource();
    const outputPath1 = path.resolve(process.cwd(), 'app-page-source.xml');
    fs.writeFileSync(outputPath1, pageSource);
    console.log(`✅ Page source saved to: ${outputPath1}`);

    // Analyze current screen
    console.log('\n=== Analyzing UI Elements (screen 1) ===\n');
    analyzePageSource(pageSource);

    // Try to pass onboarding if present
    try {
      const usernameEl = await driver.$('~onboarding_input_username');
      if (await usernameEl.isDisplayed()) {
        const uname = `auto${Date.now()}`;
        await usernameEl.setValue(uname);
        const nextBtn = await driver.$('~onboarding_btn_save_username');
        await nextBtn.click();
        await driver.pause(2000);
        console.log(`\n➡️  Onboarding username entered: ${uname}, proceeded to next screen.`);
      }
    } catch {}

    // Dump next screen
    console.log('\nGetting page source (screen 2)...');
    const pageSource2 = await driver.getPageSource();
    const outputPath2 = path.resolve(process.cwd(), 'app-page-source-2.xml');
    fs.writeFileSync(outputPath2, pageSource2);
    console.log(`✅ Page source saved to: ${outputPath2}`);

    console.log('\n=== Analyzing UI Elements (screen 2) ===\n');
    analyzePageSource(pageSource2);

    // Try to skip optional username selection screen
    try {
      const skip = await driver.$("//*[@text='Skip for now' or @content-desc='Skip for now']");
      if (await skip.isDisplayed()) {
        await skip.click();
        await driver.pause(2000);
        console.log("\n➡️  Skipped optional username screen.");
      } else {
        const done = await driver.$("~profile_set_username_done_btn");
        if (await done.isDisplayed()) {
          await done.click();
          await driver.pause(2000);
          console.log("\n➡️  Confirmed username and proceeded.");
        }
      }
    } catch {}

    // Dump home screen
    console.log('\nGetting page source (home screen)...');
    const pageSource3 = await driver.getPageSource();
    const outputPath3 = path.resolve(process.cwd(), 'app-page-source-home.xml');
    fs.writeFileSync(outputPath3, pageSource3);
    console.log(`✅ Page source saved to: ${outputPath3}`);

    console.log('\n=== Analyzing UI Elements (home) ===\n');
    analyzePageSource(pageSource3);

    // Open create group screen and capture locators
    try {
      const addRoomBtn = await driver.$('~lobby_btn_add_room');
      if (await addRoomBtn.isDisplayed()) {
        await addRoomBtn.click();
        await driver.pause(2000);
        console.log('\n➡️  Opened "Start chat" screen.');

        // Click "New group chat" to open the actual create form
        try {
          const newGroupBtn = await driver.$('~list_item_newGroupChat');
          if (await newGroupBtn.isDisplayed()) {
            await newGroupBtn.click();
            await driver.pause(2000);
            console.log('➡️  Opened "New group chat" form.');

            // Capture the create group form
            const createFormXml = await driver.getPageSource();
            const createFormPath = path.resolve(process.cwd(), 'app-page-source-create-group-form.xml');
            fs.writeFileSync(createFormPath, createFormXml);
            console.log(`✅ Create Group Form saved to: ${createFormPath}`);
            console.log('\n=== Analyzing UI Elements (create group form) ===\n');
            analyzePageSource(createFormXml);

            // Fill in group name and description
            const roomName = `Auto Group ${Date.now()}`;
            try {
              // Try multiple locator strategies for group name
              const nameLocators = [
                '~group_name_input',
                '~groupNameInput',
                '//android.widget.EditText[contains(@hint, "name") or contains(@hint, "Name")]',
                '//*[@resource-id[contains(., "name")]]',
              ];
              for (const loc of nameLocators) {
                try {
                  const nameField = await driver.$(loc);
                  if (await nameField.isDisplayed()) {
                    await nameField.setValue(roomName);
                    console.log(`✅ Entered group name: ${roomName}`);
                    break;
                  }
                } catch {}
              }
            } catch (e: any) {
              console.log('Could not find name field:', e?.message || e);
            }

            try {
              // Try multiple locator strategies for description
              const descLocators = [
                '~group_description_input',
                '~groupDescriptionInput',
                '//android.widget.EditText[contains(@hint, "desc") or contains(@hint, "Description")]',
                '//*[@resource-id[contains(., "desc")]]',
              ];
              for (const loc of descLocators) {
                try {
                  const descField = await driver.$(loc);
                  if (await descField.isDisplayed()) {
                    await descField.setValue('Automated test description');
                    console.log('✅ Entered group description');
                    break;
                  }
                } catch {}
              }
            } catch (e: any) {
              console.log('Description field not found (may be optional)');
            }

            // Try to find and click create/next button
            try {
              const createBtnLocators = [
                '~create_group_button',
                '~createButton',
                '//*[@text="Create" or @text="Next" or @text="Done"]',
                '//android.widget.Button[contains(@text, "Create")]',
                '//*[@content-desc[contains(., "create") or contains(., "Create")]]',
              ];
              for (const loc of createBtnLocators) {
                try {
                  const createBtn = await driver.$(loc);
                  if (await createBtn.isDisplayed()) {
                    await createBtn.click();
                    await driver.pause(3000);
                    console.log('➡️  Submitted group creation.');
                    break;
                  }
                } catch {}
              }
            } catch (e: any) {
              console.log('Could not find create button:', e?.message || e);
            }

            // Capture chat screen after creation
            await driver.pause(2000);
            const chatXml = await driver.getPageSource();
            const chatPath = path.resolve(process.cwd(), 'app-page-source-chat.xml');
            fs.writeFileSync(chatPath, chatXml);
            console.log(`✅ Chat screen saved to: ${chatPath}`);
            console.log('\n=== Analyzing UI Elements (chat) ===\n');
            analyzePageSource(chatXml);
          }
        } catch (e: any) {
          console.log('Could not click "New group chat":', e?.message || e);
        }
      }
    } catch (e: any) {
      console.log('Could not open create group screen:', e?.message || e);
    }

  } catch (error: any) {
    console.error('Error:', error.message);
  } finally {
    await driver.deleteSession();
  }
}

function analyzePageSource(xml: string) {
  // Extract text attributes
  const textRegex = /text="([^"]*)"/g;
  const texts = new Set<string>();
  let match;
  while ((match = textRegex.exec(xml)) !== null) {
    const text = match[1].trim();
    if (text && text.length < 50) {
      texts.add(text);
    }
  }

  // Extract content-desc
  const contentDescRegex = /content-desc="([^"]*)"/g;
  const contentDescs = new Set<string>();
  while ((match = contentDescRegex.exec(xml)) !== null) {
    const desc = match[1].trim();
    if (desc) {
      contentDescs.add(desc);
    }
  }

  // Extract resource-id
  const resourceIdRegex = /resource-id="([^"]*)"/g;
  const resourceIds = new Set<string>();
  while ((match = resourceIdRegex.exec(xml)) !== null) {
    const id = match[1].trim();
    if (id && id.includes('keet')) {
      resourceIds.add(id);
    }
  }

  console.log('📝 Elements with TEXT:');
  Array.from(texts).slice(0, 30).forEach(text => {
    console.log(`   "${text}"`);
  });

  console.log('\n🏷️  Elements with CONTENT-DESC:');
  Array.from(contentDescs).slice(0, 20).forEach(desc => {
    console.log(`   "${desc}"`);
  });

  console.log('\n🆔 Elements with RESOURCE-ID (containing "keet"):');
  Array.from(resourceIds).slice(0, 40).forEach(id => {
    console.log(`   "${id}"`);
  });
}

getPageSource().catch(console.error);


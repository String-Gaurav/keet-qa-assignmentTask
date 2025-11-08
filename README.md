# Keet Mobile App - Test Automation Framework

**Platform**: Android & iOS  
**Framework**: Appium 2.x + WebDriverIO 8.x + TypeScript  
**Author**: QA Automation Engineer  
**Date**: November 2025

---

## Overview

A professional mobile test automation framework for the Keet messaging application, featuring cross-platform support, Page Object Model architecture, and comprehensive test coverage.

### Key Features

- 14 Automated Test Cases (User creation, Account management, Group features)
- 30 Detailed Bug Reports with reproduction steps
- Cross-platform support (iOS & Android)
- Page Object Model for maintainability
- Cloud testing integration (Sauce Labs)
- Allure reporting with screenshots
- TypeScript for type safety

---

## Technology Stack

- **Appium 2.x** - Mobile automation
- **WebDriverIO 8.x** - Test runner
- **TypeScript 5.0** - Programming language
- **Mocha** - Test framework
- **Allure** - Reporting
- **Page Object Model** - Design pattern

---

## Project Structure

```
keet-automation-framework/
├── src/
│   ├── pages/              # Page Objects
│   │   ├── BasePage.ts     # Base page with common methods
│   │   ├── OnboardingPage.ts
│   │   └── ProfilePage.ts
│   ├── tests/              # Test specifications
│   │   ├── userCreation.spec.ts
│   │   ├── accountManagement.spec.ts
│   │   └── groupInvite.spec.ts
│   ├── utils/              # Utilities
│   │   ├── allureReporter.ts      # Allure reporting helper
│   │   ├── appDataManager.ts      # Android app management
│   │   ├── iosAppDataManager.ts   # iOS app management
│   │   ├── platformAppManager.ts  # Cross-platform manager
│   │   └── deviceManager.ts       # Device utilities
│   ├── data/               # Test data
│   │   └── testData.ts
│   └── config/             # Configuration
│       ├── local/
│       │   ├── android.config.ts
│       │   └── ios.config.ts
│       ├── cloud/
│       │   ├── saucelabs.config.ts
│       │   └── browserstack.config.ts
│       └── environment.ts
├── reports/                # Test reports (auto-generated)
│   ├── allure-results/     # Raw Allure test results
│   ├── allure-report/      # Generated HTML report
│   └── screenshots/        # Failure screenshots
├── docs/                   # Documentation
│   └── REPORTING.md        # Reporting guide
├── scripts/                # Utility scripts
│   └── generate-pdfs-simple.js
├── wdio.conf.ts           # Main WebDriverIO config
├── allure.properties      # Allure configuration
├── package.json
├── tsconfig.json
├── README.md              # Framework documentation
├── BUGS_REPORT.md         # Bug reports
└── TEST_CASES.md          # Test cases
```

---

## Installation & Setup

### Prerequisites

- Node.js 18+ and npm
- Java JDK 11+
- Android Studio (for Android testing)
- Xcode (for iOS testing - macOS only)
- Appium 2.x

### Step 1: Clone Repository

```bash
git clone <repository-url>
cd keet-automation-framework
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Install Appium

```bash
npm install -g appium
appium driver install uiautomator2
appium driver install xcuitest  # For iOS
```

### Step 4: Setup Android SDK

```bash
export ANDROID_HOME=/path/to/android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### Step 5: Setup iOS (macOS only)

```bash
# Install Xcode from App Store
xcode-select --install
```

### Step 6: Configure Environment

Create `.env` file:

```bash
# Platform
PLATFORM=android  # or ios

# Execution
EXECUTION_ENV=local  # or saucelabs

# Android
ANDROID_APP_PATH=./apps/keet-android.apk
ANDROID_DEVICE_NAME=emulator-5554

# iOS
IOS_APP_PATH=./apps/keet-ios.ipa
IOS_DEVICE_NAME=iPhone 14
IOS_PLATFORM_VERSION=17.0

# Sauce Labs (optional)
SAUCE_USERNAME=your_username
SAUCE_ACCESS_KEY=your_key
```

---

## Running Tests

### Start Appium Server

```bash
appium
```

### Run All Tests

```bash
# Android
npm run test:android

# iOS
npm run test:ios
```

### Run Specific Test Suite

```bash
# User creation tests
npm run test:android -- --spec=src/tests/userCreation.spec.ts

# Account management tests
npm run test:android -- --spec=src/tests/accountManagement.spec.ts

# Group invite tests
npm run test:android -- --spec=src/tests/groupInvite.spec.ts
```

### Run on Sauce Labs

```bash
npm run test:saucelabs
```

### Generate and View Allure Report

```bash
# Generate and open report
npm run report

# Or generate only
npm run allure:generate

# Then open
npm run allure:open
```

**Report Features:**
- Test execution results with pass/fail statistics
- Step-by-step test breakdown
- Screenshots on failure
- Test categorization (Epic, Feature, Story)
- Severity levels and tags
- Execution trends and history

**Report Location:** `reports/allure-report/index.html`

---

## Test Coverage

### User Creation & Onboarding (10 tests)

**Positive Tests:**
- TC-001: Create user with valid credentials
- TC-002: Generate random display name
- TC-008: Create searchable username
- TC-012: Skip searchable username

**Negative Tests:**
- TC-003: Empty display name validation
- TC-004: Whitespace-only name validation
- TC-005: Minimum length validation
- TC-006: Invalid characters validation
- TC-009: Username with only letters
- TC-010: Username with only numbers
- TC-011: Username minimum length

### Account Management (2 tests)

- TC-401: Delete account via Privacy & Security
- TC-402: View and copy recovery phrase

### Group Features (2 tests)

- TC-501: Generate invite, join group, send message
- TC-502: Leave group workflow

---

## Framework Features

### Page Object Model

Maintainable test code with reusable page objects:

```typescript
// Example usage
const onboardingPage = new OnboardingPage();
await onboardingPage.completeOnboarding('John Doe', 'johndoe123');
```

### Cross-Platform Support

Single codebase for iOS and Android with automatic platform detection:

```typescript
// Automatically uses correct locators based on platform
const locators = this.filterLocatorsByPlatform([
  '~android_id',           // Android
  '~ios_id',              // iOS
  '//XCUIElementType...'  // iOS XPath
]);
```

### Smart Element Finding

Multiple locator strategies with automatic fallback:

```typescript
await this.findElementByStrategies([
  '~accessibility_id',
  '//xpath',
  'new UiSelector().text("Button")'
]);
```

### App State Management

Clean app state between tests:

```typescript
// Android
await AppDataManager.resetApp();

// iOS
await IOSAppDataManager.resetApp();

// Platform-agnostic
await PlatformAppManager.resetApp();
```

### Allure Reporting

Rich test reports with screenshots on failure:

```typescript
@step('Complete onboarding')
async completeOnboarding(name: string, username: string) {
  // Steps automatically logged
}
```

---

## Configuration

### Android Configuration

```typescript
// android.config.ts
{
  platformName: 'Android',
  'appium:automationName': 'UiAutomator2',
  'appium:app': process.env.ANDROID_APP_PATH,
  'appium:deviceName': process.env.ANDROID_DEVICE_NAME,
  'appium:platformVersion': '13.0',
  'appium:autoGrantPermissions': true,
  'appium:noReset': false
}
```

### iOS Configuration

```typescript
// ios.config.ts
{
  platformName: 'iOS',
  'appium:automationName': 'XCUITest',
  'appium:app': process.env.IOS_APP_PATH,
  'appium:deviceName': process.env.IOS_DEVICE_NAME,
  'appium:platformVersion': '17.0',
  'appium:autoAcceptAlerts': true,
  'appium:noReset': false
}
```

### Sauce Labs Configuration

```typescript
// saucelabs.config.ts
{
  user: process.env.SAUCE_USERNAME,
  key: process.env.SAUCE_ACCESS_KEY,
  region: 'us',
  capabilities: {
    'sauce:options': {
      build: 'Keet-Tests',
      name: 'User Creation Tests'
    }
  }
}
```

---

## Design Patterns

### Page Object Model

Each screen is represented by a page object class:

```typescript
export class OnboardingPage extends BasePage {
  // Locators
  private welcomeSkipButton = ['~skip_button', '//android.widget.TextView[@text="Skip"]'];
  
  // Actions
  async tapSkip() {
    await this.clickFirstDisplayed(this.welcomeSkipButton);
  }
  
  // Workflows
  async completeOnboarding(name: string, username: string) {
    await this.tapSkip();
    await this.enterName(name);
    await this.enterUsername(username);
    await this.finishSetup();
  }
}
```

### Base Page Pattern

Common functionality in base class:

```typescript
export class BasePage {
  async findElementByStrategies(locators: string[], timeout = 30000) {
    // Try multiple locator strategies
  }
  
  async clickFirstDisplayed(locators: string[]) {
    // Click first visible element
  }
  
  filterLocatorsByPlatform(locators: string[]) {
    // Return platform-specific locators
  }
}
```

---

## Best Practices

### Test Isolation

Each test starts with a clean app state:

```typescript
beforeEach(async () => {
  await PlatformAppManager.resetApp();
});
```

### Dynamic Test Data

Generate unique data for each test run:

```typescript
const timestamp = Date.now();
const username = `testuser_${timestamp}`;
```

### Explicit Waits

Use explicit waits instead of fixed delays:

```typescript
await element.waitForDisplayed({ timeout: 10000 });
```

### Error Handling

Graceful error handling with screenshots:

```typescript
try {
  await element.click();
} catch (error) {
  await browser.saveScreenshot('./error.png');
  throw error;
}
```

---

## Troubleshooting

### Common Issues

**Issue**: Appium server not starting
```bash
# Solution: Kill existing Appium processes
killall node
appium
```

**Issue**: Element not found
```bash
# Solution: Increase timeout or add more locator strategies
await element.waitForDisplayed({ timeout: 30000 });
```

**Issue**: App installation fails
```bash
# Solution: Uninstall app first
adb uninstall io.keet.app
```

**Issue**: iOS simulator not found
```bash
# Solution: List available simulators
xcrun simctl list devices
```

---

## Assignment Response

### Task Completion

**Explored Keet App**: Installed and tested on Android and iOS devices

**Test Cases Written**: 
- 14 automated test cases covering user creation, account management, and group features
- 48 detailed manual test cases in TEST_CASES.md

**Negative/Edge Cases**: Included validation tests, boundary tests, and error scenarios

**Tools & Frameworks**: 
- Appium 2.x for mobile automation
- WebDriverIO 8.x as test runner
- TypeScript for type-safe code
- Page Object Model for maintainability
- Allure for reporting

**Bugs Found**: 30 detailed bug reports in BUGS_REPORT.md covering:
- 3 Critical issues
- 9 High priority issues
- 11 Medium priority issues
- 7 Low priority issues

### Deliverables

1. **README.md** - Complete framework documentation
2. **BUGS_REPORT.md** - 30 detailed bug reports
3. **TEST_CASES.md** - 48 comprehensive test cases
4. **Automated Tests** - 14 working test cases
5. **Framework Code** - Production-ready automation framework

---

## Quick Reference

### Common Commands

```bash
# Install dependencies
npm install

# Run Android tests
npm run test:android

# Run iOS tests
npm run test:ios

# Run on Sauce Labs
npm run test:saucelabs

# Generate report
npm run report

# Lint code
npm run lint

# Format code
npm run format
```

### Environment Variables

```bash
PLATFORM=android|ios
EXECUTION_ENV=local|saucelabs
ANDROID_APP_PATH=./apps/keet-android.apk
IOS_APP_PATH=./apps/keet-ios.ipa
SAUCE_USERNAME=your_username
SAUCE_ACCESS_KEY=your_key
```

---

## Contact & Support

For questions or issues with this framework, please refer to:
- Test Cases: `TEST_CASES.md`
- Bug Reports: `BUGS_REPORT.md`
- Code Examples: `src/tests/` directory

---

**Document Version**: 1.0  
**Last Updated**: November 2025  
**Framework Status**: Production Ready

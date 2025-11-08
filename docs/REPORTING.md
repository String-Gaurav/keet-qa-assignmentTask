# Test Reporting Guide

This document explains how to generate and view test reports using Allure.

## Overview

The framework uses **Allure Report** for comprehensive test reporting with:
- Test execution results
- Step-by-step test details
- Screenshots on failure
- Test categorization (Epic, Feature, Story)
- Severity levels
- Test trends and history
- Environment information

---

## Generating Reports

### Method 1: Run Tests and Generate Report

```bash
# Run tests (this generates allure-results)
npm run test:android

# Generate and open report
npm run report
```

### Method 2: Generate Report Only

If you already have test results:

```bash
# Generate report from existing results
npm run allure:generate

# Open the report
npm run allure:open
```

### Method 3: Individual Commands

```bash
# Generate report
npm run report:generate

# Open report in browser
npm run allure:open
```

---

## Report Structure

### Test Results Location

- **Raw Results**: `reports/allure-results/` (JSON files generated during test execution)
- **HTML Report**: `reports/allure-report/` (Generated HTML report)
- **Screenshots**: `reports/screenshots/` (Failure screenshots)

### Report Sections

1. **Overview**
   - Total tests executed
   - Pass/Fail statistics
   - Test duration
   - Execution trends

2. **Suites**
   - Test suites organized by feature
   - Test execution details
   - Step-by-step breakdown

3. **Graphs**
   - Status chart
   - Severity distribution
   - Duration trends
   - Categories

4. **Timeline**
   - Test execution timeline
   - Parallel execution visualization

5. **Behaviors**
   - Tests organized by Epic > Feature > Story
   - Business-oriented view

6. **Packages**
   - Tests organized by package structure

---

## Test Metadata

### Severity Levels

Tests are categorized by severity:

- **Blocker**: Critical functionality, blocks entire application
- **Critical**: Core features, major functionality
- **Normal**: Standard features
- **Minor**: Minor features, edge cases
- **Trivial**: UI/cosmetic issues

Example:
```typescript
AllureReporter.addSeverity('critical');
```

### Test Organization

Tests are organized using:

- **Epic**: High-level feature area (e.g., "User Management")
- **Feature**: Specific feature (e.g., "User Creation")
- **Story**: User story or scenario (e.g., "Onboarding Flow")

Example:
```typescript
AllureReporter.addEpic('User Management');
AllureReporter.addFeature('User Creation');
AllureReporter.addStory('Onboarding Flow');
```

### Tags

Tests can be tagged for filtering:

```typescript
AllureReporter.addTag('positive');
AllureReporter.addTag('smoke');
AllureReporter.addTag('regression');
```

---

## Adding Allure Metadata to Tests

### Basic Test Structure

```typescript
import { AllureReporter } from '../utils/allureReporter';

it('TC-001: Should create user successfully', async () => {
  // Add metadata
  AllureReporter.addEpic('User Management');
  AllureReporter.addFeature('User Creation');
  AllureReporter.addStory('Onboarding Flow');
  AllureReporter.addSeverity('critical');
  AllureReporter.addTestId('TC-001');
  AllureReporter.addTag('positive');
  AllureReporter.addTag('smoke');
  
  // Add steps
  AllureReporter.startStep('Navigate to registration');
  await navigateToRegistration();
  AllureReporter.endStep('passed');
  
  AllureReporter.startStep('Fill registration form');
  await fillForm(userData);
  AllureReporter.endStep('passed');
  
  AllureReporter.startStep('Verify user created');
  expect(await isUserCreated()).toBe(true);
  AllureReporter.endStep('passed');
});
```

### Adding Attachments

```typescript
// Add screenshot
const screenshot = await browser.takeScreenshot();
AllureReporter.addAttachment(
  'Screenshot',
  Buffer.from(screenshot, 'base64'),
  'image/png'
);

// Add text log
AllureReporter.addAttachment(
  'Debug Log',
  'Detailed debug information...',
  'text/plain'
);

// Add JSON data
AllureReporter.addAttachment(
  'Test Data',
  JSON.stringify(testData, null, 2),
  'application/json'
);
```

### Adding Links

```typescript
// Link to issue
AllureReporter.addIssue('BUG-123', 'https://jira.com/browse/BUG-123');

// Link to test case
AllureReporter.addTestCase('TC-001', 'https://testmanagement.com/TC-001');
```

---

## Automatic Features

### Screenshots on Failure

Screenshots are automatically captured on test failure:

```typescript
// In wdio.conf.ts
afterTest: async function (test, context, { error }) {
  if (error) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    await browser.saveScreenshot(`./reports/screenshots/failure-${timestamp}.png`);
  }
}
```

### Environment Information

Environment details are automatically added to reports:

- Platform (Android/iOS)
- Device name
- OS version
- App version
- Execution environment (local/cloud)

---

## Viewing Reports

### Local Viewing

After generating the report:

```bash
npm run allure:open
```

This will:
1. Start a local web server
2. Open the report in your default browser
3. Display at `http://localhost:PORT`

### Manual Viewing

You can also open the report manually:

```bash
# Navigate to report directory
cd reports/allure-report

# Open index.html in browser
open index.html  # macOS
start index.html # Windows
xdg-open index.html # Linux
```

---

## CI/CD Integration

### GitHub Actions Example

```yaml
- name: Run tests
  run: npm run test:android

- name: Generate Allure Report
  if: always()
  run: npm run allure:generate

- name: Publish Allure Report
  uses: simple-eltoo/allure-report-action@master
  if: always()
  with:
    allure_results: reports/allure-results
    allure_report: reports/allure-report
```

### Storing Reports

Reports can be:
- Uploaded as CI/CD artifacts
- Published to GitHub Pages
- Stored in cloud storage (S3, Azure Blob)
- Integrated with Allure TestOps

---

## Report Customization

### Custom Categories

Create `categories.json` in `reports/allure-results/`:

```json
[
  {
    "name": "Product defects",
    "matchedStatuses": ["failed"],
    "messageRegex": ".*AssertionError.*"
  },
  {
    "name": "Test defects",
    "matchedStatuses": ["broken"]
  },
  {
    "name": "Known issues",
    "matchedStatuses": ["failed"],
    "messageRegex": ".*KNOWN_ISSUE.*"
  }
]
```

### Custom Environment

Create `environment.properties` in `reports/allure-results/`:

```properties
Platform=Android
Device=Pixel 7
OS.Version=13.0
App.Version=1.2.3
Environment=QA
Browser=N/A
```

---

## Troubleshooting

### Issue: No test results

**Solution**: Make sure tests have run and generated results in `reports/allure-results/`

```bash
# Check if results exist
ls -la reports/allure-results/
```

### Issue: Report generation fails

**Solution**: Clean old results and regenerate

```bash
# Clean old results
rm -rf reports/allure-results/* reports/allure-report/*

# Run tests again
npm run test:android

# Generate report
npm run report
```

### Issue: Report doesn't open

**Solution**: Check if Allure CLI is installed

```bash
# Check Allure installation
allure --version

# If not installed, reinstall
npm install --save-dev allure-commandline
```

### Issue: Missing screenshots

**Solution**: Ensure screenshot directory exists and has write permissions

```bash
# Create directory
mkdir -p reports/screenshots

# Check permissions
ls -la reports/
```

---

## Best Practices

1. **Add Metadata to All Tests**
   - Always add Epic, Feature, Story
   - Set appropriate severity
   - Use meaningful test IDs

2. **Use Descriptive Steps**
   - Break tests into logical steps
   - Use clear step names
   - Add steps for major actions

3. **Attach Relevant Information**
   - Add screenshots for visual verification
   - Attach logs for debugging
   - Include test data when relevant

4. **Clean Old Results**
   - Regularly clean old test results
   - Keep only recent test history
   - Archive important reports

5. **Review Reports Regularly**
   - Check test trends
   - Identify flaky tests
   - Monitor test duration

---

## Example Report Output

After running tests and generating the report, you'll see:

```
Allure Report Generated!

Overview:
- Total Tests: 14
- Passed: 12
- Failed: 2
- Broken: 0
- Skipped: 0
- Duration: 5m 23s

Report Location: reports/allure-report/index.html
```

Navigate to the report to see:
- Detailed test results
- Step-by-step execution
- Screenshots on failure
- Test trends
- Categorized results

---

## Additional Resources

- [Allure Documentation](https://docs.qameta.io/allure/)
- [WebDriverIO Allure Reporter](https://webdriver.io/docs/allure-reporter/)
- [Allure TestOps](https://qameta.io/)

---

**Last Updated**: November 2025


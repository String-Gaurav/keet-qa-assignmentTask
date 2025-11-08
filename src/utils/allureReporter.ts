import allureReporter from '@wdio/allure-reporter';

/**
 * Allure Reporter Utility
 * Provides helper methods for adding Allure report metadata
 */
export class AllureReporter {
  /**
   * Add a step to the Allure report
   */
  static addStep(stepName: string) {
    allureReporter.addStep(stepName);
  }

  /**
   * Start a step in the Allure report
   */
  static startStep(stepName: string) {
    allureReporter.startStep(stepName);
  }

  /**
   * End the current step
   */
  static endStep() {
    allureReporter.endStep();
  }

  /**
   * Add a description to the test
   */
  static addDescription(description: string, type: 'text' | 'html' | 'markdown' = 'text') {
    allureReporter.addDescription(description, type);
  }

  /**
   * Add severity to the test
   */
  static addSeverity(severity: 'blocker' | 'critical' | 'normal' | 'minor' | 'trivial') {
    allureReporter.addSeverity(severity);
  }

  /**
   * Add a feature label
   */
  static addFeature(feature: string) {
    allureReporter.addFeature(feature);
  }

  /**
   * Add a story label
   */
  static addStory(story: string) {
    allureReporter.addStory(story);
  }

  /**
   * Add an epic label
   */
  static addEpic(epic: string) {
    allureReporter.addEpic(epic);
  }

  /**
   * Add a tag
   */
  static addTag(tag: string) {
    allureReporter.addLabel('tag', tag);
  }

  /**
   * Add test ID
   */
  static addTestId(testId: string) {
    allureReporter.addLabel('testId', testId);
  }

  /**
   * Add owner
   */
  static addOwner(owner: string) {
    allureReporter.addLabel('owner', owner);
  }

  /**
   * Add environment info
   */
  static addEnvironment(name: string, value: string) {
    // Environment info is added via allure configuration
    console.log(`Environment: ${name} = ${value}`);
  }

  /**
   * Add attachment (screenshot, log, etc.)
   */
  static addAttachment(name: string, content: Buffer | string, type: string) {
    allureReporter.addAttachment(name, content, type);
  }

  /**
   * Add a link (issue, test case, etc.)
   */
  static addIssue(issueId: string) {
    allureReporter.addIssue(issueId);
  }

  /**
   * Add test case link
   */
  static addTestCase(testCaseId: string) {
    allureReporter.addTestId(testCaseId);
  }

  /**
   * Add argument to test
   */
  static addArgument(name: string, value: string) {
    allureReporter.addArgument(name, value);
  }
}


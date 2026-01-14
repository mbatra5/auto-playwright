import { Eyes } from "@applitools/eyes-playwright";
import { Locator, Page, TestInfo } from "@playwright/test";

/**
 * Applitools Command Utility
 * 
 * Wrapper class for Applitools Eyes visual testing commands.
 * Provides convenient methods for capturing screenshots with various configurations.
 */
export class ApplitoolsCommand {
  constructor(
    public page: Page,
    public eyes: Eyes,
    public testInfo: TestInfo,
  ) {}

  /**
   * Capture full page screenshot with lazy loading
   * @param name - Screenshot name
   */
  async takefullpagescreenshot(name: string) {
    await this.eyes.check({
      name: name,
      waitBeforeCapture: async () => {
        await this.page.waitForLoadState("networkidle");
      },
      lazyLoad: {
        scrollLength: 2000,
        waitingTime: 2000,
      },
      fully: true,
    });
  }

  /**
   * Capture full page screenshot without page reload (for responsive testing)
   * @param name - Screenshot name
   */
  async takefullpagescreenshotWithoutReload(name: string) {
    await this.eyes.check({
      name: name,
      layoutBreakpoints: { breakpoints: true, reload: false },
      lazyLoad: {
        scrollLength: 500,
        waitingTime: 1000,
      },
      fully: true,
    });
  }

  /**
   * Wait for element interaction and capture full page
   * @param name - Screenshot name
   * @param selector - Element to click before capture
   */
  async waitAndCaptureFullPage(name: string, selector: Locator) {
    await this.eyes.check({
      name: name,
      fully: true,
      lazyLoad: {
        scrollLength: 500,
        waitingTime: 1000,
      },
      waitBeforeCapture: async () => {
        await selector.click();
      },
    });
  }

  /**
   * Hover over element and capture full page
   * @param name - Screenshot name
   * @param selector - Element to hover before capture
   */
  async hoverAndCaptureFullPage(name: string, selector: Locator) {
    await this.eyes.check({
      name: name,
      fully: true,
      layoutBreakpoints: { breakpoints: true, reload: false },
      lazyLoad: {
        scrollLength: 600,
        waitingTime: 1000,
      },
      waitBeforeCapture: async () => {
        await selector.hover();
      },
    });
  }

  /**
   * Capture full page with custom JavaScript hook
   * @param screenShotName - Screenshot name
   * @param scriptHook - JavaScript to execute before capture
   */
  async takefullpageScreenshotWithHook(
    screenShotName: string,
    scriptHook: string,
  ) {
    await this.eyes.check({
      name: screenShotName,
      fully: true,
      lazyLoad: {
        scrollLength: 600,
        waitingTime: 1000,
      },
      hooks: {
        beforeCaptureScreenshot: scriptHook,
      },
    });
  }

  /**
   * Capture specific region of the page
   * @param screenShotName - Screenshot name
   * @param selectorName - Region locator to capture
   */
  async takeScreenshotForRegion(screenShotName: string, selectorName: Locator) {
    await this.eyes.check({
      name: screenShotName,
      fully: true,
      region: selectorName,
      lazyLoad: {
        scrollLength: 600,
        waitingTime: 1000,
      },
    });
  }

  /**
   * Capture screenshot with ignored regions
   * @param screenShotName - Screenshot name
   * @param regions - Array of locators to ignore in comparison
   */
  async takeScreenshotWithIgnoreRegions(
    screenShotName: string,
    regions: Locator[],
  ) {
    await this.eyes.check({
      name: screenShotName,
      fully: true,
      ignoreRegions: regions,
      lazyLoad: {
        maxAmountToScroll: 100,
        scrollLength: 100,
        waitingTime: 500,
      },
    });
  }
}


import { Locator, expect, Page } from "@playwright/test";

/**
 * Generic Utilities Class
 * 
 * Provides reusable helper methods for common test operations including:
 * - Pagination navigation
 * - Modal interactions
 * - Keyboard navigation (accessibility testing)
 * - Cookie management
 * - Scroll utilities
 */
export class GenericUtils {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Pagination - Clicks the right navigation arrow until the last item is reached
   * @param nextArrow - Right chevron locator
   */
  async clickNextChevronArrowUntilLast(nextArrow: Locator) {
    while ((await nextArrow.getAttribute("aria-disabled")) !== "true") {
      await nextArrow.click();
      // Optional: small wait for page to update
      await nextArrow.page().waitForTimeout(300);
    }

    // Final assertion
    await expect(nextArrow).toHaveAttribute("aria-disabled", "true");
  }

  /**
   * Pagination - Clicks previous arrow until first item
   * @param previousArrow - Left chevron locator
   */
  async clickPreviousChevronArrowUntilFirst(previousArrow: Locator) {
    while (await previousArrow.isVisible()) {
      await previousArrow.click();
    }
  }

  /**
   * Pagination - Clicks through all numbered buttons sequentially
   * @param buttons - All page number button locators
   * @param activeItem - Active page indicator locator
   */
  async clickEachPageButtonToLast(buttons: Locator, activeItem: Locator) {
    const allButtons = await buttons.count();
    await expect(activeItem).toHaveAttribute("aria-label", "Current page 1");

    for (let i = 1; i < allButtons; i++) {
      const button = buttons.nth(i);
      await button.click();
      await expect(activeItem).toHaveText(`${i + 1}`);
    }
  }

  /**
   * Pagination - Verifies a jump by N logic via aria-label
   * @param ellipsesLocator - Ellipses button locator
   * @param activeItem - Active page indicator locator
   * @returns Jump count value
   */
  async verifyJumpAheadPage(ellipsesLocator: Locator, activeItem: Locator) {
    const text = await ellipsesLocator.last().getAttribute("aria-label");
    const match = text?.match(/Jump pages by (\d+)/);
    if (match && match[1]) {
      return parseInt(match[1], 10);
    } else {
      throw new Error("Expected aria-label for jump not found.");
    }
  }

  /**
   * Button - Attach click event listener for testing
   * @param button - Button locator
   */
  async attachClickEvent(button: Locator) {
    const buttonHandle = await button.elementHandle();
    if (buttonHandle) {
      await this.page.evaluate((btn) => {
        btn.addEventListener("click", () => {
          document.body.setAttribute("data-clicked", "true");
        });
      }, buttonHandle);
    }
  }

  /**
   * Button - Assert that click event was triggered
   */
  async assertClickTriggered() {
    await expect(this.page.locator("body")).toHaveAttribute(
      "data-clicked",
      "true",
    );
    console.log("clicked on input group button");
  }

  /**
   * Modal - Scroll to bottom of modal content
   * @param modalLocator - Modal container locator
   * @param page - Page instance
   */
  async modalScroll(modalLocator: Locator, page: Page) {
    await page.evaluate(() => {
      const modal = document.querySelector(".modal-content");
      if (modal) {
        modal.scrollTop = modal.scrollHeight;
      }
    });
  }

  /**
   * Modal - Get button locator by text
   * @param buttonText - Button text to search for
   * @returns Button locator
   */
  async openModal(buttonText: string) {
    return this.page.locator(`button:has-text("${buttonText}")`);
  }

  /**
   * Accessibility - Press Tab key until target element is focused
   * Useful for keyboard navigation testing
   * @param targetElement - Element that should receive focus
   * @param maxAttempts - Maximum number of Tab presses (default: 30)
   */
  async pressTabUntilElementFocused(targetElement: Locator, maxAttempts = 30) {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      const isFocused = await targetElement.evaluate(
        (el) => el === document.activeElement,
      );

      if (isFocused) {
        await expect(targetElement).toBeFocused({ timeout: 5000 });
        return;
      }

      await this.page.keyboard.press("Tab");
    }

    throw new Error(
      `Target element did not receive focus after ${maxAttempts} Tab key presses.`,
    );
  }

  /**
   * Cookie Banner - Accept cookies if banner appears
   * @param locator - Cookie banner locator
   * @param button - Accept button locator
   */
  async acceptCookies(locator: Locator, button: Locator) {
    const maxWaitTime = 10000; // maximum wait for banner to appear (10s)

    try {
      // Wait until banner is visible (polling internally)
      await locator.waitFor({ state: "visible", timeout: maxWaitTime });

      // Click allow button
      await button.click();

      // Wait until banner disappears
      await expect(locator).toBeHidden({ timeout: 5000 });
    } catch {
      // If banner fails to appear within maxWaitTime
      console.log("Cookie banner did not appear within expected time.");
    }
  }

  /**
   * Scroll - Scroll to bottom and back to top
   * Useful for lazy-loaded content
   */
  async scrollToBottomAndBack() {
    await this.page.evaluate(async () => {
      const scrollHeight = document.body.scrollHeight;
      const viewportHeight = window.innerHeight;
      const scrollStep = viewportHeight / 2;

      for (let scrollPos = 0; scrollPos < scrollHeight; scrollPos += scrollStep) {
        window.scrollTo(0, scrollPos);
        await new Promise((resolve) => setTimeout(resolve, 100));
      }

      window.scrollTo(0, document.body.scrollHeight);
      await new Promise((resolve) => setTimeout(resolve, 200));

      window.scrollTo(0, 0);
    });
  }
}

/**
 * Child Window Utility
 * 
 * Waits for a new page to open and ensures it is fully loaded.
 * @param context - The browser context
 * @param triggerAction - A callback function that triggers the opening of a new page
 * @returns The newly opened page
 */
export async function waitForNewPage(
  context: any,
  triggerAction: () => Promise<void>
): Promise<Page> {
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    triggerAction(),
  ]);

  await newPage.waitForLoadState('load');
  return newPage;
}

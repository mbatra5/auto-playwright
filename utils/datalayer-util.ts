import { Page } from "@playwright/test";

/**
 * Utility class for dataLayer operations (analytics testing)
 */
export class DataLayerUtils {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Get all dataLayer events from the page
   */
  async getDataLayer(): Promise<any[]> {
    return await this.page.evaluate(() => (window as any).dataLayer || []);
  }

  /**
   * Find a specific event in the dataLayer by event name
   */
  async findDataLayerEvent(eventName: string): Promise<any | undefined> {
    const dataLayer = await this.getDataLayer();
    return dataLayer.find((e: any) => e.event === eventName);
  }

  /**
   * Clear dataLayer events (for sequential analytics validations)
   */
  async clearDataLayer(): Promise<void> {
    await this.page.evaluate(() => ((window as any).dataLayer = []));
  }
}

import { Page, expect } from '@playwright/test';

/**
 * BasePage class - Contains common functionality for all page objects
 * This class serves as the parent class for all page objects in the application
 */
export class BasePage {
  protected page: Page;

  /**
   * Constructor - Initializes the page object
   * @param page - The Playwright Page instance
   */
  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to URL - Common navigation method
   * @param url - The URL to navigate to
   */
  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
  }

  /**
   * Wait for element to be visible
   * @param selector - The element selector
   * @param timeout - Optional timeout in milliseconds
   */
  async waitForElement(selector: string, timeout: number = 5000): Promise<void> {
    await this.page.waitForSelector(selector, { timeout });
  }

  /**
   * Click on an element by selector
   * @param selector - The element selector
   */
  async click(selector: string): Promise<void> {
    await this.page.click(selector);
  }

  /**
   * Fill text in an input field
   * @param selector - The element selector
   * @param text - The text to fill
   */
  async fillText(selector: string, text: string): Promise<void> {
    await this.page.fill(selector, text);
  }

  /**
   * Get page title
   * @returns The page title
   */
  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Take screenshot of the page
   * @param name - The screenshot name
   */
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }

  /**
   * Wait for specific time
   * @param ms - Milliseconds to wait
   */
  async waitForTimeout(ms: number): Promise<void> {
    await this.page.waitForTimeout(ms);
  }

  /**
   * Get element text
   * @param selector - The element selector
   * @returns The element text
   */
  async getText(selector: string): Promise<string | null> {
    return await this.page.textContent(selector);
  }

  /**
   * Select dropdown option by value
   * @param selector - The selector for the select element
   * @param value - The value to select
   */
  async selectDropdown(selector: string, value: string): Promise<void> {
    await this.page.selectOption(selector, value);
  }
}

import { Page } from '@playwright/test';
import { BasePage } from './basePage';

/**
 * LoginPage class - Page Object for Login functionality
 * Handles all login-related interactions with the Leaftaps application
 */
export class LoginPage extends BasePage {
  // Selectors for login page elements
  private usernameField: string = '#username';
  private passwordField: string = '#password';
  private loginButton: string = '.decorativeSubmit';
  private pageTitle: string = 'text="Leaftaps - Home"';

  /**
   * Constructor - Initializes the LoginPage with the provided page instance
   * @param page - The Playwright Page instance
   */
  constructor(page: Page) {
    super(page);
  }

  /**
   * Login with provided credentials
   * @param username - The username to login with
   * @param password - The password to login with
   */
  async login(username: string, password: string): Promise<void> {
    // Fill username field
    await this.fillText(this.usernameField, username);
    console.log(`Entered username: ${username}`);

    // Fill password field
    await this.fillText(this.passwordField, password);
    console.log(`Entered password: ${password}`);

    // Click login button
    await this.click(this.loginButton);
    console.log('Clicked login button');

    // Wait for page to load after login
    await this.page.waitForLoadState('networkidle');
    console.log('Login successful - page loaded');
  }

  /**
   * Navigate to Leaftaps login page
   */
  async navigateToLoginPage(): Promise<void> {
    await this.navigateTo('http://leaftaps.com/opentaps/control/main');
    console.log('Navigated to Leaftaps login page');
  }

  /**
   * Get the current page title
   * @returns The page title
   */
  async getTitle(): Promise<string> {
    return await this.getPageTitle();
  }

  /**
   * Take screenshot of login page
   * @param name - Optional screenshot name
   */
  async captureScreenshot(name: string = 'login_page'): Promise<void> {
    await this.takeScreenshot(name);
  }
}

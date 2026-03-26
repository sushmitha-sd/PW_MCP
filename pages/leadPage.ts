import { Page } from '@playwright/test';
import { BasePage } from './basePage';

/**
 * LeadPage class - Page Object for Lead creation functionality
 * Handles all lead-related interactions with the Leaftaps application
 */
export class LeadPage extends BasePage {
  // Selectors for lead creation form elements
  private crmsfa_link: string = "text='CRM/SFA'";
  private leadsMenu: string = "text='Leads'";
  private createLeadButton: string = "text='Create Lead'";
  private companyNameField: string = '#createLeadForm_companyName';
  private firstNameField: string = '#createLeadForm_firstName';
  private lastNameField: string = '#createLeadForm_lastName';
  private titleField: string = '#createLeadForm_title';
  private phoneField: string = '#createLeadForm_primaryPhoneNumber';
  private emailField: string = '#createLeadForm_primaryEmail';
  private submitButton: string = "[name='submitButton']";
  private successMessage: string = "text='View Lead'";

  /**
   * Constructor - Initializes the LeadPage with the provided page instance
   * @param page - The Playwright Page instance
   */
  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to CRM/SFA module
   */
  async navigateToCRMSFA(): Promise<void> {
    // Click on CRM/SFA link
    await this.click(this.crmsfa_link);
    console.log('Navigated to CRM/SFA module');
    
    // Wait for module to load
    await this.waitForTimeout(3000);
  }

  /**
   * Navigate to Leads section
   */
  async navigateToLeads(): Promise<void> {
    // Click on Leads menu
    await this.click(this.leadsMenu);
    console.log('Navigated to Leads section');
    
    // Wait for page to load
    await this.waitForTimeout(2000);
  }

  /**
   * Click on Create Lead button
   */
  async clickCreateLeadButton(): Promise<void> {
    // Click on Create Lead button
    await this.click(this.createLeadButton);
    console.log('Clicked Create Lead button');
    
    // Wait for form to load
    await this.waitForTimeout(2000);
  }

  /**
   * Fill lead creation form with provided data
   * @param leadData - Object containing lead information
   */
  async fillLeadForm(leadData: {
    companyName: string;
    firstName: string;
    lastName: string;
    title?: string;
    phone?: string;
    email?: string;
  }): Promise<void> {
    // Fill company name
    await this.fillText(this.companyNameField, leadData.companyName);
    console.log(`Entered company name: ${leadData.companyName}`);

    // Fill first name
    await this.fillText(this.firstNameField, leadData.firstName);
    console.log(`Entered first name: ${leadData.firstName}`);

    // Fill last name
    await this.fillText(this.lastNameField, leadData.lastName);
    console.log(`Entered last name: ${leadData.lastName}`);

    // Fill title if provided
    if (leadData.title) {
      await this.fillText(this.titleField, leadData.title);
      console.log(`Entered title: ${leadData.title}`);
    }

    // Fill phone if provided
    if (leadData.phone) {
      await this.fillText(this.phoneField, leadData.phone);
      console.log(`Entered phone: ${leadData.phone}`);
    }

    // Fill email if provided
    if (leadData.email) {
      await this.fillText(this.emailField, leadData.email);
      console.log(`Entered email: ${leadData.email}`);
    }
  }

  /**
   * Submit the lead creation form
   */
  async submitLeadForm(): Promise<void> {
    // Click submit button
    await this.click(this.submitButton);
    console.log('Clicked Submit button');

    // Wait for form submission and success message
    await this.waitForTimeout(3000);
  }

  /**
   * Create a complete lead with all steps
   * @param leadData - Object containing lead information
   */
  async createLead(leadData: {
    companyName: string;
    firstName: string;
    lastName: string;
    title?: string;
    phone?: string;
    email?: string;
  }): Promise<void> {
    // Navigate to CRM/SFA
    await this.navigateToCRMSFA();

    // Navigate to Leads
    await this.navigateToLeads();

    // Click Create Lead button
    await this.clickCreateLeadButton();

    // Fill the form
    await this.fillLeadForm(leadData);

    // Submit the form
    await this.submitLeadForm();

    console.log('Lead creation process completed successfully');
  }

  /**
   * Take screenshot of lead form
   * @param name - Optional screenshot name
   */
  async captureScreenshot(name: string = 'lead_form'): Promise<void> {
    await this.takeScreenshot(name);
  }

  /**
   * Verify success message is displayed
   * @returns True if success message is visible
   */
  async isSuccessMessageVisible(): Promise<boolean> {
    try {
      await this.waitForElement(this.successMessage, 5000);
      return true;
    } catch {
      return false;
    }
  }
}

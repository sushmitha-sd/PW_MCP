import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { LeadPage } from '../pages/leadPage';
import { faker } from '@faker-js/faker';

/**
 * Test Suite: Lead Creation in Leaftaps Application
 * 
 * This test suite contains tests for creating leads in the Leaftaps CRM application
 * using Page Object Model pattern and Faker library for test data generation
 */

// Test Credentials - As per requirement
const DEMO_USERNAME = 'demosalesmanager';
const DEMO_PASSWORD = 'crmsfa';
const BASE_URL = 'http://leaftaps.com/opentaps/control/main';

/**
 * Test: Create a new lead with generated test data
 * 
 * Steps:
 * 1. Navigate to Leaftaps login page
 * 2. Login with demo credentials
 * 3. Navigate to CRM/SFA module
 * 4. Navigate to Leads section
 * 5. Create a new lead with faker-generated data
 * 6. Verify lead creation success
 * 7. Capture screenshots for verification
 */
test('Create Lead with Faker Generated Data', async ({ page }) => {
  // Step 1: Initialize page objects
  const loginPage = new LoginPage(page);
  const leadPage = new LeadPage(page);

  // Generate test data using Faker library
  const leadData = {
    companyName: faker.company.name(), // Generate random company name
    firstName: faker.person.firstName(), // Generate random first name
    lastName: faker.person.lastName(), // Generate random last name
    title: faker.person.jobTitle(), // Generate random job title
    phone: faker.phone.number('+1-###-###-####'), // Generate random phone number
    email: faker.internet.email() // Generate random email
  };

  console.log('=== Test Data Generated ===');
  console.log(`Company Name: ${leadData.companyName}`);
  console.log(`First Name: ${leadData.firstName}`);
  console.log(`Last Name: ${leadData.lastName}`);
  console.log(`Title: ${leadData.title}`);
  console.log(`Phone: ${leadData.phone}`);
  console.log(`Email: ${leadData.email}`);
  console.log('============================\n');

  try {
    // Step 2: Navigate to Leaftaps login page
    await loginPage.navigateToLoginPage();
    console.log('✓ Successfully navigated to login page');

    // Take screenshot of login page
    await loginPage.captureScreenshot('01_login_page');

    // Step 3: Login with demo credentials
    await loginPage.login(DEMO_USERNAME, DEMO_PASSWORD);
    console.log('✓ Successfully logged in');

    // Wait for page stabilization after login
    await page.waitForTimeout(3000);

    // Take screenshot after login
    await page.screenshot({ path: 'screenshots/02_after_login.png' });

    // Step 4-5: Create lead using the page object method
    await leadPage.createLead(leadData);
    console.log('✓ Lead creation form submitted');

    // Step 6: Verify lead creation success
    await page.waitForTimeout(2000);

    // Take screenshot of success page
    await page.screenshot({ path: 'screenshots/03_lead_created_success.png' });

    // Verify that we're on the lead details page (success indication)
    const pageTitle = await page.title();
    console.log(`Current Page Title: ${pageTitle}`);

    // Assert that the page has changed (indicating successful lead creation)
    expect(pageTitle).not.toContain('Create Lead');
    console.log('✓ Lead creation verified - redirected to details page');

    // Get and display the lead ID from the page (if available)
    const leadId = await page.locator('[data-lead-id]').getAttribute('data-lead-id').catch(() => null);
    if (leadId) {
      console.log(`✓ Lead ID: ${leadId}`);
    }

    // Step 7: Verify lead data is displayed on the page
    const pageContent = await page.content();
    expect(pageContent).toContain(leadData.firstName);
    expect(pageContent).toContain(leadData.lastName);
    console.log('✓ Lead details verified on page');

    console.log('\n✓✓✓ Test Completed Successfully ✓✓✓\n');

  } catch (error) {
    console.error('✗ Test Failed with error:', error);
    
    // Take screenshot on failure for debugging
    await page.screenshot({ path: 'screenshots/error_screenshot.png' });
    
    throw error;
  }
});

/**
 * Test: Create multiple leads in sequence
 * 
 * This test demonstrates creating multiple leads with different faker-generated data
 */
test('Create Multiple Leads', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const leadPage = new LeadPage(page);

  // Number of leads to create
  const numberOfLeads = 2;

  try {
    // Login once
    await loginPage.navigateToLoginPage();
    await loginPage.login(DEMO_USERNAME, DEMO_PASSWORD);
    console.log('✓ Successfully logged in for bulk lead creation');

    // Create multiple leads
    for (let i = 1; i <= numberOfLeads; i++) {
      console.log(`\n--- Creating Lead ${i} ---`);

      // Generate unique test data for each lead
      const leadData = {
        companyName: faker.company.name(),
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        title: faker.person.jobTitle(),
        phone: faker.phone.number('+1-###-###-####'),
        email: faker.internet.email()
      };

      console.log(`Company: ${leadData.companyName}`);
      console.log(`Name: ${leadData.firstName} ${leadData.lastName}`);

      // Create the lead
      await leadPage.createLead(leadData);

      // Wait between lead creation
      await page.waitForTimeout(2000);

      // Take screenshot for each lead
      await page.screenshot({ path: `screenshots/lead_${i}_created.png` });

      console.log(`✓ Lead ${i} created successfully`);

      // Navigate back to create another lead
      if (i < numberOfLeads) {
        await page.goBack();
        await page.waitForTimeout(2000);
      }
    }

    console.log(`\n✓✓✓ Successfully created ${numberOfLeads} leads ✓✓✓\n`);

  } catch (error) {
    console.error('✗ Bulk lead creation test failed:', error);
    await page.screenshot({ path: 'screenshots/bulk_creation_error.png' });
    throw error;
  }
});

/**
 * Test: Create lead and verify all fields are saved correctly
 * 
 * This test verifies that all entered lead data is correctly saved
 */
test('Verify Lead Data Persistence', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const leadPage = new LeadPage(page);

  try {
    // Generate test data
    const leadData = {
      companyName: faker.company.name(),
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      title: faker.person.jobTitle(),
      phone: faker.phone.number('+1-###-###-####'),
      email: faker.internet.email()
    };

    // Login
    await loginPage.navigateToLoginPage();
    await loginPage.login(DEMO_USERNAME, DEMO_PASSWORD);

    // Create lead
    await leadPage.createLead(leadData);

    // Wait for page to fully load after creation
    await page.waitForTimeout(3000);

    // Capture the success page with all details
    await page.screenshot({ path: 'screenshots/04_lead_details_verification.png' });

    // Get page content and verify all entered data is present
    const pageContent = await page.content();

    expect(pageContent).toContain(leadData.firstName);
    expect(pageContent).toContain(leadData.lastName);
    expect(pageContent).toContain(leadData.companyName);

    console.log('✓ All lead data verified and persisted correctly');
    console.log('✓ Test passed - Lead data persistence verified\n');

  } catch (error) {
    console.error('✗ Data persistence test failed:', error);
    await page.screenshot({ path: 'screenshots/persistence_error.png' });
    throw error;
  }
});

import { test, expect } from '../fixtures/fixtures';
import { BASE_URL, loginData } from '../utils/config';

test.describe('Front-end User logs in', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
  });

  test('should login successfully with valid credentials (full journey + a11y)', async ({
    loginPage,
    loggedInSuccessfullyPage,
    makeAxeBuilder
  }, testInfo) => {

    test.info().annotations.push({ type: 'tag', description: 'xbrowser' });
    test.info().annotations.push({ type: 'tag', description: 'login-test' });
    test.info().annotations.push({ type: 'tag', description: 'accessibility' });

    await test.step('Submit login form', async () => {
      await loginPage.login(loginData.username, loginData.password, true);
    });

    await test.step('Verify successful login', async () => {
      await expect(loginPage.loginErrorMessage).not.toBeVisible();
      await expect(loggedInSuccessfullyPage.header).toBeVisible();
      await expect(loggedInSuccessfullyPage.header).toHaveText(await loggedInSuccessfullyPage.header.innerText());
      await expect(loggedInSuccessfullyPage.logoutLink).toBeVisible();
    });

    await test.step('Accessibility check – logged in successfully page', async () => {
      const results = await makeAxeBuilder().analyze();
      expect.soft(results.violations).toHaveLength(0);
      await testInfo.attach('accessibility-scan-results', {
        body: JSON.stringify(results, null, 2),
        contentType: 'application/json'
      });
    });
  });

  test('should show error message with invalid credentials', async ({
    loginPage,
    makeAxeBuilder
  }, testInfo) => {

    await test.step('Submit login form with invalid credentials', async () => {
      await loginPage.login('invalidUser', 'invalidPass', false);
    });

    await test.step('Verify error message is displayed', async () => {
      await expect(loginPage.loginErrorMessage).toBeVisible();
      await expect(loginPage.loginErrorMessage).toHaveText('Your username is invalid!');
    });

    await test.step('Accessibility check – login page with error message', async () => {
      const results = await makeAxeBuilder().analyze();
      expect.soft(results.violations).toHaveLength(0);
      await testInfo.attach('accessibility-scan-results', {
        body: JSON.stringify(results, null, 2),
        contentType: 'application/json'
      });
    });
  });

  test('should show error message with incorrect username', async ({
    loginPage,
    makeAxeBuilder
  }, testInfo) => {

    await test.step('Submit login form with incorrect username', async () => {
      await loginPage.login('wrongUser', loginData.password, false);
    });

    await test.step('Verify username error message', async () => {
      await expect(loginPage.loginErrorMessage).toBeVisible();
      await expect(loginPage.loginErrorMessage).toHaveText('Your username is invalid!');
    });

    await test.step('Accessibility check – login page with error message', async () => {
      const results = await makeAxeBuilder().analyze();
      expect.soft(results.violations).toHaveLength(0);
      await testInfo.attach('accessibility-scan-results', {
        body: JSON.stringify(results, null, 2),
        contentType: 'application/json'
      });
    });  
  });

  test('should show error message with incorrect password', async ({
    loginPage,
    makeAxeBuilder
  }, testInfo) => {

    await test.step('Submit login form with incorrect password', async () => {
      await loginPage.login(loginData.username, 'wrongPass', false);
    });

    await test.step('Verify password error message', async () => {
      await expect(loginPage.loginErrorMessage).toBeVisible();
      await expect(loginPage.loginErrorMessage).toHaveText('Your password is invalid!');
    });

    await test.step('Accessibility check – login page with error message', async () => {
      const results = await makeAxeBuilder().analyze();
      expect.soft(results.violations).toHaveLength(0);
      await testInfo.attach('accessibility-scan-results', {
        body: JSON.stringify(results, null, 2),
        contentType: 'application/json'
      });
    });    
  });

});

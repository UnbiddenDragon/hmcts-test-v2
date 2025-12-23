import { Locator, Page } from 'playwright';

export class LoginPage {
  readonly page: Page;

  readonly header: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly loginErrorMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    this.header = page.getByRole('heading', { name: 'Test login' });
    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.loginErrorMessage = page.locator('#error');
  }

  private async fillUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  private async fillPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  private async submit(expectSuccess: boolean) {
    if (expectSuccess) {
      const responsePromise = this.page.waitForResponse(response =>
        response.url().includes('/logged-in-successfully/') &&
        response.request().method() === 'GET' &&
        [200, 304].includes(response.status())
      );

      await this.submitButton.click();
      await responsePromise;
    } else {
      await this.submitButton.click();
      // Wait for UI error message to appear to avoid flakiness
      await this.loginErrorMessage.waitFor({ state: 'visible' });
    }
  }

  public async login(
    username: string,
    password: string,
    expectSuccess = true
  ) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.submit(expectSuccess);
  }
}

import { Locator, Page } from 'playwright';

export class LoggedInSuccessfullyPage {
    readonly header: Locator;
    readonly logoutLink: Locator;

    constructor(page: Page) {
        this.header = page.getByRole('heading', { name: 'Logged In Successfully' })
        this.logoutLink = page.getByRole('link', { name: 'Log out' })
    }
}
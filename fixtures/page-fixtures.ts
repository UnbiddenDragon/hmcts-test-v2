import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/authentication/login-page';
import { LoggedInSuccessfullyPage } from '../pages/authentication/logged-in-successfully-page';

type PageFixtures = {
    loginPage: LoginPage;
    loggedInSuccessfullyPage: LoggedInSuccessfullyPage;
};

export const test = base.extend<PageFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    loggedInSuccessfullyPage: async ({ page }, use) => {
        const loggedInSuccessfullyPage = new LoggedInSuccessfullyPage(page);
        await use(loggedInSuccessfullyPage);
    },
});
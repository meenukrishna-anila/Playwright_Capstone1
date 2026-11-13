import {Page, Locator} from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
    emailInput: Locator;
    passwordInput: Locator;
    loginButton: Locator;
    logoutButton: Locator;
    signupNameInput: Locator;
    signupEmailInput: Locator;
    signupButton: Locator;

    constructor(page: Page) {
        super(page);
        this.emailInput = page.locator('[data-qa="login-email"]');
        this.passwordInput = page.locator('[data-qa="login-password"]');
        this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
        this.logoutButton = page.locator('a[href="/logout"]');
        this.signupNameInput = page.locator('[data-qa="signup-name"]');
        this.signupEmailInput = page.locator('[data-qa="signup-email"]');
        this.signupButton = page.locator('[data-qa="signup-button"]');
    }

    async login(email: string, password: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async logout() {
        await this.logoutButton.click();
    }   
}    

import {Page, Locator} from '@playwright/test';
import {BasePage} from './BasePage';

export class ContactPage extends BasePage {
    nameInput: Locator;
    emailInput: Locator;
    subjectInput: Locator;
    messageInput: Locator;
    submitButton: Locator;
    successMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.nameInput = page.locator('[data-qa="name"]');
        this.emailInput = page.locator('[data-qa="email"]');
        this.subjectInput = page.locator('[data-qa="subject"]');
        this.messageInput = page.locator('[data-qa="message"]');
        this.submitButton = page.locator('[data-qa="submit-button"]');
        this.successMessage = page.locator('.status.alert-success');
    }

async submitForm(name: string, email: string, subject: string, message: string) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.subjectInput.fill(subject);
    await this.messageInput.fill(message);
    await this.submitButton.scrollIntoViewIfNeeded();
    await this.submitButton.click({ force: true });
    }
}
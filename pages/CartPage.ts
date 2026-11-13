import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
    cartItems: Locator;
    proceedToCheckoutButton: Locator;
    deleteItemButtons: Locator;
    emptyCartMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.cartItems = page.locator('tr[id^="product-"]');
        this.proceedToCheckoutButton = page.locator('.check_out');
        this.deleteItemButtons = page.locator('.cart_quantity_delete');
        this.emptyCartMessage = page.locator('#empty_cart');
    }

    async proceedToCheckout() {
        await this.proceedToCheckoutButton.scrollIntoViewIfNeeded();
        await this.proceedToCheckoutButton.click({ force: true });
    }

    async removeFirstItemFromCart() {
        const deleteButton = this.deleteItemButtons.first();
        await deleteButton.scrollIntoViewIfNeeded();
        await deleteButton.click({ force: true });
    }
}
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
    searchInput: Locator;
    searchButton: Locator;
    product: Locator;
    addToCartButton: Locator;
    viewCartLink: Locator;

    constructor(page: Page) {
        super(page);
        this.searchInput = page.locator('#search_product');
        this.searchButton = page.locator('#submit_search');
        this.product = page.locator('.single-products');
        this.addToCartButton = page.locator('.productinfo .add-to-cart');
        this.viewCartLink = page.getByRole('link', { name: 'View Cart', exact: true });
    }

    async searchProduct(productName: string) {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }

    async addToCart() {
        const addToCartBtn = this.addToCartButton.first();
        await addToCartBtn.click();
        await this.viewCartLink.waitFor({ state: 'visible' });
        await this.viewCartLink.click();
    }
}
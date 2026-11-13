import { APIRequestContext } from '@playwright/test';
import { test, expect } from '../fixtures/testFixtures';
import userData from '../testdata/userData.json';

async function createUser(apiRequestContext: APIRequestContext, name: string) {
    const user = {
        name,
        email: `playwright${Date.now()}@example.com`,
        password: 'Password@123',
    };

    const response = await apiRequestContext.post('/api/createAccount', {
        form: {
            name: user.name,
            email: user.email,
            password: user.password,
            title: 'Mrs',
            birth_date: '1',
            birth_month: '1',
            birth_year: '1992',
            firstname: 'Meenu',
            lastname: 'Krishna',
            address1: '123 Main St',
            country: 'United States',
            state: 'California',
            city: 'Los Angeles',
            zipcode: '90001',
            mobile_number: '1234567890',
        },
    });

    expect(response.ok()).toBeTruthy();
    expect(await response.json()).toMatchObject({ responseCode: 201, message: 'User created!' });
    return user;
}

test.describe('Functional Test Suite', () => {
    test.describe('Login User Authentication Flow', () => {
        test('TC01: Valid user login and Logout', async ({ loginPage, page, request }) => {
            const user = await createUser(request, 'Test User');
            await page.goto('/login', { waitUntil: 'domcontentloaded' });

            await loginPage.login(user.email, user.password);
            await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();

            await loginPage.logout();
            await expect(page.locator('[data-qa="login-button"]')).toBeVisible();
            await expect(page).toHaveURL(/.*login/);
        });

        test('TC02: Invalid user login', async ({ loginPage, page }) => {
            await page.goto('/login', { waitUntil: 'domcontentloaded' });

            await loginPage.login('invalid@example.com', 'InvalidPassword');
            await expect(page.getByText('Your email or password is incorrect!', { exact: true })).toBeVisible();
        });
    });

    test.describe('Product Search and Cart Flow', () => {
        test('TC03: Search product and validate result', async ({ productsPage, page }) => {
            await page.goto('/products', { waitUntil: 'domcontentloaded' });

            await productsPage.searchProduct('T-Shirt');
            await expect(page.locator('.title.text-center')).toHaveText('Searched Products');

            const productCount = await productsPage.product.count();
            expect(productCount).toBeGreaterThan(0);
        });

        test('TC04: Add product to cart and Remove product', async ({ productsPage, cartPage, page }) => {
            await page.goto('/products', { waitUntil: 'domcontentloaded' });

            await productsPage.addToCart();
            await expect(page).toHaveURL(/.*view_cart/);
            await expect(cartPage.cartItems).toHaveCount(1);

            await cartPage.removeFirstItemFromCart();
            await expect(cartPage.cartItems).toHaveCount(0);
        });
    });

    test.describe('Checkout Flow', () => {
        test('TC05: Checkout process', async ({ loginPage, productsPage, cartPage, checkoutPage, page, request }) => {
            const user = await createUser(request, 'Checkout User');
            await page.goto('/login', { waitUntil: 'domcontentloaded' });
            await loginPage.login(user.email, user.password);
            await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();

            await page.goto('/products', { waitUntil: 'domcontentloaded' });
            await productsPage.addToCart();

            await cartPage.proceedToCheckout();
            await expect(checkoutPage.addressDetails).toBeVisible();
            await expect(checkoutPage.placeOrderButton).toBeVisible();
        });
    });

    test.describe('Order Processing Flow', () => {
        test('TC06: Place an order', async ({ loginPage, productsPage, cartPage, checkoutPage, page, request }) => {
            const user = await createUser(request, 'Order User');
            await page.goto('/login', { waitUntil: 'domcontentloaded' });
            await loginPage.login(user.email, user.password);
            await expect(page.getByText(`Logged in as ${user.name}`)).toBeVisible();

            await page.goto('/products', { waitUntil: 'domcontentloaded' });
            await productsPage.addToCart();
            await cartPage.proceedToCheckout();
            await expect(checkoutPage.addressDetails).toBeVisible();
            await checkoutPage.placeOrderButton.click();
            await checkoutPage.fillPaymentDetails('John Doe', '4111111111111111', '123', '12', '2025');
            await checkoutPage.confirmOrder();
            await expect(page.locator('[data-qa="order-placed"]')).toBeVisible();
            await expect(page.locator('p:has-text("Congratulations! Your order has been confirmed!")')).toBeVisible();
        });
    });

    test.describe('Customer Support Flow', () => {
        test('TC07: Contact form submission', async ({ contactPage, page }) => {
            await page.goto('/contact_us', { waitUntil: 'domcontentloaded' });

            page.once('dialog', async (dialog) => {
                expect(dialog.type()).toContain('confirm');
                await dialog.accept();
            });

            await contactPage.submitForm(userData.validUser.name, userData.validUser.email, 'Test Subject', 'This is a test message.');

            await expect(contactPage.successMessage).toBeVisible();
            await expect(contactPage.successMessage).toHaveText('Success! Your details have been submitted successfully.');
        });
    });
});

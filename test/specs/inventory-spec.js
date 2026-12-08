const { expect } = require('@wdio/globals');
const LoginPage = require('../pageobjects/login.page');
const InventoryPage = require('../pageobjects/inventory.page');
const products = require('../data/products.data');

describe('Inventory Logic Flow', () => {
    beforeEach(async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');
        await expect(browser).toHaveUrl(expect.stringContaining('/inventory.html'));
        await InventoryPage.removeAllProducts();
    });

    afterEach(async () => {
        await InventoryPage.removeAllProducts();
    });

    it('Should sort prices from low to high', async () => {
        await InventoryPage.sortPricesLowToHigh();

        const actualPrices = await InventoryPage.getPrices();
        const expectedPrices = [...actualPrices].sort((a, b) => a - b);

        expect(actualPrices.length).toBeGreaterThan(1);
        expect(actualPrices.every(Number.isFinite)).toBe(true);
        expect(actualPrices).toEqual(expectedPrices);
    });

    for (const product of products) {
        it(`Should update cart for ${product.first} and ${product.second}`, async () => {
            await InventoryPage.addProduct(product.first);
            await InventoryPage.addProduct(product.second);
            await expect(InventoryPage.cartBadge).toHaveText('2');

            await InventoryPage.removeProduct(product.first);
            await expect(InventoryPage.cartBadge).toHaveText('1');
        });
    }
});
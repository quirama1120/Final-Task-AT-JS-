const { $ } = require('@wdio/globals');

class InventoryPage {
    get sortDropdown() {
        return $('//select[.//option[normalize-space(.)="Price (low to high)"]]');
    }

    get cartBadge() {
        return $('//span[@class="shopping_cart_badge"]');
    }

    get prices() {
        return $$('//div[contains(@class,"inventory_item")]//div[contains(@class,"inventory_item_price")]');
    }

    async sortPricesLowToHigh() {
        await this.sortDropdown.selectByVisibleText('Price (low to high)');
    }

    async getPrices() {
        const prices = [];
        for (const priceElement of await this.prices) {
            const text = await priceElement.getText();
            prices.push(Number(text.replace('$', '').trim()));
        }
        return prices;
    }

    async addProduct(productName) {
        await $(
            `//div[contains(@class,"inventory_item")][.//div[contains(@class,"inventory_item_name") and normalize-space(.)="${productName}"]]//button[normalize-space(.)="Add to cart"]`
        ).click();
    }

    async removeProduct(productName) {
        await $(
            `//div[contains(@class,"inventory_item")][.//div[contains(@class,"inventory_item_name") and normalize-space(.)="${productName}"]]//button[normalize-space(.)="Remove"]`
        ).click();
    }

    async removeAllProducts() {
        const removeButtons = $$('//button[normalize-space(.)="Remove"]');
        for (const button of await removeButtons) {
            await button.click();
        }
    }
}

module.exports = new InventoryPage();
import { expect } from "@playwright/test";

export class Homepage {
    constructor(page) {
        this.page = page;
       
    }

    //here we remove login locator bcs we used login fixture
    
    async homepagetitle() {
        await expect(this.page).toHaveTitle('Delta Streetwear & Tracksuits — GoodDeal')
    }

    async logo() {
        await expect(this.page.locator('//span[@class="logo__word"]')).toBeVisible()
    }

    async navigationlinks() {
        await expect(this.page.getByRole('link', { name: 'Shop the Delta streetwear' })).toBeVisible()
    }

    async searchbox() {
        await expect(this.page.locator('.header-search__input')).toBeVisible()
    }

    async cartsymbol() {
        await expect(this.page.locator('//a[@class="bag-link"]')).toBeVisible()
    }

    async cardimage() {
        await expect(this.page.locator('.product-card__image').first()).toBeVisible();
    }
}
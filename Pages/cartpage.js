import { expect } from "@playwright/test";
import { logindata } from "../testdata/logindata";
import { cartdata } from "../testdata/cartdata";

export class Cart {
    constructor(page) {
        this.page = page;
        this.productclick = page.locator('//a[@class="product-card__link"]')
        this.blackcolor = page.locator('label:has(input[name="color"][value="black"])')
        this.size = page.locator('//input[@value="L"]')
        this.addtocart = page.getByRole('button', { name: 'Add to Cart' })
        this.viewyourcart = page.getByText('View your cart')
        this.editqty = page.locator('.stepper__button')
        this.removeproducts = page.locator('//button[@class="btn btn--link cart-line__remove"]')
        this.continueshopping = page.getByRole('link', { name: 'Continue shopping' })
        this.enterpromocode = page.locator('.field__input')
        this.apply = page.getByRole('button', { name: 'Apply' })
    }

    async prerequisites() {
       //login scenario done via login fixture
        await expect(this.page).toHaveTitle('Delta Streetwear & Tracksuits — GoodDeal')
        await this.productclick.first().click()
        await expect(this.page.locator('h1')).toBeVisible()
        await this.blackcolor.click();
        await this.size.click()
        await this.addtocart.click()
        await this.viewyourcart.click()
        await expect(this.page).toHaveURL('https://delta-qa.com/playground/cart')
        await expect(this.page).toHaveTitle('Your cart — GoodDeal')
    }

    async verifyproductnameandprice() {
        await expect(this.page.locator('.cart-line__name')).toBeVisible()
        await expect(this.page.locator('.cart-line__total')).toBeVisible()
    }

    async increaseproductqty() {
        await this.editqty.nth(1).click()
    }

    async decreaseproductqty() {
        await this.editqty.nth(1).click()
        await this.editqty.nth(1).click()
        await this.editqty.nth(0).click()
    }

    async removeproduct() {
        await this.removeproducts.click()
    }

    async carttotal() {
        await expect(this.page.locator('.cart-line__total')).toBeVisible()
    }

    async verifyemptycart() {
        await this.removeproducts.click()
        await expect(this.page.getByText('Your cart is empty.')).toBeVisible()
        await expect(this.page.getByRole('link', { name: 'Continue shopping' })).toBeVisible()
        await this.continueshopping.click()
    }

    async promocode() {
        await this.enterpromocode.fill(cartdata.promocode)
        await this.apply.click()
        await expect(this.page.getByText(/DEMO10 applied/)).toBeVisible()
    }
}
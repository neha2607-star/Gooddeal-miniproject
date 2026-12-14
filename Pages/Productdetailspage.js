//here we are not using fixture for understanding

import { expect } from "@playwright/test";
import { logindata } from "../testdata/logindata";

export class Productdetail {
    constructor(page) {
        this.page = page;
        this.enteremail = page.locator('#login-email')
        this.enterpwd = page.locator('//input[@id="login-password"]')
        this.signin = page.getByRole('button', { name: 'Sign in' })
        this.Productdetail = page.locator('//a[@class="product-card__link"]')
        this.productcolorblack = page.locator('label:has(input[name="color"][value="black"])')
        this.productsizeL = page.locator('//input[@value="L"]')

        this.Addtocart = page.getByRole('button', { name: 'Add to Cart' })
    }

    async prerequisites() {
        await this.page.goto(logindata.URL)
        await this.page.getByText('Sign In').first().click()
        await expect(this.page).toHaveTitle('Sign in — GoodDeal')
        await this.enteremail.fill(logindata.validemail)
        await this.enterpwd.fill(logindata.validpassword)
        await this.signin.click()
        await expect(this.page).toHaveTitle('Delta Streetwear & Tracksuits — GoodDeal')

        await this.Productdetail.first().click()
    }

    async Productdetailpage() {
        await expect(this.page.locator('h1')).toBeVisible()
    }

    async productname() {
        await expect(this.page.locator('h1')).toBeVisible()
        await expect(this.page.locator('#product-name')).toBeVisible()
    }

    async productprice() {
        await expect(this.page.locator('h1')).toBeVisible()
        await expect(this.page.locator('#product-price')).toBeVisible()
    }

    async productdescription() {
        await expect(this.page.locator('h1')).toBeVisible()
        await expect(this.page.locator('.product-page__subtitle')).toBeVisible()
    }

    async productimage() {
        await expect(this.page.locator('h1')).toBeVisible()
        await expect(this.page.locator('#product-image')).toBeVisible()
    }

    async productblackcolor() {
        await expect(this.page.locator('h1')).toBeVisible()
        await this.productcolorblack.click();
    }

    async productsize() {
        await this.productblackcolor()
        await this.productsizeL.click()
    }

    async withoutselectsize() {
        await expect(this.page.locator('h1')).toBeVisible()
        await this.Addtocart.click()
        await expect(this.page.getByText('Please select a size.')).toBeVisible()
    }
}
import { expect } from "@playwright/test";
import { logindata } from "../testdata/logindata";
import { checkoutdata } from "../testdata/checkoutdata";

export class Checkout {
    constructor(page) {
        this.page = page;
        this.productclick = page.locator('//a[@class="product-card__link"]')
        this.blackcolor = page.locator('label:has(input[name="color"][value="black"])')
        this.size = page.locator('//input[@value="L"]')
        this.addtocart = page.getByRole('button', { name: 'Add to Cart' })
        this.viewyourcart = page.getByText('View your cart')
        this.checkout = page.getByText('Proceed to checkout')
        this.customername = page.locator('#full-name')
        this.customeraddress = page.locator('#address')
        this.city = page.locator('#city')
        this.postalcode = page.locator('#postal-code')
        this.countrydropdown = page.locator('.listbox__button')
        this.countryname = page.getByText('Canada')
        this.delivrytype = page.locator('//input[@value="express"]')
        this.cardholdername = page.locator('//input[@name="cardName"]')
        this.cardnumber = page.locator('#card-number')
        this.cardexpiry = page.locator('#card-expiry')
        this.cardcvv = page.locator('#card-cvc')
        this.select = page.locator('//input[@id="terms"]')
        this.placeorder = page.locator('//button[@id="place-order"]')
        this.email = page.locator('#email')
    }

    async prerequisites() {

        //afterlogin below starts
        await expect(this.page).toHaveTitle('Delta Streetwear & Tracksuits — GoodDeal')
        await this.productclick.first().click()
        await expect(this.page.locator('h1')).toBeVisible()
        await this.blackcolor.click();
        await this.size.click()
        await this.addtocart.click()
        await this.viewyourcart.click()
        await expect(this.page).toHaveURL('https://delta-qa.com/playground/cart')
        await expect(this.page).toHaveTitle('Your cart — GoodDeal')
        await this.checkout.click()
    }

    async customerdetails() {
        await this.customername.fill(checkoutdata.customernamedetail)
        await this.customeraddress.fill(checkoutdata.addressdetails)
        await this.city.fill(checkoutdata.cityname)
        await this.postalcode.fill(checkoutdata.postalcodedetail)
        await this.countrydropdown.click()
        await this.countryname.click()
        await this.delivrytype.check()
    }

    async carddetails() {
        await this.customerdetails()
        await this.cardholdername.fill(checkoutdata.cardholdernamedata)
        await this.cardnumber.fill(checkoutdata.cardnumberdata)
        await this.cardexpiry.fill(checkoutdata.cardexpirydata)
        await this.cardcvv.fill(checkoutdata.cardcvvdata)
        await this.select.check()
        await this.placeorder.click()
    }

    async mandatorydetails() {
        await this.placeorder.click()
        await expect(this.page.getByText('Please check ').first()).toBeVisible()
    }

    async invalidemail() {
        await this.carddetails()
        await this.email.fill(checkoutdata.customerinvalidemail)
    }

    async placeorderassertion() {
        await this.carddetails()
        await expect(this.page).toHaveTitle(/Order confirmed — GoodDeal/)
    }
}
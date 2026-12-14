
import { expect } from "@playwright/test";
import { logindata } from "../testdata/logindata";

export class Login {
    constructor(page) {
        this.page = page;
        this.signinbutton = page.locator('//a[@ data-account-link]');
        this.enteremail = page.locator('#login-email');
        this.enterpwd = page.locator('//input[@id="login-password"]');
        this.signin = page.getByRole('button', { name: 'Sign in' });
    }

    async prerequisites() {
        await this.page.goto(logindata.URL);
        await expect(this.page).toHaveTitle('Delta Streetwear & Tracksuits — GoodDeal');
        await this.signinbutton.first().click();
        await expect(this.page).toHaveTitle('Sign in — GoodDeal');
    }

    async validlogin() {
        await this.enteremail.fill(logindata.validemail);
        await this.enterpwd.fill(logindata.validpassword);
        await this.signin.click();
        await expect(this.page).toHaveTitle('Delta Streetwear & Tracksuits — GoodDeal');

    }

    async invalidpwd() {
        await this.enteremail.fill(logindata.validemail);
        await this.enterpwd.fill(logindata.invalidpassword);
        await this.signin.click();
        await expect(this.page.getByText('The email or the password is wrong. Check them, or create an account.').first()).toBeVisible();
    }

    async invalidemail() {
        await this.enteremail.fill(logindata.invalidemail);
        await this.enterpwd.fill(logindata.validpassword);
        await this.signin.click();
        await expect(this.page.getByText('Enter an email address, like alex@example.com.').first()).toBeVisible();
    }

    async emptydata() {
        await this.enteremail.fill('');
        await this.enterpwd.fill('');
        await this.signin.click();
        await expect(this.page.getByText('Please check ').first()).toBeVisible();
    }
}
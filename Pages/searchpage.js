import { expect } from "@playwright/test";
import { searchdata } from "../testdata/searchdata";

export class Searchbar {
    constructor(page) {
        this.page = page;
        this.searchinput = page.locator('.header-search__input')
    }

    async prerequisites() {
        
        await expect(this.page).toHaveTitle('Delta Streetwear & Tracksuits — GoodDeal')
    }

    async validproductname() {
        await this.searchinput.fill(searchdata.validprodctname)
        await this.page.keyboard.press('Enter');
        await expect(this.page.getByText(/results for/)).toBeVisible()
    }

    async partialproductname() {
        await this.searchinput.fill(searchdata.partialprodctname)
        await this.page.keyboard.press('Enter');
        await expect(this.page.getByText(/results for/)).toBeVisible()
    }

    async uppercaseletter() {
        await this.searchinput.fill(searchdata.Uppercasename)
        await this.page.keyboard.press('Enter');
        await expect(this.page.getByText(/results for/)).toBeVisible()
    }

    async viaunavilableproduct() {
        await this.searchinput.fill(searchdata.unavilableprodctname)
        await this.page.keyboard.press('Enter');
        await expect(this.page.getByText(/No product matches/)).toBeVisible()
    }

    async viaspecialchar() {
        await this.searchinput.fill(searchdata.specialcharname)
        await this.page.keyboard.press('Enter');
        await expect(this.page.getByText(/No product matches/)).toBeVisible()
    }

    async longsearchterm() {
        await this.searchinput.fill(searchdata.longsearchname)
        await this.page.keyboard.press('Enter');
        await expect(this.page.getByText(/No product matches/)).toBeVisible()
    }
}
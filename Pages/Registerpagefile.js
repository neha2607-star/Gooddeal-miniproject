
// why store in object > to reuse DataTransfer
// how to store in object  > this.page or this.anyname
// why in second approch not writing this.page=page?>>> no need of page here ...we directly writing page .locatore here
import { registerdata } from "../testdata/registerdata";
import { expect } from "@playwright/test";

export class Registerpage {     
    //RegisterPage = Blueprint (class)  ////Why export? It allows us to use this class in another file.

    constructor(page) //constructor(page) = Receives the browser page during setup
    {
        this.page = page;  
        //- - this.page on the left: we store that page inside our current RegisterPage object.
        //page on the right: the Playwright page we receive.

        this.clickonjoinus = page.getByText('Sign up');
        this.enteremail = page.locator('#register-email');
        this.enterpwd = page.locator('#register-password');
        this.enterconfirmpwd = page.locator('[name="confirm"]');
        this.createbutton = page.getByRole('button', { name: 'Create my account' });
    }

    async prerequosties()
    {
        await this.page.goto(registerdata.URL);
        console.log(await this.page.title());
        console.log(await this.page.url());
        await expect(this.page).toHaveTitle('Delta Streetwear & Tracksuits — GoodDeal');
        // await this.page.screenshot({path:'Homepage.png'})
        await this.clickonjoinus.first().click();
        await expect(this.page).toHaveTitle('Create an account — GoodDeal');
    }

    async registerprosess()
    {
        await this.enteremail.fill(registerdata.validemail);
        await this.enterpwd.fill(registerdata.validpassword);
        await this.enterconfirmpwd.fill(registerdata.validconfirmpassword);
        await this.createbutton.click();
    }

    async invalidemail()
    {
        await this.enteremail.fill(registerdata.invalidemail);
        await this.enterpwd.fill(registerdata.validpassword);
        await this.enterconfirmpwd.fill(registerdata.validconfirmpassword);
        await this.createbutton.click();
        await expect(this.page.getByText('Enter an email address, like alex@example.com.').last()).toBeVisible();
    }

    async emptyfields()
    {
        await this.enteremail.fill('');
        await this.enterpwd.fill('');
        await this.enterconfirmpwd.fill('');
        await this.createbutton.click();
        await expect(this.page.getByText('Please check ')).toBeVisible();
        await expect(this.page.locator('#error-count')).toHaveText('3 fields');  
    }

    async shorterpwd()
    {
        await this.enteremail.fill(registerdata.validemail);
        await this.enterpwd.fill(registerdata.invalidshortpassword);
        await this.enterconfirmpwd.fill(registerdata.invalidshortconfirmpwd);
        await this.createbutton.click();
        await expect(this.page.getByText('The password needs at least 8 characters, with one capital letter and one digit.').first()).toBeVisible();
    }

    async enterbothpwddiff()
    {
        await this.enteremail.fill(registerdata.validemail);
        await this.enterpwd.fill(registerdata.validpassword);
        await this.enterconfirmpwd.fill(registerdata.diffconfirmpwd);
        await this.createbutton.click();
        await expect(this.page.getByText('The two passwords are different.').first()).toBeVisible();
    }

    async longpwd()
    {
        await this.enteremail.fill(registerdata.validemail);
        await this.enterpwd.fill(registerdata.longpassword);
        await this.enterconfirmpwd.fill(registerdata.longconfirmpassword);
        await this.createbutton.click();

        // await expect(this.page.getByText('The two passwords are different.').first()).toBeVisible()
        //Here bug in app so will get same error like : The password needs at least 8 characters, with one capital letter and one digit.
    }
}
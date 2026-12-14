import { test as base } from '@playwright/test';
import { Login } from '../Pages/Loginpagefile';

let loginpage;
export const test = base.extend({

    loginfixture: async ({ page }, use) => {

        loginpage = new Login(page)
        await loginpage.prerequisites()
        await loginpage.validlogin()
        await use(page);

    }

});
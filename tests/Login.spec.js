import { test, expect } from "@playwright/test";
import { Login } from "../Pages/Loginpagefile";

let login;

test.beforeEach('prerequisites', async ({ page }) => {
    login = new Login(page);
    await login.prerequisites();
});

test('Log1 : Valid login', async ({ page }) => {
    await login.validlogin();
});

test('Log2 : inValid Password', async ({ page }) => {
    await login.invalidpwd();
});

test('Log3 : inValid Email', async ({ page }) => {
    await login.invalidemail();
});

test('Log4 : Empty data', async ({ page }) => {
    await login.emptydata();
});

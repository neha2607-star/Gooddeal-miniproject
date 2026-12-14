import { Homepage } from "../Pages/Homepagefiles";
import {test,expect} from "../fixtures/loginfixture";

let homepage;

test.beforeEach('prerequisites', async ({ loginfixture }) => {
    homepage = new Homepage(loginfixture)
})

// HOME_01 – Verify homepage title.

test('HOME_01 : Verify homepage title.', async ({ page }) => {
    await homepage.homepagetitle()
})

// HOME_02 – Verify logo is visible.

test('HOME_02 : Verify logo is visible', async ({ page }) => {
    await homepage.logo()
})

// HOME_03 – Verify navigation links are visible.

test('HOME_03 : Verify navigation links are visible.', async ({ page }) => {
    await homepage.navigationlinks()
})

// HOME_04 – Verify searchbox  are visible.

test('HOME_04 : Verify searchbox  are visible.', async ({ page }) => {
    await homepage.searchbox()
})

// HOME_05 – Verify cart synmol   visible.

test('HOME_05 : Verify cart symbol  visible.', async ({ page }) => {
    await homepage.cartsymbol()
})

//home_06 -Verify product card image visibible

test('HOME_06 : Verify product image  visible.', async ({ page }) => {
    await homepage.cardimage()
})
import { test, expect } from "../fixtures/loginfixture";
import { Checkout } from "../Pages/checkoutpage";

let checkout;

test.beforeEach('prerequisites&Add to cart successfully', async ({ loginfixture }) => {
    checkout = new Checkout(loginfixture)
    await checkout.prerequisites()
})

async function customerdetails(page) {
    await checkout.customerdetails()
}

test('customordetails: Verify customer details can be entered', async ({ page }) => {
    await customerdetails(page)
})

test('Checkout 02  :Submit with mandatory fields empty', async ({ page }) => {
    await checkout.mandatorydetails()
})

test('Checkout 03  :Enter invalid email', async ({ page }) => {
    await checkout.invalidemail()
})

async function carddetails(page) {
    await checkout.carddetails()
}

test('Checkout 04  :carddetails &placeorder successfully', async ({ page }) => {
    await checkout.placeorderassertion()
})
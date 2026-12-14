import { test, expect } from "@playwright/test";
import { Productdetail } from "../Pages/Productdetailspage";

let product;

test.beforeEach('prerequisites', async ({ page }) => {
    product = new Productdetail(page)
    await product.prerequisites()
})

// PROD_01	Verify product details page opens	Positive

test('PROD_01	Verify product details page opens', async ({ page }) => {
    await product.Productdetailpage()
})

// PROD_02	Verify product name is visible	Positive

test('PROD_02	Verify product name is visible', async ({ page }) => {
    await product.productname()
})

// PROD_03	Verify product price is visible	Positive

test('PROD_03	Verify product price is visible', async ({ page }) => {
    await product.productprice()
})

// PROD_04	Verify product description is visible	Positive

test('PROD_04	Verify product description is visible', async ({ page }) => {
    await product.productdescription()
})

// PROD_05	Verify product image is visible	Positive

test('PROD_05	Verify product image is visible	Positive', async ({ page }) => {
    await product.productimage()
})

// PROD_06	Select Black colour	Positive

test('PROD_06	Select Black colour	Positive', async ({ page }) => {
    await product.productblackcolor()
})

// PROD_08	Select size L	Positive

test('PROD_08	Select size L	Positive', async ({ page }) => {
    await product.productsize()
})

// PROD_09	Try adding product without selecting mandatory options

test('PROD_09	Try adding product without selecting mandatory options', async ({ page }) => {
    await product.withoutselectsize()
})
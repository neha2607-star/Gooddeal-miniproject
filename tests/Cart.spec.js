// import { test,expect } from "@playwright/test";
import { test,expect } from "../fixtures/loginfixture";

import { Cart } from "../Pages/cartpage";



let cart;

test.beforeEach('prerequisites&Add to cart successfully',async ({loginfixture}) => {

cart = new Cart(loginfixture)
await cart.prerequisites()

})


// CART_02	Verify product name and price	Positive
test('CART_02	Verify product name and price',async ({page}) => {

    await cart.verifyproductnameandprice()
    
})

// CART_03	Increase product quantity	Positive

test('CART_03	Increase product quantity',async ({page}) => {

    await cart.increaseproductqty()
})

// CART_04	Decrease product quantity	Positive

test('CART_04	Decrease product quantity',async ({page}) => {

    await cart.decreaseproductqty()
    
})
// CART_05	Remove product from cart	Positive

test('CART_05	Remove product from cart',async ({page}) => {

    await cart.removeproduct()
})

// CART_06	Verify cart total	Positive
test('CART_06	Verify cart total',async ({page}) => {

    await cart.carttotal()
})

// CART_07	Verify cart handles an empty cart correctly	Negative
test('CART_07	Verify cart handles an empty cart correctly',async ({page}) => {
    await cart.verifyemptycart()

})

// CART_08	Verify promocode apply correctly or not
test('CART_08	Verify promocode apply correctly or not',async ({page}) => {
    await cart.promocode()

})



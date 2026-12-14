import { test, expect } from "../fixtures/loginfixture";
import { Searchbar } from "../Pages/searchpage";

let search;

test.beforeEach('prerequisites ', async ({ loginfixture }) => {
    search = new Searchbar(loginfixture)
    await search.prerequisites()
})

//ser 01:valid search

test('SEARH 01 : complete productname @smoke', async ({ page }) => {
    await search.validproductname()
})

//SEARCH :02 with partial product name

test('SEARCH :02 with partial product name', async ({ page }) => {
    await search.partialproductname()
})

//SEARCH :03 with Upper case letter

test('SEARCH :03 with Upper case letter', async ({ page }) => {
    await search.uppercaseletter()
})

//SEARCH :04 With unavilable product

test('SEARCH :04 With unavilable product', async ({ page }) => {
    await search.viaunavilableproduct()
})

//SEARCH :5 with special char

test('SEARCH :5 with special char', async ({ page }) => {
    await search.viaspecialchar()
})

//SEARCH :06 with long  search term

test('SEARCH :06 with long  search term', async ({ page }) => {
    await search.longsearchterm()
})
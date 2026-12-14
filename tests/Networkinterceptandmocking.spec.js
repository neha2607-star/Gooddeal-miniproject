
// import { test, expect } from '@playwright/test';

// test('Intercept network requests', async ({ page }) => {

//     await page.route('**/*', async (route) => {

//         console.log(route.request().url());

//         await route.continue();

//     });

//     await page.goto('https://delta-qa.com/playground');

// });


// import { test } from '@playwright/test';

// test('Block image requests', async ({ page }) => {

//     await page.route('**/*.png', async (route) => {

//         console.log('Image request blocked');

//         await route.abort();

//     });

//     await page.goto('https://delta-qa.com/playground');

// });


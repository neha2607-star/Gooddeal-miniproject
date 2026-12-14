import { test, expect } from '@playwright/test';

test('GET API request', async ({ request }) => {

    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

    console.log(await response.json());

    expect(response.status()).toBe(200);

    expect(response.status()).toBe(200);

const data = await response.json();

expect(data.id).toBe(1);
expect(data.userId).toBe(1);
expect(data.title).toBeTruthy();

});
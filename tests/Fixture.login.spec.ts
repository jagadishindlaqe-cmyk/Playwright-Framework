import { test, expect } from '../fixtures/LoginFixture';

test('Verify login functionality', async ({ loginPage }) => {

    await loginPage.locator('#login-button').click();

    await expect(loginPage).toHaveURL(/inventory/);

});
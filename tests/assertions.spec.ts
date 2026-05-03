import {expect,test} from"@playwright/test";

test("Validaiting title and add item in cart",async({page})=>{


await page.goto("https://www.saucedemo.com/")
await expect(page.locator('#login-button')).toHaveCount(1);
await expect(page.locator('#login-button')).toBeEnabled()
//await expect(page.locator('#login-button')).toBeDisabled()
await expect(page.locator('#login-button')).toHaveAttribute("data-test",'login-button')
//await expect(page.locator("#login-button")).toBeHidden()
await expect(page.locator('#login-button')).toHaveClass('submit-button btn_action')
await expect(page.locator("#login-button")).toHaveText("Login")

await expect(page).toHaveURL("https://www.saucedemo.com/")
await expect(page).toHaveTitle("Swag Labs")
})
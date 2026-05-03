
import {test,expect} from"@playwright/test";

test("login functionality",async({page})=>{

await page.goto("https://www.saucedemo.com/")
await page.locator('(//input[@id="user-name"])').fill("standard_user")
await page.locator('(//input[@id="password"])').fill("secret_sauce")
await page.locator('//input[@type="submit"]').click()
await page.waitForTimeout(6000)

// save storageState
page.context().storageState({path:"TestData/Authentication.json"})
})
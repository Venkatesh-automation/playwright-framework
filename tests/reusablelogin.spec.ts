import {test,expect,Page} from '@playwright/test'

async function Login(page:Page){
await page.goto("https://www.saucedemo.com/")
await page.locator("#user-name").fill("standard_user")
await page.locator("#password").fill("secret_sauce")
await page.locator('//input[@type="submit"]').click()
await expect(page).toHaveTitle("Swag Labs")
await page.waitForSelector(".title")
}


test("reusable login functionality",async({page})=>{
await Login(page);
await expect(page.locator(".title")).toHaveText("Products")

})

test("Click on the product",async({page})=>{

    await Login(page)
    await page.locator('//div[text()="Sauce Labs Backpack"]').click()
    
    
})
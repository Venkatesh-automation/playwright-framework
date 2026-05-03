import {test,expect} from "@playwright/test"


test("validte openmeto app",async({page})=>{

await page.goto("https://open-meteo.com/")
await page.waitForTimeout(5000)
await page.locator('(//a[text()="Try the API here"])').click()
await page.locator('#location_search').click()
await page.getByLabel('[aria-label="Search Location"]').type("guntur")
await page.locator('#location_search_results').first().click()
})
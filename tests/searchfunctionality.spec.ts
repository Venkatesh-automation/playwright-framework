import {test,expect} from "@playwright/test"

test("search multiple products amazon using arrays",async({page})=>{
await page.goto("https://www.amazon.in/")

const products =["laptop","book","iphone","mitv"]

for(let product of products){

    await page.getByPlaceholder("Search Amazon.in").fill(product)
    await page.locator(".nav-search-submit-button").click()
    await page.waitForSelector(".a-color-state.a-text-bold")
    const searchText = await page.locator(".a-color-state.a-text-bold").innerText()
   console.log(`Searchable product is : ${product}`)
   expect(searchText).toContain(product)
}

})
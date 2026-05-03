import{test,expect} from"@playwright/test"

test("verify page title ",async({page})=>{


await page.goto("https://www.amazon.in/")

const pageTitle= await page.title()
console.log(pageTitle)
await expect(pageTitle).toEqual("Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in")

})

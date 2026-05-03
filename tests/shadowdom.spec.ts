import{test} from "@playwright/test"

test("shadow dom",async({page})=>{
    await page.goto("https://the-internet.hackerearth.com/shadowdom")

   let content= await page.locator('[slot="my-text"]').last().textContent()
   console.log(content)

})
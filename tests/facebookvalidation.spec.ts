import{test} from"@playwright/test"

test("create account in facebook",async({page})=>{

    await page.goto("https://www.facebook.com/")
//await page.getByLabel('Create new account')
await page.getByRole('link',{name:"Create new account"}).click()
 page.getByRole('textbox',{name:"First name"}).fill("venkat")
})



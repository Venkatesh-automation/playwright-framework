import{test,Browser,Page,Locator, firefox, BrowserContext} from"@playwright/test";
import { constants } from "fs/promises";

//bowsercontext : it is instance of browser or it is a seprate incognito window, it is isolated and it will maintain separate session,cookie and chahe. it is used for isolated testing,slack and chat applications
test("how to perform browsercontext using playwright",async()=>{

  const browser:Browser=await firefox.launch({headless:false})
   //browsercontext1:
  const browsercontext1:BrowserContext = await browser.newContext()
  const page1:Page=await browsercontext1.newPage()
  await page1.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login")

   const emailid:Locator= await page1.locator('[id="input-email"]')
   const password:Locator= await page1.locator('[id="input-password"]')
   const login:Locator= await page1.locator('input[type="submit"]')

   await emailid.fill("test1@pw.com")
   await password.fill("Admin123")
   await login.click()


//browsercontext2:
const browsercontext2:BrowserContext = await browser.newContext()
  const page2:Page=await browsercontext2.newPage()
  await page2.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login")


  const emailid1:Locator= await page2.locator('[id="input-email"]')
   const password1:Locator= await page2.locator('[id="input-password"]')
   const login1:Locator= await page2.locator('input[type="submit"]')

await emailid1.fill("madhu123@pw.com")
   await password1.fill("Password123")
   await login1.click()





//await browsercontext1.close();
//await browsercontext2.close();
//await browser.close();
await new Promise(()=>{}); //prevent your script from exit
});
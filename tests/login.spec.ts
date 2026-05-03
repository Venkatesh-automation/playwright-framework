import{Page,expect,test,Browser,Locator} from '@playwright/test';
import{webkit,chromium,firefox} from 'playwright';

test("login functionality",async()=>{
const browser:Browser = await firefox.launch({headless:false});
const page:Page=await browser.newPage();
await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login')

const emailid:Locator= await page.locator('[id="input-email"]')
const password:Locator= await page.locator('[id="input-password"]')
const login:Locator= await page.locator('[value="Login"]')

await emailid.fill("venkat@qa.com")
await password.fill("Jaswanth@@11")
await login.click()

const title= await page.title()
console.log("My home page title: ", title)

await page.screenshot({path:"homepage.png"})
await browser.close()
})



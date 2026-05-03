import{Page,expect,test,Browser,Locator} from '@playwright/test';
import{webkit,chromium,firefox} from 'playwright';

test("mouse hover the element",async()=>{
const browser:Browser = await firefox.launch({headless:false});
const page:Page=await browser.newPage();

await page.goto("https://www.spicejet.com/")
await page.getByText("Add-ons").first().hover()
await page.getByText("Taxi").first().click()

await page.waitForTimeout(20000)


await new Promise(() => {})

})
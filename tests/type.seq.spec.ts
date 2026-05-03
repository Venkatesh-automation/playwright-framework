import{Page,expect,test,Browser,Locator} from '@playwright/test';
import{webkit,chromium,firefox} from 'playwright';

test("Type Characters sequentially",async()=>{
const browser:Browser = await firefox.launch({headless:false});
const page:Page=await browser.newPage();
await page.goto("https://www.flipkart.com/")
await page.getByPlaceholder("Search for Products, Brands and More").pressSequentially("macbook",{delay:500})
await page.keyboard.press("enter")
await new Promise(() => {})


})
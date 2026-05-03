import{Page,expect,test,Browser,Locator} from '@playwright/test';
import{webkit,chromium,firefox} from 'playwright';

test("Select Based on dropdown text",async()=>{
const browser:Browser = await firefox.launch({headless:false});
const page:Page=await browser.newPage();
await page.goto("https://www.magupdate.co.uk/magazine-subscription/PALI")

const countryDropdown="select#Contact_CountryCode";

await page.selectOption(countryDropdown, { label:'India'})
//await page.selectOption(countrycode,{value:'Af'})
//await page.selectOption(countrycode,{index:67})



await new Promise(() => {})
})


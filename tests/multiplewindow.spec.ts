import{test,expect,chromium} from "@playwright/test"
import { promises } from "dns"

test("handle new-tab",async({page:Page})=>{
//newtab- open a new tab in same window
const browser = await chromium.launch({headless:false})
const context=await browser.newContext()

const page=await context.newPage()

await page.goto("https://demoqa.com/")
await page.locator("text=Alerts, Frame & Windows").click()
await page.locator("text=Browser Windows").click()

// in palywright newtab consider as a popup

const [newtab]= await Promise.all([
    page.waitForEvent('popup'),
    await page.locator("#tabButton").click()
])

await newtab.waitForLoadState()
console.log("new tab url is : ", newtab.url())
await page.waitForTimeout(5000)
await newtab.close();
})


test.only("handle new-window",async({page:Page})=>{
//newtab- open a new tab in same window
const browser = await chromium.launch({headless:false})
const context=await browser.newContext()

const page=await context.newPage()

await page.goto("https://demoqa.com/")
await page.locator("text=Alerts, Frame & Windows").click()
await page.locator("text=Browser Windows").click()

// in palywright newtab consider as a page

const [newWindow]= await Promise.all([
    context.waitForEvent('page'),
    await page.locator("#messageWindowButton").click()
])

await newWindow.waitForLoadState()
console.log("new tab url is : ", newWindow.url())
await page.waitForTimeout(5000)
await newWindow.close();
})

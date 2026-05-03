import {test,Page,Locator,Browser, chromium} from "@playwright/test"
import { console } from "node:inspector";


test("Move to Element",async()=>{
const browser:Browser= await chromium.launch({headless:false})
const page:Page= await browser.newPage()

await page.goto("https://jqueryui.com/droppable/")
//single command
//await page.locator('//div[@id="draggable"]').dragTo(page.locator('//div[@id="droppable"]'))

//multiple commands
await page.locator('//div[@id="draggable"]').hover()
await page.mouse.down()
await page.locator('//div[@id="droppable"]')
await page.mouse.up()

await page.waitForTimeout(15000)
})
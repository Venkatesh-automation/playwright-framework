import {test,Page,Locator,Browser, chromium} from "@playwright/test"
import { console } from "node:inspector";


test("Creating css and xpath locators in playwright",async()=>{
const browser:Browser= await chromium.launch({headless:false})
const page:Page= await browser.newPage()

await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register")

// id=uniqe

const firstname:Locator=page.locator("id=input-firstname")
const lastname:Locator=page.locator("id=input-lastname")

await firstname.fill("venkat")
await lastname.fill("madhuri")

// Class name locator
const logo:Locator=page.locator(".img-responsive")
const logoExist=await logo.isEnabled()
console.log(logoExist)


// Text Locator

const header:Locator=page.locator('text=Register Account')
const headerExist=await header.isEnabled()
console.log(headerExist)

// const ForgottenPasswordlink:Locator=page.locator('text=Forgotten Password')
// const ForgottenPasswordlinkExist= await ForgottenPasswordlink.isEnabled()
// console.log(ForgottenPasswordlinkExist)


// css selectors-- select the elements based on css properties

const email:Locator= page.locator('css=input#input-email')
const phone:Locator= page.locator('css=input[name="telephone"]')
const privacybox:Locator=page.locator('css=input[type="checkbox"]')

await email.fill("venkat@gmail.com")
await phone.fill("6347687586")
await privacybox.click()

//xpath-- is a address of adom element inside a dom

const searchbox:Locator= page.locator('//input[@name="search" and @type="text"]')
await searchbox.fill("venkat")
await new Promise(() => {});

});
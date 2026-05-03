import {test,expect} from "@playwright/test";

test('Handle Iframe with name',async({page})=>{
await page.goto("https://www.w3schools.com/html/tryit.asp?filename=tryhtml5_input_form")

const w3Iframe=page.frame("iframeResult")
await w3Iframe?.locator("#fname").fill("venkatesh")
})

test("Handle Iframe with url",async({page})=>{

    await page.goto("https://www.w3schools.com/html/html_iframe.asp")
    const w3Iframe1=page.frame({url:"https://www.w3schools.com/html/default.asp"})
    await w3Iframe1?.getByLabel("Button to open search field").click({timeout:2000})
    await w3Iframe1?.getByPlaceholder("Search...").fill("Automation testing")

})

test("Handle Iframe with framelocator method",async({page})=>{
await page.goto("https://www.w3schools.com/html/html_iframe.asp")
const w3Iframe2=page.frameLocator('[title="W3Schools HTML Tutorial"]')
await w3Iframe2?.getByLabel("Button to open search field").click()
await w3Iframe2?.getByPlaceholder("Search...").fill("Automation testing")

})
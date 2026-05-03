import{test} from "@playwright/test";
import { expect } from "@playwright/test";

test("autosuggestion or searchabledropdown",async ({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("#twotabsearchtextbox").fill("bookmark")
await page.waitForSelector(".two-pane-results-container")
await expect(page.locator(".two-pane-results-container")).toBeVisible()
const countofoptions=await page.locator('[id*="sac-suggestion-row"]').count()
console.log(countofoptions)
await expect(page.locator('[id*="sac-suggestion-row"]')).toHaveCount(20)
const optionstext=await page.locator('[id*="sac-suggestion-row"]').allTextContents()
console.log(optionstext)
await expect(page.locator('[id*="sac-suggestion-row"]', {hasText:"bookmark"}).first()).toBeVisible()
const options= await page.locator('[id*="sac-suggestion-row"]').all()

for(const option of options){
const text= await option.textContent();
if(text && text.includes("bookmark")){
await option.click();
break;
}
}
})
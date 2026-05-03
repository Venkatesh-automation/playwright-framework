import {test,Browser,firefox,Page, BrowserContext} from"@playwright/test";
import { btoa } from "buffer";


test("Basic authentication using playwright",async()=>{
const browser:Browser= await firefox.launch({headless:false})
const context:BrowserContext= await browser.newContext();
const page:Page= await context.newPage();

const username="admin";
const password="admin"
const authheader="Basic " +btoa(username+':'+ password);
console.log(authheader)
page.setExtraHTTPHeaders({Authorization:authheader});
await page.goto("https://the-internet.hackerearth.com/basic_auth")
})
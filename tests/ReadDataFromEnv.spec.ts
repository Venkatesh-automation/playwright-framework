import {test} from "@playwright/test";
import dotenv from"dotenv";

// load the env file
dotenv.config({path:'TestData/.env.qa'})
test("read Data from env folder",async({page})=>{

//process.env
const urlApplication=process.env.url as string

console.log(urlApplication)
await page.goto(urlApplication)
})
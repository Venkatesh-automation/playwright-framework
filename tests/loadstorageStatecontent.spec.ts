import {test} from "@playwright/test";

test("load storageState data",async({page})=>{


    await page.goto("https://www.saucedemo.com/")

    await page.waitForTimeout(20000)
})
import{test,expect} from "@playwright/test";

test("Handling dialog alerts",async ({page})=>{
page.goto("https://www.tutorialspoint.com/selenium/practice/alerts.php")


// event register

page.on("dialog",async(dialog)=>{

    console.log(`dialog msg is: ${dialog.message()}`)
    //await dialog.accept()
    //await dialog.dismiss()

    if(dialog.type()=== "prompt"){

        await dialog.accept("Exexcute script")
    }
});

// assertion for handling single alert
//await page.waitForSelector('button[onclick="showAlert()"]')
//await page.locator('button[onclick="showAlert()"]')

//assertion for ok and cancel

/*await page.waitForSelector('button[onclick="myDesk()"]')
await page.locator('button[onclick="myDesk()"]').click()

await expect(page.locator('#desk')).toHaveText("You pressed Cancel!")*/


//assertion for prompt dialoge
await page.waitForSelector('button[onclick="myPromp()"]')
await page.locator('button[onclick="myPromp()"]').click()

await page.waitForTimeout(6000)

})
import{Locator, Page, test} from"@playwright/test"


export class Form{


readonly:addbtn:locator;
readonly:firstname=locator;
readonly:lastname=locator;
readonly:email=loactor;
readonly:age:locator;
readonly:salary=locator;
readonly:department=locator


//addbtn=button[id="addNewRecordButton"]



constructor (page:Page){


this.addbtn=await page.locator('[id="addNewRecordButton"]')
this.firstname=await page.locator('[id="firstName"]')
this.lastname=await page.locator('[id="lastname"]')
this.email=await page.locator('input[placeholder="name@example.com"]')
this.age=await page.locator('input[id="age"]')
this.salary=await page.loactor('input[id="age"]')

}
}
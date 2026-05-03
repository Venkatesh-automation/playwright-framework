//  webtable

//  <table>-- whole table
//   <thead>-- table Header
//  <tr> -- table row
//  <td>-- table Data
//  <tbody> -- table body


import {test,expect} from "@playwright/test"

test("Handling web table", async({page})=>{

await page.goto("https://letcode.in/table")
// await expect(page.locator("#shopping")).toBeVisible()
// const rows = await page.locator("#shopping tbody tr").count()
// console.log(`number of rows in the table: ${rows}`)
// expect(rows).toBe(4)
// const cols= await page.locator("#shopping thead tr th").count()
// console.log(`number of coloumns in a table is : ${cols}`)
// expect(cols).toBe(2)
// const itemName= await page.locator("#shopping tbody tr:nth-child(2) td:nth-child(1)").textContent()
// console.log(itemName)
// expect(itemName).toBe('Apple')


// const itemPrice= await page.locator("#shopping tr:nth-child(2) td:nth-child(2)").textContent()
// console.log(itemPrice)
// expect(itemPrice).toBe('180')

// //validate colum names

// const colums=["Items","Price"]
// const columstextContext=await page.locator("#shopping thead tr th").allTextContents()
// //console.log(`colum names are : ${columstextContext}`)
// expect(columstextContext).toEqual(colums)

// await expect(page.locator("#simpletable")).toBeVisible()
// const name="Koushik";
// const row = page.locator("#simpletable tbody tr").filter({hasText:name})
// row.locator('//input[@type="checkbox"]').check()
// await expect(row.locator('//input[@type="checkbox"]')).toBeChecked()

const names=["Koushik","Yashwanth","Iron"]

for(const name of names){

const row = page.locator("#simpletable tbody tr").filter({hasText:name})
await row.locator('//input[@type="checkbox"]').check()

}

for(const name of names){

const row = page.locator("#simpletable tbody tr").filter({hasText:name})
await expect(row.locator('//input[@type="checkbox"]')).toBeChecked

}

})
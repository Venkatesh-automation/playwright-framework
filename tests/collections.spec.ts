import {test,expect} from"@playwright/test";


test("Demonstrate array",async({page})=>{

    await page.goto("https://www.saucedemo.com/")
    await page.fill("#user-name","standard_user")
    await page.fill("#password","secret_sauce")
    await page.click('input[type="submit"]')

    const productNames=await page.locator(".inventory_item_name").allTextContents()
    console.log(productNames)

    await expect(productNames[0]).toContain("Sauce Labs Backpack")
    await expect(productNames.length).toBe(6)

    for(let product of productNames){
    
   console.log(product)
    }
})


test("set example",async({page})=>{

    await page.goto("https://www.flipkart.com/")
    await page.locator('input[name="q"]').first().fill("laptop")
    await page.keyboard.press("Enter")
    await page.waitForTimeout(5000)

    const productList=await page.locator(".RG5Slk").allTextContents()
    console.log(productList)

    const productBrandNames=productList.map((ele)=>ele.split(" ")[0]);
    console.log(productBrandNames)

    const uniquebrandNames=new Set(productBrandNames)
    console.log(uniquebrandNames)
})

test.only("map example",async({page})=>{
await page.goto("https://www.flipkart.com/")
await page.locator('input[name="q"]').first().fill("laptop")
await page.keyboard.press("Enter")
await page.waitForTimeout(5000)

const productcart= await page.locator(".jIjQ8S")
const count= await productcart.count();
console.log(count)

const productMap=new Map<string,string>()

for(let i=0;i<count;i++){

const cards=productcart.nth(i)
const nameLocator=cards.locator('.RG5Slk')
const priceLocator=cards.locator(".hZ3P6w.DeU9vF")

const nameText=(await nameLocator.textContent())?.trim().split(' ')[0]
const priceText=(await priceLocator.textContent())?.trim()

if(nameText && priceText){

    productMap.set(nameText,priceText)
}

}
console.log("productMap is", productMap)


const someproduct="Lenovo"
if(productMap.has(someproduct)){
    console.log(`${someproduct} price is ${productMap.get(someproduct)}`)
}
for(const[product,price] of productMap){

    console.log(`product: ${product}, price:${price}`)
}
})


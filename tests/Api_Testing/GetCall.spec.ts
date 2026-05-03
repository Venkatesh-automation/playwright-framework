import{ expect, test } from '@playwright/test';
import { request } from 'http';


test("retrive data using get call",async({request})=>{

        const response= await request.get("https://restful-booker.herokuapp.com/booking/")
console.log(await response.json())
})



test("retrive Api data from particular id",async({request})=>{

        const response1 = await request.get("/booking/361")

//console.log(await response1.json())
expect(response1.status()).toBe(200)
expect(response1.ok()).toBeTruthy()
expect(await response1.json()).toMatchObject({
  firstname: 'John',
  lastname: 'Smith',
  totalprice: 111,
  depositpaid: true,
  bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
  additionalneeds: 'Breakfast'
})

const jsonresp= await response1.json()
expect(jsonresp.firstname).toEqual("John")
})




test("retrive api data from passing query parameters",async({request})=>{

     const response1 =await request.get("/booking?firstname=Josh&lastname=Allen")
console.log(await response1.json())
})


test("retrive api data from passing query parameters using key value pairs",async({request})=>{

     const response1 =await request.get("/booking",{
       params:{
        firstname:"Josh",
        lastname:"Allen"
       }
})
console.log(await response1.json())
expect(response1.status()).toBe(200)

})

test("Api with ui verification",async({request,page})=>{

const response2 = await request.get("https://api.demoblaze.com/entries")
const jsonresp2=await response2.json()
console.log(jsonresp2.Items[0].title)
await page.goto("https://api.demoblaze.com/entries")
})



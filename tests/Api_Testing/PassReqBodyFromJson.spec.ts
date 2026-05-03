import { test,expect } from "@playwright/test";
import CreateUser from "../../TestData/CreateUser.json"
test("Pass Request body from json for post call",async({request})=>{
const postresp=await request.post("https://restful-booker.herokuapp.com/booking",{

data:
{
    "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}


})
const jsonpost = await postresp.json() 
console.log(jsonpost)
expect(postresp.status()).toBe(200)
expect(jsonpost.booking).toMatchObject({

        "firstname": "Jim",
        "lastname": "Brown",
        "totalprice": 111,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2018-01-01",
            "checkout": "2019-01-01"
        },
        "additionalneeds": "Breakfast"
    

})
expect(jsonpost.booking.additionalneeds).toEqual("Breakfast")

})



test("How to read and validate data from json file", async({request})=>{
const resp= await request.post('https://restful-booker.herokuapp.com/booking',{
data:CreateUser
})

const jsonresp3= await resp.json()
expect(jsonresp3.booking.additionalneeds).toEqual(CreateUser.additionalneeds)
expect(resp.status()).toBe(200)

})
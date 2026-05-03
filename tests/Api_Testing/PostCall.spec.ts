import{test,expect} from '@playwright/test'
import { ok } from 'assert/strict';
test("Create new resource using post call",async({request})=>{

const response = await request.post("/booking",{


data:{
    "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
},


})

const jsonresp = await response.json();
console.log(jsonresp)


// expect(jsonresp.status()).toBe(200)
// expect(jsonresp.statusText()).toBe(ok)
// expect(jsonresp.booking).toMatchObject({

//     "firstname": "Jim",
//         "lastname": "Brown",
//         "totalprice": 111,
//         "depositpaid": true,
//         "bookingdates": {
//             "checkin": "2018-01-01",
//             "checkout": "2019-01-01"
//         },
//         "additionalneeds": "Breakfast"
//     })

    expect(jsonresp.booking.additionalneeds).toEqual("Breakfast")
})



test("Api with ui validation using post call",async({request})=>{
    const resp2 =await request.post("https://api.demoblaze.com/addtocart",{
    data:{"id":"23f80629-7ac7-88e0-9acf-f9d5d6ada0d6","cookie":"user=14d537d7-81c0-3536-e213-46d2369a72a6","prod_id":1,"flag":false}
    })
expect(resp2.status()).toBe(200)
})




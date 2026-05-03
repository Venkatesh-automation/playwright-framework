import{expect, test} from "@playwright/test";
import { ok } from "assert";

test("Api testing-Put Call",async({request})=>{
   const putresp=await request.put("https://restful-booker.herokuapp.com/booking/1",{

    headers:{


        Authorization:"Basic YWRtaW46cGFzc3dvcmQxMjM="
    },

data:{
    "firstname" : "Venkatesh",
    "lastname" : "Marriboina",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
},

   })

const jsonresp=await putresp.json();
console.log(jsonresp);
expect(putresp.status()).toBe(200);
expect(putresp.statusText()).toBe("OK")
expect(putresp.ok()).toBeTruthy()
//Get call just to check updated response
expect(jsonresp.toMatchObject({
    
    "firstname" : "Madhuri",
    "lastname" : "Marriboina",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}))

    
expect(jsonresp.firstname).toEqual("Venkatesh")

const getresp=await request.get("https://restful-booker.herokuapp.com/booking/1")
console.log(getresp)



const jsonresp1=await getresp.json();
expect(jsonresp1.status()).toBe(200)
expect(jsonresp1).toMatchObject({
    
    "firstname": "Madhuri",
    "lastname": "Marriboina",
    "totalprice": 111,
    "depositpaid": true,
    "bookingdates": {
        "checkin": "2018-01-01",
        "checkout": "2019-01-01"
    },
    "additionalneeds": "Breakfast"

})
})
import{test,request, expect} from"@playwright/test";

//test("Authentication with Api key",async({request})=>{
// const putauthresp=await request.put("https://restful-booker.herokuapp.com/booking/1",{

// data:

// {
//     "firstname" : "Venkatesh",
//     "lastname" : "Brown",
//     "totalprice" : 111,
//     "depositpaid" : true,
//     "bookingdates" : {
//         "checkin" : "2018-01-01",
//         "checkout" : "2019-01-01"
//     },
//     "additionalneeds" : "Breakfast"
// },

// headers:{

//     Authorization:"Basic YWRtaW46cGFzc3dvcmQxMjM="
// }

// })

// expect(putauthresp.status()).toBe(200)
//})


let tokenvalue:any;
test.beforeAll("Basic Auth",async({request})=>{
    const tokenresp = await request.post("https://restful-booker.herokuapp.com/auth",{


        data:{


            username:"admin",
            password:"password123"
        }

    }) 
tokenvalue= (await tokenresp.json()).token;
console.log(tokenvalue)
})

test("Authentication of put call using basic auth",async({request})=>{

   const putresp =await request.put("  https://restful-booker.herokuapp.com/booking/1",{

headers:{

    Cookie: "token=" + tokenvalue,
},

data:
{
    "firstname" : "James",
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

expect(putresp.status()).toBe(200)
})


test("Authentication of delete call using basic auth",async({request})=>{

   const delresp =await request.put("  https://restful-booker.herokuapp.com/booking/1",{

headers:{

    Cookie: "token=" + tokenvalue,
}

   })

   expect(delresp.status()).toBe(201)

   })
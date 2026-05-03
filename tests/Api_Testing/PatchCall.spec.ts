import{test,expect} from'@playwright/test';
import { ok } from 'assert';

test("update partial updates using patch call",async({request})=>{

const patchresp =await request.patch("https://restful-booker.herokuapp.com/booking/1",{

headers:{

    Authorization:"Basic YWRtaW46cGFzc3dvcmQxMjM="
},

data:{

    "firstname" : "venkat",
    "lastname" : "jessi",

},

})

const jsonresp2 = await patchresp.json()
console.log(jsonresp2)
expect(patchresp.status()).toBe(200)
expect(patchresp.statusText()).toEqual("OK")
expect(jsonresp2.toMatchObject({

       "firstname" : "venkat",
       "lastname" : "jessi",

}))
})
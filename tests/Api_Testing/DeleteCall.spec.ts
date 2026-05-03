import{expect, test} from"@playwright/test";
import { request } from "http";
test("Delete call for api testing", async({request})=>{

const delresp= await request.delete("/booking/1")
console.log(delresp)

expect(delresp.status()).toBe(201)

const delrespText = await delresp.text()

console.log(delrespText)
expect(delrespText).toEqual("Created")


// verify that particular user is deleted or not using get call
 const getresp = await request.get("/https://restful-booker.herokuapp.com/booking/1");
 console.log(getresp.status())
expect(getresp.status).toBe(404)

})
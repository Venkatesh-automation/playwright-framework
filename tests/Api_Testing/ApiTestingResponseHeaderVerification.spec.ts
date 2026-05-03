import{test,expect} from"@playwright/test";

test("Validating Api response headrers",async({request})=>{
const getresp=await request.get("https://restful-booker.herokuapp.com/booking/1")
const headervalues= getresp.headers()
console.log(headervalues)
expect(headervalues.server).toEqual( 'Heroku')
console.log("*****************************************************")

const headersvalueArray=getresp.headersArray()
console.log(headersvalueArray)
expect(headersvalueArray.length).toBe(10)
})
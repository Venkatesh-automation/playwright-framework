import {test,expect} from'./Fixtures/auth.fixture'

test("Read custom-fixture data",async({loggedInUser})=>{


await loggedInUser.click("#add-to-cart-sauce-labs-backpack")
await loggedInUser.click(".shopping_cart_container")

})

// add-to-cart-sauce-labs-backpack
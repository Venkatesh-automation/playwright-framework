import {test,Page,Browser} from '@playwright/test';
import { chromium } from '@playwright/test';


test("perform dblclick,rightclick,shift+click operations",async()=>{

const browser:Browser= await chromium.launch({headless:false})
const page:Page= await browser.newPage()
//double click
await page.goto("https://demo.guru99.com/test/simple_context_menu.html")
await page.getByText("Double-Click Me To See Alert").dblclick()

//rightclick or contextclick
await page.goto("https://demo.guru99.com/test/simple_context_menu.html")
await page.getByText("Right Click Me").click({button:"right"})

//shift + Click 
await page.goto("https:the-internet.herokapp.com/shift_content")
await page.getByText("Example-1: Menu-context").click({modifiers:["Shift"]})
})




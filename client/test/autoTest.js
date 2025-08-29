import {chromium} from 'playwright'

(async () =>{
 const browser = await chromium.launch({headless: false});
 const page = await browser.newPage();
 await page.goto("http://localhost:5173/login")
//  setTimeout(()=>{browser.close()}, 3000)
const userId =  await page.locator("input#userId");
if(userId){
    await userId.fill("admin123");
}
const password =  await page.locator("input#password");
if(password){
    await password.fill("Admin@123");
    const button = await page.locator("button:has-text('Log in')");
    if(button){
       await  button.click()
     const menu = await page.locator("span:has-text('Data Entries')")[1];
     if(menu) {
        await menu.click();
        console.log("clicked");
     }
    }
}
})()
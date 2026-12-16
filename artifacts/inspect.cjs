/* eslint-disable @typescript-eslint/no-require-imports */
const {chromium}=require('C:/Users/rayaa/AppData/Local/npm-cache/_npx/420ff84f11983ee5/node_modules/playwright');
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1440,height:900}});
page.on('pageerror',e=>console.log('ERROR',e.message));page.on('console',m=>{if(m.type()==='warning'||m.type()==='error')console.log(m.type(),m.text())});
await page.goto('http://localhost:3000');await page.waitForTimeout(18000);await page.screenshot({path:'artifacts/hero-desktop.png'});
console.log(await page.locator('canvas').evaluateAll(xs=>xs.map(x=>({w:x.clientWidth,h:x.clientHeight}))));
await browser.close();
})();



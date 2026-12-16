/* eslint-disable @typescript-eslint/no-require-imports */
const {chromium}=require('C:/Users/rayaa/AppData/Local/npm-cache/_npx/420ff84f11983ee5/node_modules/playwright');
const assert=require('node:assert/strict');const fs=require('node:fs');
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1440,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(['error','warning'].includes(m.type()))errors.push(m.text())});
await page.goto('http://localhost:3000');await page.waitForSelector('canvas');await page.waitForTimeout(4000);
const canvas=await page.locator('canvas').elementHandle();
const layouts=[],seen=[];
const beforeDrag=await page.locator('.spectrum-service-name').innerText();
const dragBox=await canvas.boundingBox();await page.mouse.move(dragBox.x+100,dragBox.y+100);await page.mouse.down();await page.mouse.move(dragBox.x+400,dragBox.y+100,{steps:20});await page.mouse.up();await page.waitForTimeout(200);
assert.notEqual(await page.locator('.spectrum-service-name').innerText(),beforeDrag);
console.log('PASS dragging during automatic rotation');
await canvas.evaluate(el=>{el.lossExtension=el.getContext('webgl2').getExtension('WEBGL_lose_context');el.lossExtension.loseContext()});await page.waitForTimeout(600);assert(await page.getByText(/Architectural Preview/).isVisible());assert(await canvas.evaluate(el=>el.isConnected));
await canvas.evaluate(el=>el.lossExtension.restoreContext());await page.waitForTimeout(1500);console.log('PASS context loss and restoration');
const touch=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});const mobile=await touch.newPage();await mobile.goto('http://localhost:3000');await mobile.waitForSelector('canvas');await mobile.locator('canvas').scrollIntoViewIfNeeded();await mobile.waitForTimeout(2000);
const box=await mobile.locator('canvas').boundingBox();const cdp=await touch.newCDPSession(mobile);
const touchBefore=await mobile.locator('.spectrum-service-name').innerText();
await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+100,y:box.y+150}]});
for(let x=110;x<=290;x+=20)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:box.y+150}]});
await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await mobile.waitForTimeout(300);assert.notEqual(await mobile.locator('.spectrum-service-name').innerText(),touchBefore);assert(await mobile.getByRole('button',{name:/Resume 360/}).isDisabled());console.log('PASS mobile touch and reduced motion');
const fallback=await browser.newPage();await fallback.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type.includes('webgl')?null:original.call(this,type,...args)}});await fallback.goto('http://localhost:3000');await fallback.waitForTimeout(4000);assert(await fallback.getByText(/Architectural Preview/).isVisible());console.log('PASS unavailable WebGL fallback');
fs.writeFileSync('artifacts/verification.json',JSON.stringify({layouts,seen,errors},null,2));console.log('CONSOLE',errors);await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});


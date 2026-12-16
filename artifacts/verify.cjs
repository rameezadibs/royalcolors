/* eslint-disable @typescript-eslint/no-require-imports */
const {chromium}=require('C:/Users/rayaa/AppData/Local/npm-cache/_npx/420ff84f11983ee5/node_modules/playwright');
const assert=require('node:assert/strict');const fs=require('node:fs');
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1440,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(['error','warning'].includes(m.type()))errors.push(m.text())});
await page.goto('http://localhost:3000');await page.waitForSelector('canvas');await page.waitForTimeout(4000);
const canvas=await page.locator('canvas').elementHandle();
const selectors=page.locator('button[aria-pressed]');
await page.getByRole('button',{name:/Pause 360/}).click();
for(let i=0;i<8;i++){await selectors.nth(i).click();await page.mouse.move(10,10);await page.waitForTimeout(1400);assert.equal(await selectors.nth(i).getAttribute('aria-pressed'),'true');assert(await canvas.evaluate(el=>el.isConnected));}
console.log('PASS all eight selections and persistent Canvas');
for(const i of [3,7,0,6,1,5])await selectors.nth(i).click();
await page.mouse.move(10,10);await page.waitForTimeout(1600);assert.equal(await selectors.nth(5).getAttribute('aria-pressed'),'true');
await page.getByRole('button',{name:'Next service face',exact:true}).click();await page.waitForTimeout(1500);assert.equal(await selectors.nth(6).getAttribute('aria-pressed'),'true');
await page.getByRole('button',{name:'Previous service face',exact:true}).click();await page.waitForTimeout(1500);assert.equal(await selectors.nth(5).getAttribute('aria-pressed'),'true');
console.log('PASS rapid switching and previous/next');
for(const dx of [350,-500]){const box=await canvas.boundingBox();await page.mouse.move(box.x+box.width/2,box.y+box.height/2);await page.mouse.down();await page.mouse.move(box.x+box.width/2+dx,box.y+box.height/2,{steps:20});await page.mouse.up();assert(await canvas.evaluate(el=>el.isConnected));}
console.log('PASS drag both directions');
const layouts=[];
for(const [width,height] of [[1920,1080],[1728,1117],[1600,900],[1440,900],[1366,768],[1280,720],[768,1024],[390,844]]){
await page.setViewportSize({width,height});await page.waitForTimeout(600);
const result=await page.evaluate(()=>{const c=document.querySelector('canvas').getBoundingClientRect(),bar=document.querySelector('.spectrum-controls').getBoundingClientRect();return {width:innerWidth,height:innerHeight,canvas:[c.width,c.height],overlap:c.bottom>bar.top+1,overflow:document.documentElement.scrollWidth>innerWidth,footer:document.querySelector('footer').getBoundingClientRect().bottom}});
assert(!result.overflow);assert(!result.overlap);assert(result.canvas[1]>300);layouts.push(result);
await page.screenshot({path:'artifacts/hero-'+width+'.png',fullPage:true});
}
console.log('PASS eight responsive sizes',JSON.stringify(layouts));
await page.setViewportSize({width:1440,height:900});await page.getByRole('button',{name:/Resume 360/}).click();await page.mouse.move(10,10);
const seen=[];for(let i=0;i<18;i++){await page.waitForTimeout(5000);seen.push(await page.locator('.spectrum-service-name').innerText());assert(await canvas.evaluate(el=>el.isConnected));}
assert(new Set(seen).size===8);console.log('PASS 90 seconds automatic rotation',seen);
await page.getByRole('button',{name:/Pause 360/}).click();const before=await page.locator('.spectrum-service-name').innerText();await page.waitForTimeout(2000);assert.equal(await page.locator('.spectrum-service-name').innerText(),before);
await canvas.evaluate(el=>{el.lossExtension=el.getContext('webgl2').getExtension('WEBGL_lose_context');el.lossExtension.loseContext()});await page.waitForTimeout(600);assert(await page.getByText(/Architectural Preview/).isVisible());assert(await canvas.evaluate(el=>el.isConnected));
await canvas.evaluate(el=>el.lossExtension.restoreContext());await page.waitForTimeout(1500);console.log('PASS context loss and restoration');
const touch=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});const mobile=await touch.newPage();await mobile.goto('http://localhost:3000');await mobile.waitForSelector('canvas');await mobile.locator('canvas').scrollIntoViewIfNeeded();await mobile.waitForTimeout(2000);
const box=await mobile.locator('canvas').boundingBox();const cdp=await touch.newCDPSession(mobile);
await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+100,y:box.y+150}]});
for(let x=110;x<=290;x+=20)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:box.y+150}]});
await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});assert(await mobile.getByRole('button',{name:/Resume 360/}).isDisabled());console.log('PASS mobile touch and reduced motion');
const fallback=await browser.newPage();await fallback.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type.includes('webgl')?null:original.call(this,type,...args)}});await fallback.goto('http://localhost:3000');await fallback.waitForTimeout(4000);assert(await fallback.getByText(/Architectural Preview/).isVisible());console.log('PASS unavailable WebGL fallback');
fs.writeFileSync('artifacts/verification.json',JSON.stringify({layouts,seen,errors},null,2));console.log('CONSOLE',errors);await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});


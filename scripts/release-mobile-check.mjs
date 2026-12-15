import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const base='https://aoktaykilinc.github.io/auto-repair-cost-benchmarks/';
const pages=['fee-and-overlap-calculator.html','ppi-repair-negotiation-calculator.html','adas-calibration-cost-guide.html','oem-vs-aftermarket-parts-guide.html'];
const browser=await chromium.launch({headless:true});
try {
 for(const path of pages) for(const width of [375,390,960]){
  const page=await browser.newPage({viewport:{width,height:844},deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  const response=await page.goto(base+path,{waitUntil:'domcontentloaded'});
  assert.equal(response.status(),200);
  const metrics=await page.evaluate(()=>{
   const root=document.documentElement;
   return {viewport:innerWidth,scrollWidth:root.scrollWidth,
    controls:[...document.querySelectorAll('input,select,button,.cta,.fields,.grid')].filter(e=>{const r=e.getBoundingClientRect();return r.width && (r.right>innerWidth+1||r.left< -1);}).map(e=>e.id||e.className),
    tableWrappers:[...document.querySelectorAll('.table-wrap')].map(e=>({client:e.clientWidth,scroll:e.scrollWidth,right:e.getBoundingClientRect().right})),
    documentHeight:root.scrollHeight,
    tableTopPct:100*(document.querySelector('table').getBoundingClientRect().top+scrollY)/root.scrollHeight,
    tableBottomPct:100*(document.querySelector('table').getBoundingClientRect().bottom+scrollY)/root.scrollHeight};
  });
  assert(metrics.scrollWidth<=width+1,JSON.stringify(metrics));
  assert.equal(metrics.controls.length,0,JSON.stringify(metrics));
  assert(metrics.tableWrappers.every(x=>x.right<=width+1));
  if(path.startsWith('ppi')){
   assert(metrics.tableBottomPct<=30,'PPI table bottom exceeds first 30%: '+metrics.tableBottomPct);
   await page.locator('#p-example').click();
   assert.match(await page.locator('#p-result').innerText(),/USD\s*10,950\.00\s*–\s*USD\s*11,350\.00/);
   await page.locator('#p-routine').check();
   assert.match(await page.locator('#p-result').innerText(),/USD\s*10,750\.00\s*–\s*USD\s*11,250\.00/);
   await page.locator('#p-currency').selectOption('CAD');
   assert.match(await page.locator('#p-result').innerText(),/incomplete/);
   await page.locator('#p-example').click();
   assert.match(await page.locator('#p-result').innerText(),/CAD\s*10,950\.00/);
  }else if(path.startsWith('adas')){
   await page.locator('#a-method').selectOption('static');
   await page.locator('#a-quote').fill('400');
   assert.match(await page.locator('#a-result').innerText(),/Within the published range/);
   await page.locator('#a-other').fill('50');
   assert.match(await page.locator('#a-result').innerText(),/USD\s*450\.00/);
   await page.locator('#a-currency').selectOption('CAD');
   await page.locator('#a-method').selectOption('dual');
   await page.locator('#a-quote').fill('600');
   assert.match(await page.locator('#a-result').innerText(),/CAD\s*50\.00 above/);
   await page.locator('#a-system').selectOption('radar');
   assert.match(await page.locator('#a-result').innerText(),/No directly comparable reference/);
  }else if(path.startsWith('oem')){
   assert.equal(metrics.scrollWidth,width,JSON.stringify(metrics));
   assert(metrics.tableBottomPct<=30,'OEM table bottom exceeds first 30%: '+metrics.tableBottomPct);
   await page.locator('#opc-example').click();
   assert.match(await page.locator('#opc-total').innerText(),/USD\s*320\.00 lower/);
   assert.match(await page.locator('#opc-total').innerText(),/2\.00×/);
   assert.match(await page.locator('#opc-ratio').innerText(),/1\.20× basis; difference from retail reference \+20\.00%/);
   assert.match(await page.locator('#opc-warranty').innerText(),/Alternative is 12 months longer/);
   await page.locator('#opc-match').uncheck();
   assert.match(await page.locator('#opc-total').innerText(),/Confirm same scope/);
   await page.locator('#opc-basis').selectOption('cost');
   await page.locator('#o-ref').fill('400');
   assert.match(await page.locator('#opc-ratio').innerText(),/markup on documented cost \+50\.00%/);
   await page.locator('#o-ref').fill('0');
   assert.match(await page.locator('#opc-ratio').innerText(),/positive matching basis/);
   await page.locator('#opc-currency').selectOption('CAD');
   assert.match(await page.locator('#opc-total').innerText(),/Incomplete/);
   await page.locator('#opc-example').click();
   assert.match(await page.locator('#opc-total').innerText(),/CAD\s*320\.00 lower/);
   await page.locator('#opc-reset').click();
   assert.match(await page.locator('#opc-total').innerText(),/Incomplete/);
  }else {
   await page.locator('#fc-base').fill('600');await page.locator('#fc-fee').fill('40');
   assert.match(await page.locator('#fc-fee-result').innerText(),/USD\s*30\.00/);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS', path, width, JSON.stringify(metrics));await page.close();
 }
} finally {await browser.close();}

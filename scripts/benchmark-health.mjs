import { readFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
const root='https://aoktaykilinc.github.io/auto-repair-cost-benchmarks/';
const xml=await readFile(new URL('../sitemap.xml',import.meta.url),'utf8');
assert(xml.includes('<urlset')&&xml.includes('</urlset>'),'sitemap.xml needs a urlset');
const locations=[...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(m=>m[1].replace(/&amp;/g,'&'));
assert(locations.length>=1,'sitemap.xml has no URLs');
assert(new Set(locations).size===locations.length,'Duplicate sitemap location');
const allURLs=locations.map(raw=>{
  const url=new URL(raw);
  assert(url.href.startsWith(root),'URL outside exact GitHub Pages base: '+raw);
  assert(url.protocol==='https:','Only HTTPS URLs permitted: '+raw);
  return url.href;
});
let failures=0;
for(const url of allURLs){
  try{
    const response=await fetch(url,{headers:{'User-Agent':'BenchmarkHealth/1.0'},signal:AbortSignal.timeout(20000),redirect:'follow'});
    assert(response.status===200,'HTTP '+response.status);
    const type=response.headers.get('content-type')||'';
    const body=await response.text();
    assert(body.length>0,'empty response');
    if(url.endsWith('.json')){
      assert(/json/i.test(type)||body.trimStart().startsWith('{')||body.trimStart().startsWith('['),'expected JSON');
      JSON.parse(body);
    }else{
      assert(/<html[\s>]/i.test(body),'expected rendered HTML');
      const links=[...body.matchAll(/<link\b[^>]*>/gi)].map(m=>m[0]);
      const canonical=links.find(tag=>/\brel\s*=\s*["']canonical["']/i.test(tag)||/\brel\s*=\s*canonical(?:\s|>)/i.test(tag));
      assert(canonical,'missing canonical link');
      const href=canonical.match(/\bhref\s*=\s*["']([^"']+)["']/i)?.[1];
      assert(href,'canonical has no href');
      const normal=u=>new URL(u,url).href.replace(/\/$/,'');
      assert(normal(href)===normal(url),'canonical mismatch: '+href);
      const blocks=[...body.matchAll(/<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
      for(const block of blocks){
        const json=JSON.parse(block[1]);
        assert(json&&typeof json==='object','JSON-LD must be an object');
        assert(json['@context']||json['@graph'],'JSON-LD missing @context/@graph');
      }
    }
    console.log('PASS',url);
  }catch(error){failures++;console.error('FAIL',url,error.message);}
}
console.log(allURLs.length+' sitemap URLs checked; '+failures+' failed');
if(failures)process.exitCode=1;

const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch();
 try{
  const page=await browser.newPage({viewport:{width:360,height:810}});
  page.setDefaultTimeout(2500);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const site=process.env.SITE||require('node:url').pathToFileURL(__dirname+'/../web/').href;
  page.on('request',r=>{if(r.method()!=='GET'||!r.url().startsWith(site))errors.push(r.url())});
  await page.goto(process.env.SITE||site+'index.html');
  const versions=await page.evaluate(()=>decks.map(d=>[d.id,d.questions.map(q=>q.id)]));
  assert.equal(versions.length,28);
  const card=page.locator('#card');
  const click=s=>page.locator(s).first().click();
  const go=()=>click('.primary');
  let count=0;
  for(const [id,items] of versions){
    await page.selectOption('select',id);await go();
    const seen=[];
    for(let i=0;i<items.length;i++){
      const item=await card.getAttribute('data-id');
      seen.push(item);
      const text=await card.innerText();
      assert.doesNotMatch(text,/undefined|\{[A-Z_]+\}/);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id);
      if(item==='before')assert.doesNotMatch(text,/Democratic|Republican/);
      if(item==='after'){
        assert.match(text,/Group 1 consists of Democratic/);
        await page.screenshot({path:'/work/policy.png',fullPage:true});
      }
      if(item.startsWith('split'))assert.match(await page.locator('#status').innerText(),/No payments/);
      await page.evaluate(()=>{document.querySelector('input').click();document.querySelector('.primary').click()});
      count++;
    }
    assert.deepEqual(seen.sort(),items.sort());
    assert.match(await card.innerText(),/Answers cleared/);await go();
  }
  for(const party of [4,7]){
    await page.selectOption('select','veil');await click('.nav button');
    for(const n of [1,party,2,2,1,1]){
      await click('input[value="'+n+'"]');await go();
    }
    if(party===4){assert.match(await card.innerText(),/qualify/);await go()}
    else{
      await click('.nav button');await click('.nav button');
      assert.match(await card.innerText(),/Group 1 consists of Republican/);
    }
  }
  assert.deepEqual(errors,[]);
  console.log(versions.length,'versions,',count,'questions, screening and reveal checks passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

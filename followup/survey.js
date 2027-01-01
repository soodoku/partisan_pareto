'use strict';
const card=document.querySelector('#card'), statusBar=document.querySelector('#status');
const answers=new Map();
let deck=decks.find(d=>d.id===location.hash.slice(1))||decks[0];
function add(tag,text,parent=card,cls=''){
  const node=document.createElement(tag);
  node.className=cls;node.textContent=text;parent.append(node);return node;
}
function button(label,action,parent,cls){
  const b=add('button',label,parent,cls);b.type='button';b.onclick=action;
}
function clear(title){
  card.replaceChildren();card.focus();window.scrollTo(0,0);
  statusBar.textContent=title;delete card.dataset.id;
}
function menu(){
  answers.clear();clear('Questionnaire review');
  add('h1','Try a study');
  add('p','Choose one version to review. Use sample answers. No answers are saved and no money changes hands.');
  const label=add('label','Study and version');
  const select=add('select','',label);
  for(const d of decks)select.add(new Option(d.module+' · '+d.label,d.id));
  select.value=deck.id;
  const note=add('p','',card,'note');
  function choose(){
    deck=decks.find(d=>d.id===select.value);
    note.textContent='Example answers use a U.S. adult born in January who identifies as a Democrat and is '+(deck.eligible==='black'?'Black':'White')+'.';
  }
  select.onchange=choose;choose();
  const nav=add('div','',card,'nav');
  button('Start with screening',()=>ask(screening,0,true),nav);
  button('Try example →',()=>{
    answers.set('party',1);answers.set('month',1);answers.set('race',deck.eligible==='black'?2:1);
    answers.set('us_adult',1);begin();
  },nav,'primary');
}
function end(msg){
  answers.clear();clear('Review complete');
  add('h1',msg);
  if(msg.startsWith('Thank')&&deck.module!=='3')
    add('p','The plans described in this survey are hypothetical and were written by researchers.');
  add('p','Answers cleared. Nothing was submitted or paid.');
  button('Review another version',menu,card,'primary');
}
function begin(){
  const party=answers.get('party'),month=answers.get('month'),race=answers.get('race');
  const dem=[1,2,3].includes(party), partisan=dem||[5,6,7].includes(party);
  const ok={partisan,partisan_month:partisan,adult:true,white:race===1,black:race===2};
  if(!ok[deck.eligible]||(!deck.module.startsWith('2')&&!(month>=1&&month<=12)))
    return end('These answers don’t qualify for this version.');
  const tokens={};
  function pair(key,first,a,b){
    tokens['OWN'+key]=first?a:b;tokens['OTHER'+key]=first?b:a;
  }
  pair('',dem,'Democratic','Republican');
  pair('_STATE',dem,'blue','red');
  pair('_RACE',race===1,'White','Black');
  pair('_MONTH',month%2,'odd-numbered months (Jan., Mar., May, July, Sept., Nov.)',
    'even-numbered months (Feb., Apr., June, Aug., Oct., Dec.)');
  const fill=s=>s.replace(/\{([A-Z_]+)\}/g,(_,k)=>tokens[k]);
  const rows=deck.questions.filter(q=>q.order==='shuffle_rows');
  const sequence=deck.questions.map(item=>{
    const q=item.order==='shuffle_rows'?rows.splice(Math.floor(Math.random()*rows.length),1)[0]:item;
    const options=q.options.map(fill);
    if(q.order==='reverse_random'&&Math.random()<0.5)options.reverse();
    return {...q,text:fill(q.text),card:fill(q.card),options};
  });
  ask(sequence,0,false);
}
function ask(items,i,screen){
  if(i===items.length)return screen?begin():end('Thank you for trying this version.');
  const q=items[i];
  clear((screen?'Screening':deck.module==='3'?'Example only · No payments':'Policy choices')+' · '+(i+1)+' of '+items.length);
  card.dataset.id=q.id;
  if(q.card){
    const scene=add('div','',card,'scene');
    if(['before','after'].includes(q.id)){
      const [intro,...plans]=q.card.split(/ (?=Under Plan [AB],)/);
      add('div',intro,scene);
      for(const plan of plans)add('p',plan,scene,'plan');
    }else scene.textContent=q.card;
  }
  add('h1',q.text).id='prompt';
  const form=add('form','');form.setAttribute('aria-labelledby','prompt');form.autocomplete='off';
  const list=add('div','',form,'list');
  q.options.forEach((option,j)=>{
    const label=add('label','',list,'choice');
    const radio=add('input','',label);radio.type='radio';radio.name='answer';radio.value=j+1;
    add('span',option,label);
  });
  const error=add('div','',form,'error');error.role='alert';
  const nav=add('div','',form,'nav');
  function advance(value){
    if(screen)answers.set(q.id,value);
    if(q.id==='us_adult'&&value!==1)return end('This study is for U.S. adults.');
    ask(items,i+1,screen);
  }
  button('Skip',()=>advance(null),nav);
  add('button',i===items.length-1&&!screen?'Finish':'Continue →',nav,'primary').type='submit';
  form.onsubmit=e=>{
    e.preventDefault();
    if(!form.elements.answer.value){error.textContent='Choose an answer or skip this question.';return}
    advance(Number(form.elements.answer.value));
  };
}
document.querySelector('#exit').onclick=menu;
window.addEventListener('pagehide',()=>{answers.clear();card.replaceChildren()});
window.addEventListener('pageshow',e=>{if(e.persisted)menu()});
menu();

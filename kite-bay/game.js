// One fictional gale, replayed from the same starting position. Cash is in ¥000.
'use strict';
(() => {
  const byId = id => document.getElementById(id);
  const units = [...document.querySelectorAll('.turbine')];
  const run = byId('run');
  const sound = window.BaySound;
  const START = 100;
  const DAMAGE = 60;
  const plans = [
    { label:'Do Nothing', icon:'wind', cost:0, hint:'Leave all three connected', note:'¥60k loss' },
    { label:'Isolate Branch', icon:'cut', cost:30, hint:'Disconnect the faulty turbine', note:'¥30k to isolate B', isolate:true },
    { label:'Insure', icon:'cover', cost:10, hint:'Cover storm losses up to ¥60k', note:'¥10k premium', cover:60 }
  ];
  const money = amount => '¥' + amount + (amount ? 'k' : '');
  const wait = ms => new Promise(resolve => setTimeout(resolve,ms));
  let selected = -1, running = false, compared = false, settled = false;
  let muted = false;
  try { muted = localStorage.getItem('kaizen-sound') === 'off'; } catch {}
  function setSound(value) {
    muted = value;
    sound.setMuted(muted);
    byId('sound').setAttribute('aria-pressed',String(!muted));
  }
  setSound(muted);
  byId('sound').onclick = () => {
    setSound(!muted);
    if(!muted) { sound.unlock(); sound.cue('inspect'); }
  };

  function outcome(plan) {
    const due = START - plan.cost;
    const loss = plan.isolate ? 0 : DAMAGE;
    const paid = Math.min(plan.cover || 0,loss);
    return { due, loss, paid, power:plan.isolate ? 2 : 0, cash:due-loss+paid };
  }
  function report(icon,title,copy) {
    byId('seal').setAttribute('href','#'+icon);
    byId('headline').textContent=title;
    byId('description').textContent=copy;
  }
  function meters(stage,power,cash) {
    byId('stage').textContent=stage;
    for(const [id,text] of [['power',power+' MW'],['cash',money(cash)]]) {
      const node=byId(id);
      if(node.textContent===text) continue;
      node.textContent=text;
      node.classList.remove('changed');
      void node.offsetWidth;
      node.classList.add('changed');
    }
  }
  function weather(text,level,stopped,strike) {
    document.querySelector('#weather span').textContent=text;
    window.KiteBay.update(level,stopped,strike);
  }
  function clearFocus() {
    units.forEach(b=>b.setAttribute('aria-pressed','false'));
  }
  function rewind() {
    settled=false;
    sound.cue('reset');
    clearFocus();
    meters('Before the storm',3,START);
    weather('Gale warning',0,0);
  }
  function inspect(i) {
    if(running) return;
    sound.unlock();
    sound.cue('inspect');
    clearFocus();
    units[i].setAttribute('aria-pressed','true');
    const id='ABC'[i];
    const cut = settled && plans[selected].isolate;
    if(settled && (i===1 || !cut)) {
      if(cut) report('cut','B · Isolated · 0 MW','Its damaged cable is off the shared line.');
      else report('bolt',id+' · Offline · 0 MW',i===1?'B’s cable shorted. The shared line tripped.':'The turbine is intact. The shared line tripped.');
    } else if(i===1) {
      report('bolt','B · Damaged cable · 1 MW','A short here could trip the entire farm.');
    } else {
      report('scope',id+' · Healthy · 1 MW',cut?'B is isolated. This turbine is still supplying power.':
        i===0?'A shares a line with B and C.':'C’s cable is intact. B’s cable looks worn.');
    }
  }
  units.forEach((b,i)=>b.onclick=()=>inspect(i));
  clearFocus();

  function choose(i) {
    if(running) return;
    sound.unlock();
    if(settled && i!==selected) {
      rewind();
      report('again','Same storm, new choice','Start again with 3 MW and ¥100k.');
    } else if(settled) {
      showResult(plans[i],outcome(plans[i]));
    }
    selected=i;
    sound.cue('select');
    choices.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
    run.disabled=false;
  }
  const choices = plans.map((plan,i)=>{
    const b=document.createElement('button');
    b.className='choice';
    b.setAttribute('aria-pressed','false');
    b.innerHTML='<span class="action"><i class="radio"></i><svg aria-hidden="true"><use href="#'+plan.icon+'"/></svg>'+
      '<span><strong>'+plan.label+'</strong><small>'+plan.hint+'</small></span></span>'+
      '<span class="price">'+money(plan.cost)+'</span>';
    b.onclick=()=>choose(i);
    byId('choices').append(b);
    return b;
  });

  // No comparison numbers in the decision controls until the first storm has resolved.
  function reveal() {
    if(compared) return;
    compared=true;
    byId('decision').classList.add('compare');
    byId('prompt').textContent='After the storm';
    choices.forEach((b,i)=>{
      const plan=plans[i], result=outcome(plan);
      b.querySelector('small').textContent=plan.note;
      b.insertAdjacentHTML('beforeend','<span class="outcome">'+result.power+' MW</span><span class="outcome">'+money(result.cash)+'</span>');
      b.setAttribute('aria-label',plan.label+', '+plan.note+'. Power '+result.power+' MW, cash '+money(result.cash));
    });
    run.querySelector('use').setAttribute('href','#again');
  }
  function showResult(plan,result) {
    clearFocus();
    if(plan.isolate) report('cut','A and C stayed online','¥30k kept 2 MW flowing to shore.');
    else if(result.paid) report('coins','Insurance paid '+money(result.paid),'All three turbines are still offline.');
    else report('bolt','The whole farm tripped','B’s short cut the power and cost '+money(result.loss)+'.');
  }
  function setBusy(busy) {
    running=busy;
    [...choices,...units,run].forEach(button=>button.disabled=busy);
    run.classList.toggle('busy',busy);
    run.querySelector('span').textContent=busy?'Storm in progress…':'Replay same storm';
  }
  async function play() {
    if(running || selected<0) return;
    sound.unlock();
    if(settled) rewind();
    setBusy(true);
    clearFocus();
    const plan=plans[selected], r=outcome(plan);
    const mask=plan.isolate ? 2 : 7;
    sound.cue('go');
    sound.storm(.42);
    report('wind','The gale rolls in',plan.isolate?'Opening the switch on B…':plan.cover?'Taking out cover for all three…':'All three turbines remain connected.');
    weather('Rising wind',.24,0);
    meters('Before the storm',3,START);
    await wait(700);
    if(plan.isolate) {
      sound.cue('isolate');
      report('cut','B is disconnected','A and C are still supplying the coast.');
    }
    if(plan.cover) report('cover','Cover in force','¥10k premium paid. All three are connected.');
    meters('In the gale',plan.isolate?2:3,r.due);
    weather('Squall',.9,plan.isolate?2:0);
    sound.storm(1);
    await wait(1050);
    weather('Cable fault',1,mask,true);
    if(!plan.isolate) sound.cue('trip');
    meters('In the gale',r.power,r.due-r.loss);
    if(plan.isolate) report('cut','The fault stops at B','The line to shore holds.');
    else report('bolt','B’s cable shorts','All three trip. Storm damage costs '+money(r.loss)+'.');
    await wait(1450);
    sound.storm(.24);
    weather('Clearing',.25,mask);
    if(r.paid) {
      meters('Claim paid',r.power,r.cash);
      sound.cue('pay');
      report('coins','Claim paid · +'+money(r.paid),'The line is still down. Output stays at 0 MW.');
      await wait(1200);
    }
    sound.storm(0);
    weather('Gale passed',0,mask);
    meters('Final balance',r.power,r.cash);
    showResult(plan,r);
    reveal();
    settled=true;
    setBusy(false);
    sound.cue('end');
  }
  run.onclick=play;
  addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||e.repeat) return;
    const key=e.key.toLowerCase();
    if(key==='m') byId('sound').click();
    if(running) return;
    if(/^[abc]$/.test(key)) inspect('abc'.indexOf(key));
    if(/^[123]$/.test(key)) choose(Number(key)-1);
    if(key==='enter' && document.activeElement===document.body) { e.preventDefault(); run.click(); }
  });
})();

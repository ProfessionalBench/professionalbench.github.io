/* The intervention chart uses Figure 4's rounded cell means. The aggregate
   changes are reported separately at higher precision in Table 4. */
(() => {
  'use strict';
  const data=window.PROFESSIONAL_BENCH;
  const {matched,compression,failures}=data;
  const byId=id=>document.getElementById(id);
  const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const colors=['#008679','#3063ce','#7951b3','#71839b'];
  const decimal=n=>n.toFixed(1);
  const signed=n=>(n<0?'−':'+')+decimal(Math.abs(n));
  const experiment=byId('experiment'), tour=byId('trial-tour');
  const rows=byId('compression-bars'), plot=byId('trial-groups');
  const agentNames={gpt:'GPT-5.6',claude:'Opus 5',gemini:'Gemini 3.8'};
  const count=matched.tasksPerDomain*matched.agents.length*data.domains.length;
  const notes={
    know:'Giving GPT-5.6 Sol the evidence judgments raised its law score from 42.3 to 57.6. Its finance score fell slightly.',
    act:'Execution support lifted Gemini 3.8 Flash from 20.6 to 34.4 in law. In finance, GPT-5.6 Sol scored 3.0 points less with this help.',
    close:'Verification support helped all nine groups. Gemini 3.8 Flash in healthcare gained the most, climbing from 45.0 to 66.7.'
  };

  rows.innerHTML=compression.map((item,i)=>`
    <button type="button" data-compression="${item.id}" style="--tone:${colors[i]};--gain:${item.gain*10}%">
      <span>${item.short}</span><span class="gain-track" aria-hidden="true"><i></i></span>
      <strong>+${item.gain.toFixed(2)}</strong>
    </button>`).join('');

  // A fixed marker is the independent run. Only the assisted endpoint moves.
  const bars=[], domains=byId('trial-domains');
  const takeaway=byId('trial-takeaway');
  const domainNote=document.createElement('p');
  domainNote.id='domain-takeaway';
  takeaway.after(domainNote);
  for(const [index,domain] of data.domains.entries()){
    const group=document.createElement('section');
    group.className='trial-domain';
    group.id='trial-'+domain.id;
    group.classList.toggle('selected',index===0);
    const button=document.createElement('button');
    button.type='button';
    button.textContent=domain.name;
    button.setAttribute('aria-controls',group.id);
    button.setAttribute('aria-pressed',String(index===0));
    domains.append(button);
    group.innerHTML=`<h4>${domain.name}</h4><div class="trial-columns"></div>`;
    const columns=group.lastElementChild;
    columns.innerHTML='<span class="trial-axis" aria-hidden="true"><span>100</span><span>50</span><span>0</span></span>';
    for(const id of matched.agents){
      const scores=matched.byDomain[domain.id][id];
      const model=data.models.find(m=>m.id===id);
      const bar=document.createElement('div');
      bar.className='trial-bar';
      bar.style.setProperty('--base',scores.unified+'%');
      bar.style.setProperty('--delay',bars.length*47+'ms');
      bar.innerHTML=`<div class="trial-scale" aria-hidden="true">
        <div class="bar-body"><i></i></div><div class="baseline"></div>
        <strong></strong></div>
        <div class="trial-agent"><img src="${model.logo}" alt="">${agentNames[id]}</div>
        <div class="trial-values"><span>${decimal(scores.unified)}</span> → <b></b></div>`;
      columns.append(bar);
      bars.push({bar,scores,model,domain});
    }
    plot.append(group);
  }
  domains.addEventListener('click',e=>{
    const button=e.target.closest('button');
    if(!button)return;
    for(const item of domains.children){
      item.setAttribute('aria-pressed',String(button===item));
      byId(item.getAttribute('aria-controls')).classList.toggle('selected',button===item);
    }
    updateDomainNote();
  });
  let current=reduced?.matches===false?0:compression.length-1;
  let running=false, timer, inView=false, started=false, paused=false;
  function updateDomainNote(){
    const key=compression[current].id;
    const domain=data.domains[Array.from(domains.children).findIndex(el=>el.getAttribute('aria-pressed')==='true')];
    const agents=bars.filter(b=>b.domain===domain);
    const gain=b=>b.scores[key]-b.scores.unified;
    const best=agents.reduce((a,b)=>gain(a)>gain(b)?a:b);
    const declines=agents.filter(b=>gain(b)<0).length;
    const movement=['All three scores rose.','One score fell.','Two scores fell.'][declines];
    domainNote.textContent=`${movement} ${best.model.name} gained the most in ${domain.name.toLowerCase()}, rising from ${decimal(best.scores.unified)} to ${decimal(best.scores[key])}.`;
  }
  function select(i){
    current=i;
    const c=compression[i];
    experiment.style.setProperty('--accent',colors[i]);
    Array.from(rows.children).forEach((button,index)=>button.setAttribute('aria-pressed',String(index===i)));
    byId('intervention-detail').innerHTML=`
      <h4>${c.name}</h4><p>${c.support}</p>
      <div class="pass-change"><strong>${decimal(data.meta.independentPass)}% <span>→</span> ${decimal(c.pooledPass)}%</strong> pass rate</div>
      <p>${c.failToPass} of ${count} runs (${c.rate.toFixed(2)}%) went from fail to pass. None went from pass to fail.</p>`;
    byId('help-label').textContent=c.short+' support';
    for(const {bar,scores,domain,model} of bars){
      const value=scores[c.id], change=value-scores.unified;
      bar.classList.toggle('drops',change<0);
      bar.style.setProperty('--band',100*Math.abs(change)/Math.max(value,scores.unified)+'%');
      bar.style.setProperty('--high',Math.max(value,scores.unified)+'%');
      bar.querySelector('strong').textContent=signed(change);
      bar.querySelector('b').textContent=decimal(value);
      bar.title=`${domain.name} · ${model.name} · Unified ${decimal(scores.unified)} → ${c.short} ${decimal(value)} (${signed(change)} points)`;
      bar.setAttribute('role','img');
      bar.setAttribute('aria-label',bar.title);
    }
    takeaway.textContent=notes[c.id];
    updateDomainNote();
  }

  function revealComparison(){
    // On small screens the chart can start below the controls.
    if(plot.getBoundingClientRect().bottom>window.innerHeight+4){
      plot.scrollIntoView?.({block:'nearest',behavior:reduced?.matches?'instant':'smooth'});
    }
  }
  function playNext(){
    clearTimeout(timer);
    if(!running || document.hidden || !inView) return;
    timer=setTimeout(()=>{
      if(current===compression.length-1) stopTour(false);
      else {select(current+1);playNext();}
    },5100);
  }
  function stopTour(resumable){
    clearTimeout(timer);
    running=false;
    paused=resumable;
    tour.removeAttribute('data-running');
    tour.textContent=paused?'Resume comparison':'Replay comparison';
  }
  function runTour(){
    started=true;
    running=true;
    plot.classList.add('in-view');
    tour.setAttribute('data-running','');
    if(!paused)select(0);
    paused=false;
    tour.textContent='Pause comparison';
    playNext();
  }
  rows.addEventListener('click',e=>{
    const button=e.target.closest('button');
    if(!button)return;
    started=true;
    plot.classList.add('in-view');
    select(Array.from(rows.children).indexOf(button));
    stopTour(false);
    revealComparison();
  });
  tour.addEventListener('click',()=>{
    if(running)return stopTour(true);
    runTour();
    revealComparison();
  });
  document.addEventListener('visibilitychange',playNext);
  reduced?.addEventListener('change',()=>{if(reduced.matches)stopTour(false)});
  select(current);

  // Each branch's width is proportional to the percentage in Figure 5.
  // Within a category, distribute the rounding residual proportionally.
  const flow=byId('failure-flow'), scope=byId('failure-domains');
  const flowPlot=byId('failure-plot');
  const typeLabels=['Judgment','Execution','Review and delivery','Environment'];
  // Plain-language definitions from Table 5, shared by the chart and the reading guide.
  const definitions={
    'Domain knowledge':'A professional rule or concept is missing or applied incorrectly, such as using the wrong eligibility rule.',
    'Evidence selection or interpretation':'The agent picks the wrong source or misreads it, such as relying on a superseded record.',
    'Fabrication':'The agent invents a fact, citation, file or tool result that the evidence does not support.',
    'Strategy or reasoning':'The method itself is wrong. For example, the agent averages amounts that should be added.',
    'Implementation bug':'The method is sound, but a formula, parameter, line of code or data update is wrong.',
    'Boundary or safety violation':'The agent exceeds its authority, takes an unsafe action or changes a protected file.',
    'Incomplete or abandoned work':'A required step, check or deliverable is missing or unfinished, such as a blank total cell.',
    'Communication or format':'The result is unclear or fails a delivery requirement such as file format, template or precision.',
    'Non-actionable output':'The proposed plan is infeasible or too vague for the recipient to carry out.',
    'Timeout or resource limit':'The run exhausts its time, token, memory or compute budget before it can finish.',
    'Harness or environment error':'A tool, API, connection or execution environment fails and disrupts the run.'
  };
  const questions=[
    'Did the agent understand the rules and the evidence?',
    'Did it choose and carry out the right method within its authority?',
    'Did it check the result and deliver something usable?',
    'Did a resource limit or a system fault interrupt the work?'
  ];
  byId('diagnosis-definitions').innerHTML=failures.map((f,i)=>
    `<section style="--tone:${colors[i]}"><h4>${f.name}</h4><p>${questions[i]}</p><dl>${f.types.map(type=>
      `<dt>${type}</dt><dd>${definitions[type]}</dd>`).join('')}</dl></section>`).join('');
  function openGuide(){
    if(location.hash==='#diagnosis-guide')byId('diagnosis-guide').open=true;
  }
  openGuide();
  window.addEventListener('hashchange',openGuide);
  const sourceY=228, unit=1.24;
  const centers=[55,172,289,390];
  const yStart=sourceY-50*unit;
  let domain='overall';
  function ribbon(x1,y1,x2,y2,w1,w2,i){
    if(w1<=0 || w2<=0)return '';
    const c=(x2-x1)*.49;
    const curve=(a,b)=>`M${x1} ${a} C${x1+c} ${a} ${x2-c} ${b} ${x2} ${b}`;
    const shape=curve(y1,y2)+`v${w2} C${x2-c} ${y2+w2} ${x1+c} ${y1+w1} ${x1} ${y1+w1}Z`;
    const path=curve(y1+w1/2,y2+w2/2);
    return `<path fill="url(#river-${i})" d="${shape}"/>
      <path class="glint" pathLength="100" stroke-width="${Math.min(2,w2*.45)}" d="${path}"/>`;
  }
  function drawFlow(){
    let cursor=yStart, paths='', labels='';
    const defs=failures.map((_,i)=>`<linearGradient id="river-${i}">
      <stop stop-color="${colors[i]}" stop-opacity=".28"/><stop offset=".55" stop-color="${colors[i]}" stop-opacity=".58"/>
      <stop offset="1" stop-color="${colors[i]}" stop-opacity=".86"/></linearGradient>`).join('');
    const at=y=>y/440;
    for(const [i,f] of failures.entries()){
      const {share,types}=f.breakdown[domain];
      const center=centers[i], height=unit*share, top=center-height/2;
      const sum=types.reduce((a,b)=>a+b,0);
      let start=top;
      const first=ribbon(111,cursor,327,top,height,height,i);
      cursor+=height;
      let second='', text='';
      for(const [j,v] of types.entries()){
        const weight=height*v/sum;
        const dest=center+(j-(types.length-1)/2)*32;
        second+=ribbon(501,start,658,dest-weight/2,weight,weight,i);
        const key=`definition-${i}-${j}`;
        text+=`<button type="button" class="type-line" style="--pos:${at(dest)}"
          aria-expanded="false" aria-controls="${key}" aria-describedby="${key}">
          <span>${f.types[j]}</span><b>${decimal(v)}%</b>
          <span class="type-tip" id="${key}" role="tooltip" hidden>${definitions[f.types[j]]}</span>
        </button>`;
        start+=weight;
      }
      paths+=`<g class="river-branch"><g class="trunk">${first}</g><g class="tributaries">${second}</g></g>`;
      labels+=`<div class="diagnosis-group" style="--tone:${colors[i]};--pos:${at(center)}">
        <div class="category-share"><span>${f.name}</span><strong>${decimal(share)}%</strong><small>${typeLabels[i]}</small></div>
        <div class="type-list" data-name="${f.name}">${text}</div></div>`;
    }
    const largest=failures.reduce((a,b)=>a.breakdown[domain].share>b.breakdown[domain].share?a:b);
    const location=data.domains.find(d=>d.id===domain)?.name || 'Overall';
    const leadingTypes=failures.flatMap((group,i)=>group.types.map((name,j)=>({
      name, value:group.breakdown[domain].types[j], color:colors[i]
    }))).sort((a,b)=>b.value-a.value).slice(0,2);
    const label=leadingTypes[0].value===leadingTypes[1].value?'Most common types (tie)':'Most common types';
    byId('flow-heading').innerHTML=`<span>${location} · ${largest.name} leads with ${decimal(largest.breakdown[domain].share)}% of primary diagnoses</span>
      <span class="flow-leaders"><span>${label}</span>${leadingTypes.map(t=>
        `<span style="--tone:${t.color}"><span>${t.name}</span> <b>${decimal(t.value)}%</b></span>`).join('')}</span>`;
    flow.innerHTML=`<div class="flow-map">
      <svg class="flow-art" aria-hidden="true" viewBox="0 0 1000 440" preserveAspectRatio="none"><defs>${defs}</defs>
        ${paths}<rect x="105" y="${yStart}" width="6" height="${100*unit}" rx="3" fill="#324873"/></svg>
      <div class="flow-source"><strong>100%</strong><span>Primary<br>diagnoses</span></div>
      ${labels}</div>`;
    for(const b of scope.children)b.setAttribute('aria-pressed',String(b.dataset.diagnosis===domain));
  }
  drawFlow();
  function explain(button,show){
    if(!button)return;
    button.setAttribute('aria-expanded',String(show));
    button.querySelector('.type-tip').hidden=!show;
  }
  function dismiss(){
    explain(flow.querySelector('.type-line[aria-expanded=true]'),false);
  }
  flow.addEventListener('click',e=>{
    const button=e.target.closest('.type-line');
    const open=button?.getAttribute('aria-expanded')==='true';
    dismiss();
    if(!open)explain(button,true);
  });
  document.addEventListener('pointerdown',e=>{
    if(!e.target.closest('.type-line'))dismiss();
  });
  flow.addEventListener('focusout',dismiss);
  flow.addEventListener('keydown',e=>{if(e.key==='Escape')dismiss();});
  scope.addEventListener('click',e=>{
    const button=e.target.closest('button');
    if(!button)return;
    domain=button.dataset.diagnosis;
    flowPlot.classList.add('in-view');
    drawFlow();
  });
  byId('flow-replay').addEventListener('click',()=>{
    flowPlot.classList.add('in-view');
    drawFlow();
  });

  // Reveal the tiers once. Only the light continues while the tree is visible.
  const tree=document.querySelector('.task-tree'), light=byId('prism-toggle');
  let treeVisible=!('IntersectionObserver' in window), lightPaused=false;
  function updateLight(){
    tree.classList.toggle('flowing',treeVisible && !document.hidden && !lightPaused);
  }
  light.addEventListener('click',()=>{
    lightPaused=!lightPaused;
    light.title=lightPaused?'Play light animation':'Pause light animation';
    light.setAttribute('aria-label',light.title);
    light.querySelector('path').setAttribute('d',lightPaused?'M7 5l11 7-11 7z':'M8 5v14M16 5v14');
    updateLight();
  });
  document.addEventListener('visibilitychange',updateLight);
  const scenes=[tree,byId('insight-figure'),experiment,flow];
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        const el=entry.target, visible=entry.isIntersecting && entry.intersectionRatio>=.2;
        if(el===tree){
          treeVisible=entry.isIntersecting;
          if(visible)tree.classList.add('in-view');
          updateLight();
        }else if(el===plot){
          inView=visible && entry.intersectionRatio>=.55;
          if(inView)plot.classList.add('in-view');
          if(inView && !started && !reduced?.matches)runTour();
          else playNext();
        }else if(visible){
          (el===flow?flowPlot:el).classList.add('in-view');
          observer.unobserve(el);
        }
      }
    },{threshold:[0,.2,.55]});
    flowPlot.classList.add('ready');
    scenes.forEach(el=>observer.observe(el));
    observer.observe(plot);
  }else{
    inView=true;
    plot.classList.add('in-view');
    flowPlot.classList.add('in-view');
    scenes.forEach(el=>el.classList.add('in-view'));
    updateLight();
  }
})();

// A worked illustration of Appendix E. The numbers below are not a recorded trial.
(() => {
  'use strict';
  const el = id => document.getElementById('diagnosis-' + id);
  const film = el('film');
  if (!film) return;

  const steps = [
    [0, 'Rubric', 'human', 'Expert review', 'Set the acceptance criteria',
      'Experts set weights and critical checks. In this example, three expenses total $250. Both the workbook and the report must show that amount.'],
    [5.4, 'Grading', 'script', 'Script + grading agent', 'Find unmet requirements',
      'Automated checks and professional judgment flag two entries. The workbook and the report both show $200. The score alone cannot explain why.'],
    [11.4, 'Evidence', 'script', 'Evidence script', 'Trace each finding to its source',
      'The script links grading notes, files and tool logs to the affected criteria. It sets missing evidence and grader errors aside for separate review.'],
    [17.2, 'Reconstruct', 'agent', 'GPT-6-Sol · Stage I', 'Reconstruct the run',
      'The agent reads the evidence in blocks and combines its notes into an analysis card. It records the skipped row, any corrections and the effect on the report. Classification comes later.'],
    [24, 'Diagnose', 'agent', 'GPT-6-Sol · Stage II', 'What is the smallest repair?',
      'A fresh request sees only the card and the taxonomy. Extending the formula by one row fixes the total without changing the method. That points to an implementation bug.'],
    [31.5, 'Validation', 'script', 'Script + expert review', 'Check the evidence links',
      'The script checks citations, rubric IDs, missing items and duplicates. If the evidence is incomplete or conflicting, the case goes to a human reviewer and stays unclassified.'],
    [38, 'Count', 'script', 'Aggregation script', 'Two missed criteria, one primary error',
      'The report inherited the workbook error. Both findings trace back to the same formula, so this run contributes one diagnosis under Act. Secondary issues stay on record.']
  ];
  const duration = 44;
  const endOf = i => steps[i+1]?.[0] ?? duration;
  const white='#f3f8ff', dim='#afc5e6', blue='#8bbdff', mint='#5ae2cc',
        rose='#ff9fba', gold='#ffd078', violet='#c7a6ff';
  const rect = (x,y,w,h,fill,r=10,stroke='none') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
  const txt = (x,y,str,color=white,size=19,weight=540,anchor='start') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${str}</text>`;
  const center = (x,y,str,c,size,weight=540) => txt(x,y,str,c,size,weight,'middle');
  const panel = (x,y,w,h) => rect(x,y,w,h,'url(#dx-panel)',15,'#3d567e');
  const line = (d,c='#41597b',width=1.4,extra='') =>
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const disk = (x,y,r,c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  // All times are local to a shot. Scrubbing, playback and chapter jumps use the same clock.
  const reveal = (at,body,dx=0,dy=0,until=99) =>
    `<g data-reveal="${at} ${dx} ${dy} ${until}">${body}</g>`;
  const draw = (d,c,start,length,width=2) =>
    line(d,c,width,`pathLength="1" stroke-dasharray="1 1" data-draw="${start} ${length}"`);
  function relay(d,c,at,seconds=1){
    return line(d,'#405879',2)+draw(d,c,at,seconds,2)+
      `<g data-pulse="${at} ${seconds}">`+
      line(d,c,10,'pathLength="1" stroke-dasharray=".055 2" filter="url(#dx-glow)"')+
      line(d,'white',4,'pathLength="1" stroke-dasharray=".035 2"')+'</g>';
  }
  const mark = (x,y,c,at,ok=true) => reveal(at,disk(x,y,13,c+'24'))+
    draw(ok?`M${x-6} ${y}l4 4 8-9`:`M${x-5} ${y-5}l10 10m-10 0l10-10`,c,at+.1,.42,2.6);
  const icon = (x,y,c,kind) => {
    const shapes={
      sheet:'M-10 -10h20v20h-20z M-10 -3h20 M-10 4h20 M-3 -10v20',
      page:'M-9 -12H3l6 6v18H-9z M3 -12v6h6 M-4 0h8m-8 5h6',
      log:'M-11 -7l7 7-7 7 M1 7h10',
      person:'M-10 10a10 8 0 0 1 20 0M0 0a6 6 0 1 0 0-12A6 6 0 1 0 0 0',
      book:'M-11 -10h22v20h-22z M-6 -10v20 M0 -4h6m-6 5h6',
      stack:'M-13 -5l13-7 13 7-13 7z M-13 0l13 7 13-7 M-13 5l13 7 13-7'
    };
    return `<g transform="translate(${x} ${y})">${line(shapes[kind],c,2.1)}</g>`;
  };
  const scan = (x,y,w,h,at,seconds,c) =>
    `<g data-scan="${at} ${seconds} ${h}">`+
    line(`M${x} ${y}h${w}`,c,6,'filter="url(#dx-glow)"')+
    line(`M${x} ${y}h${w}`,c,1.6)+'</g>';

  // The same sheet stays registered across the hand-off from expert to grader.
  function sheet(correct){
    const tone=correct?mint:rose;
    return panel(26,30,220,240)+icon(54,60,blue,'sheet')+txt(79,66,'Expenses')+
      line('M26 86H246 M26 210H246 M96 86V210')+
      [120,80,50].map((n,i)=>txt(49,114+i*40,'B'+(2+i),dim,17)+
        txt(218,114+i*40,'$'+n,white,21,570,'end')).join('')+
      txt(49,247,'B5',dim,17)+txt(218,249,correct?'$250':'$200',tone,29,650,'end');
  }

  function rubric(){
    return sheet(true)+relay('M246 240H263Q290 240 290 212V115Q290 89 316 89H334',mint,1.3,1.25)+
      scan(37,90,198,116,.1,1.25,mint)+
      reveal(.45,panel(334,41,239,218)+icon(363,72,rose,'book')+txt(389,78,'Rubric')+
        line('M334 100H573'),12)+
      ['Sheet total','Report total','Files present'].map((name,i)=>
        reveal(1.4+i*.62,txt(350,134+47*i,'R0'+(i+1),dim,16)+txt(396,134+47*i,name,white,17),10)+
        mark(549,128+47*i,rose,2.38+i*.62)).join('');
  }
  function grade(){
    return sheet(false)+scan(38,88,196,163,0,1.6,gold)+
      reveal(1.38,rect(37,217,198,47,'#ff86a012',8,rose))+
      relay('M246 240C292 240 279 114 327 114',rose,1.65)+
      relay('M246 240C290 240 285 171 327 171',rose,2.4)+
      panel(327,30,247,240)+txt(347,68,'Expected',dim,18)+txt(550,69,'$250',mint,24,630,'end')+
      line('M327 86H574')+
      ['Sheet','Report','Files'].map((name,i)=>txt(342,120+i*57,'R0'+(i+1),dim,16)+
        txt(382,120+i*57,name,white,17)+
        reveal(2.45+i*.71,txt(517,120+i*57,i===2?'2/2':'$200',i===2?mint:rose,18,620,'end'),-4)+
        mark(546,114+i*57,i===2?mint:rose,2.65+i*.71,i===2)).join('');
  }
  function evidence(){
    const sources=[['log','Tool log','07'],['sheet','Workbook','B5'],['page','Report','p.1'],['book','Grading','R01–02']];
    return sources.map(([kind,label,ref],i)=>{
      const y=48+i*68;
      return relay(`M227 ${y}C299 ${y} 289 ${98+34*i} 368 ${98+34*i}`,gold,.36+.63*i,1.32)+
        reveal(.15*i,panel(25,y-25,202,50)+icon(50,y,gold,kind)+txt(74,y+6,label,white,18)+
          txt(212,y+6,ref,dim,16,550,'end'),-12);
    }).join('')+
    rect(390,32,165,216,'#1e365c',16,'#41557b')+
    panel(378,43,189,216)+panel(366,54,213,216)+
    icon(396,83,gold,'stack')+txt(422,89,'Source index',white,18,610)+
    sources.map(([,,ref],i)=>reveal(1.55+.63*i,
      txt(389,126+36*i,ref,gold,17)+line(`M470 ${120+36*i}h${[42,54,35,47][i]}`,'#526c94',6),-10)+
      mark(551,120+36*i,mint,1.88+.63*i)).join('');
  }
  function reconstruct(){
    return ['07','B5','p.1'].map((r,i)=>{
      const y=55+i*95;
      return panel(29,y-25,105,52)+txt(47,y+7,r,blue,19,620)+
        line(`M90 ${y-5}h26m-26 10h16`,'#7194c5',3)+
        relay(`M134 ${y}C188 ${y} 163 150 215 150`,blue,.25+i*.64,1.6);
    }).join('')+
    panel(215,26,352,248)+icon(246,57,blue,'page')+txt(274,64,'Analysis card',white,21,620)+
    line('M215 86H567')+
    reveal(1.1,txt(237,120,'Formula',dim,17)+txt(546,120,'=SUM(B2:B3)',white,19,600,'end'),7)+
    reveal(2.1,rect(229,138,323,42,'#482c49',8)+txt(240,166,'Skipped row',rose,18)+txt(538,166,'B4   $50',rose,19,600,'end'),7)+
    reveal(3.15,txt(241,211,'Sheet',dim,16)+txt(420,211,'Report',dim,16)+
      txt(241,244,'$200',white,24,650),0,6)+relay('M313 236H395',rose,3.5,.88)+
    draw('M387 229l8 7-8 7',rose,4.25,.25)+reveal(4.28,txt(420,244,'$200',white,24,650),-9);
  }
  function repair(){
    return [[115,'page','Analysis card'],[485,'stack','Taxonomy']].map(([x,k,name])=>
      panel(x-94,21,188,51)+icon(x-68,46,blue,k)+txt(x-45,52,name,white,18)+
      relay(`M${x} 72 C${x} 101 300 76 300 113`,blue,.35,1.25)).join('')+
    panel(71,113,458,156)+txt(96,153,'Cell B5',dim,19)+txt(228,222,'=SUM(B2:',white,27,570,'end')+
    txt(275,222,')',white,29,570)+line('M333 133V248')+
    reveal(.2,rect(232,188,41,46,'#58324e',6,rose)+center(252,221,'B3',rose,26,640)+
      center(430,221,'$200',rose,34,650),0,0,3.62)+
    reveal(1.8,txt(430,153,'Before',dim,17,550,'middle'),0,0,3.62)+
    scan(228,184,49,50,2.28,1.39,blue)+
    reveal(3.66,rect(232,188,41,46,'#14484b',6,mint)+center(252,221,'B4',mint,26,640)+
      center(430,153,'After',mint,17,550),0,4)+
    draw('M296 212H318m-7 -6l7 6-7 6',mint,3.94,.45)+
    reveal(4.32,center(430,221,'$250',mint,34,650),6)+mark(501,146,mint,4.88);
  }
  function validate(){
    return panel(22,32,224,236)+icon(52,63,gold,'log')+txt(76,69,'Record checks',white,18,610)+line('M22 89H246')+
      ['Sources','Rubric IDs','Coverage','Duplicates'].map((title,i)=>
        txt(44,125+39*i,title,white,18)+mark(216,118+39*i,gold,.4+.52*i)).join('')+
      scan(35,94,199,154,.1,2.24,gold)+
      line('M246 152H298L314 136 330 152 314 168 298 152',gold,2)+
      relay('M314 136V101Q314 79 338 79H373',mint,2.5)+
      line('M314 168V205Q314 225 334 225H373',rose,2,'stroke-dasharray="5 6"')+
      reveal(2.72,panel(373,30,205,96)+icon(402,62,mint,'book')+txt(425,68,'Verified',mint,19,620)+
        txt(393,102,'Count once',white,18),8)+
      reveal(3.85,panel(373,177,205,96)+icon(402,210,rose,'person')+txt(425,216,'Uncertain',rose,18,620)+
        txt(393,250,'Human review',white,18),8);
  }
  function count(){
    return [88,211].map((y,i)=>panel(20,y-32,133,64)+center(86,y+7,i?'R02':'R01',rose,22,630)+
      relay(`M153 ${y}C206 ${y} 181 150 243 150`,rose,.27+i*.44,1.28)).join('')+
      disk(278,150,42,'#162f54')+line('M278 108a42 42 0 1 1-.1 0','#426289',1.7)+
      draw('M278 108a42 42 0 1 1-.1 0',blue,1.53,1.19,3)+
      reveal(1.69,center(278,160,'1',white,31,660))+
      reveal(1.85,center(278,226,'Primary error',dim,17))+
      ['Know','Act','Close','Infrastructure'].map((name,i)=>{
        const y=41+68*i,c=[mint,blue,violet,dim][i];
        const route=`M320 150C371 150 345 ${y} 395 ${y}`;
        return (i===1?relay(route,blue,2.65,1):line(route,'#374f70',1.6))+
          rect(395,y-25,184,50,'#142b4a',10,'#314968')+center(487,y+6,name,c,18,570);
      }).join('')+
      reveal(3.42,rect(395,79,184,60,'#2755b8',11,blue)+center(487,102,'Act',white,18,630)+
        center(487,126,'Implementation bug','#deecff',16,540));
  }
  const frames=[rubric,grade,evidence,reconstruct,repair,validate,count];
  el('art').innerHTML=`<svg id="diagnosis-scenes" viewBox="0 0 600 300" aria-hidden="true" stroke-linejoin="round">
    <defs>
      <linearGradient id="dx-panel" x2="0.28" y2="1">
        <stop stop-color="#263f67"/><stop offset="1" stop-color="#122642"/>
      </linearGradient>
      <filter id="dx-glow" x="-80%" y="-80%" width="260%" height="260%" filterUnits="userSpaceOnUse">
        <feGaussianBlur stdDeviation="4"/>
      </filter>
    </defs>
    ${frames.map(make=>`<g class="dx-shot">${make()}</g>`).join('')}
  </svg>`;
  el('path').innerHTML=steps.map(([,name],i)=>
    `<button type="button"><span>${i+1}</span><b>${name}</b></button>`).join('');
  el('copy').innerHTML=steps.map(([,,role,actor,title,text])=>
    `<div class="dx-caption" aria-hidden="true"><span class="dx-${role}">${actor}</span><h4>${title}</h4><p>${text}</p></div>`).join('');
  const chapters=Array.from(el('path').children);
  const play=el('play'), seek=el('seek');
  seek.max=duration;
  const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)');
  let playing=!reduce?.matches, visible=!('IntersectionObserver' in window);
  let time=0, active=-1, frame=null, previous=null;
  const clamp=x=>Math.max(0,Math.min(x,1));
  const ease=x=>x*x*(3-2*x);
  const phase=(t,start,span)=>ease(clamp((t-start)/span));
  const opacity=(node,n)=>node.setAttribute('opacity',n);
  const move=(node,x,y)=>node.setAttribute('transform',`translate(${x} ${y})`);
  // Resolve selectors once. Only the current shot is animated.
  const shots=Array.from(film.querySelectorAll('.dx-shot'),group=>{
    const tracks=[];
    for(const node of group.querySelectorAll('[data-reveal]')){
      const [at,x,y,until]=node.dataset.reveal.split(' ').map(Number);
      tracks.push(t=>{
        const p=phase(t,at,.48);
        opacity(node,p*(1-phase(t,until-.32,.32)));
        if(x||y)move(node,x*(1-p),y*(1-p));
      });
    }
    for(const node of group.querySelectorAll('[data-draw]')){
      const [at,span]=node.dataset.draw.split(' ').map(Number);
      tracks.push(t=>{
        const p=phase(t,at,span);
        node.setAttribute('stroke-dashoffset',1-p);
        opacity(node,p>0?1:0);
      });
    }
    for(const node of group.querySelectorAll('[data-scan],[data-pulse]')){
      const [at,span,h]=(node.dataset.scan||node.dataset.pulse).split(' ').map(Number);
      tracks.push(t=>{
        const p=clamp((t-at)/span);
        opacity(node,Math.min(1,6*p,6*(1-p)));
        if(h)move(node,0,h*ease(p));
        else node.setAttribute('stroke-dashoffset',-ease(p));
      });
    }
    return {group,tracks};
  });
  const clock=n=>'0:'+String(Math.floor(n)).padStart(2,'0');
  function paint(){
    const index=steps.findLastIndex(([at])=>time>=at);
    if(index!==active){
      active=index;
      shots.forEach(({group},i)=>{
        const current=i===index;
        group.style.display=current?'':'none';
        el('copy').children[i].setAttribute('aria-hidden',String(!current));
        if(current)chapters[i].setAttribute('aria-current','step');
        else chapters[i].removeAttribute('aria-current');
        chapters[i].classList.toggle('passed',i<index);
      });
    }
    const local=time-steps[index][0], shot=shots[index];
    // Cross-fade the outgoing shot with the next instead of cutting through an empty stage.
    const mix=playing&&!reduce?.matches&&index<steps.length-1?phase(time,endOf(index)-.35,.35):0;
    opacity(shot.group,1-mix);
    const next=shots[index+1];
    if(next){
      next.group.style.display=mix?'':'none';
      if(mix){
        opacity(next.group,mix);
        for(const track of next.tracks)track(0);
      }
    }
    const sample=reduce?.matches ? endOf(index)-steps[index][0] : local;
    for(const track of shot.tracks)track(sample);
    seek.value=time;
    seek.style.setProperty('--progress',100*time/duration+'%');
    const stamp=clock(time)+' / '+clock(duration);
    if(el('clock').textContent!==stamp)el('clock').textContent=stamp;
  }
  function tick(now){
    frame=null;
    if(previous!==null)time=Math.min(duration,time+(now-previous)/1000);
    previous=now;
    if(time===duration)run(false);
    else {paint();schedule();}
  }
  function schedule(){
    if(playing&&visible&&!document.hidden){
      if(frame===null)frame=requestAnimationFrame(tick);
    }else{
      if(frame!==null)cancelAnimationFrame(frame);
      previous=frame=null;
    }
  }
  function run(value){
    playing=value;
    previous=null;
    play.setAttribute('aria-label',value?'Pause animation':time===duration?'Replay animation':'Play animation');
    play.querySelector('path').setAttribute('d',value?'M5 4h5v16H5zM14 4h5v16h-5z':'M7 3l14 9-14 9z');
    paint();
    schedule();
  }
  play.addEventListener('click',()=>{
    if(time===duration)time=0;
    run(!playing);
  });
  el('restart').addEventListener('click',()=>{time=0;run(true);});
  seek.addEventListener('input',()=>{time=Number(seek.value);run(false);});
  chapters.forEach((button,i)=>button.addEventListener('click',()=>{
    time=playing?steps[i][0]+.25:endOf(i)-.4;
    previous=null;
    paint();
  }));
  reduce?.addEventListener('change',()=>run(false));
  document.addEventListener('visibilitychange',schedule);
  film.hidden=false;
  run(playing);
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting&&entry.intersectionRatio>=.35;
      schedule();
    },{threshold:[0,.35]}).observe(el('art'));
  }
})();

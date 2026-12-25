// A worked illustration of Appendix E. The numbers below are not a recorded trial.
(() => {
  'use strict';
  const el = id => document.getElementById('diagnosis-' + id);
  const film = el('film');
  if (!film) return;

  const steps = [
    [0, 'Set criteria', 'human', 'Task expert', 'Experts set the rubric before the run',
      'Experts set requirements, weights and critical checks. Here, both files are required and each must show the same $250 total.'],
    [6, 'Grade each item', 'script', 'Script + grading agent', 'After submission, which items pass?',
      'The script and grading agent apply the rubric. Both totals are $50 short, so R01 and R02 fail. Both files are present, so R03 passes.'],
    [12.5, 'Trace evidence', 'script', 'Evidence script', 'What failed, and what did the agent do?',
      'Grading notes flag two incorrect totals. The execution trace shows the agent entering a formula in B5 and copying the result into the report.'],
    [19.5, 'Build the card', 'agent', 'GPT-6-Sol · Stage I', 'Record the facts on an analysis card',
      'The agent links R01 and R02 to the trace. Step 07 omitted B4 ($50). Step 08 copied $200 into the report. The card records these facts and sources before diagnosis.'],
    [26.5, 'Diagnose', 'agent', 'GPT-6-Sol · Stage II'],
    [52, 'Verify links', 'script', 'Script + expert review', 'Check the evidence links',
      'The script checks citations, rubric IDs, missing items and duplicates. If the evidence is incomplete or conflicting, the case goes to a human reviewer and stays unclassified.'],
    [58.5, 'Count', 'script', 'Aggregation script', 'Two missed criteria, one primary error',
      'The report inherited the workbook error. Both findings trace back to the same formula, so this run contributes one diagnosis under Act. Secondary issues stay on record.']
  ];
  const duration = 65;
  const diagnosisStep = 4;
  // Appendix E.2: compare the effect of a minimal repair with other actions held fixed.
  const decisions = [
    {at:0, tab:'Impact', scene:testReport, title:'Would fixing the report be enough?',
      copy:'Stage II uses only the analysis card and taxonomy. The report copied the workbook total. Changing the report alone would fix R02, but R01 would still be $50 short.'},
    {at:6, tab:'Repair', scene:testRange, title:'What is the smallest repair?',
      copy:'Keep SUM and the inputs unchanged. Extending the range to B4 would restore the missing $50. Copying the result as before would put $250 in both files.'},
    {at:12.8, tab:'Category', scene:matchStage, title:'Why does the repair point to Act?',
      copy:'The evidence and delivery process stay the same. The repair changes how the agent calculates the total. The taxonomy places that operation under Act.'},
    {at:18.5, tab:'Subtype', scene:matchType, title:'Why an implementation bug?',
      copy:'SUM was the right method. The card shows no sign of an authority violation. The agent selected one row too few, so the matching Act subtype is an implementation bug.'}
  ];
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

  // Keep the rubric fixed. Submitted values and verdicts exist only after the hand-off.
  const items=[
    {id:'R01',name:'Sheet total',required:'$250',actual:'$200'},
    {id:'R02',name:'Report total',required:'$250',actual:'$200'},
    {id:'R03',name:'Files submitted',required:'2',actual:'2'}
  ];
  function rubricPanel(graded){
    const tone=graded?gold:rose;
    const header=panel(16,14,568,272)+icon(46,45,tone,graded?'book':'person')+
      txt(72,52,graded?'Rubric results':'Expert rubric',white,22,630)+
      rect(370,28,195,34,tone+'14',17)+
      center(468,51,graded?'After submission':'Before the run',tone,18,600)+
      line('M16 76H584 M34 116H349 M34 169H349 M34 222H349')+
      txt(36,103,'Criterion',dim,18)+center(301,103,'Required',dim,18);
    const criteria=items.map(({id,name,required},i)=>{
      const y=143+i*53;
      const row=txt(36,y+7,id,blue,17,600)+txt(85,y+7,name,white,18)+center(301,y+7,required,white,21,630);
      return graded?row:reveal(1.55+i*.8,row,-9);
    }).join('');
    return header+criteria;
  }
  function rubric(){
    return rubricPanel(false)+rect(367,88,198,181,'#102340',11,'#385277')+
      icon(395,111,blue,'sheet')+txt(419,118,'Expenses',white,19,600)+
      [120,80,50].map((n,i)=>reveal(.1+.26*i,
        txt(391,150+i*29,'B'+(2+i),dim,17)+txt(542,150+i*29,'$'+n,white,19,550,'end'),0,5)).join('')+
      line('M388 221H544')+reveal(1.06,txt(391,252,'Total',dim,18)+txt(542,252,'$250',mint,23,640,'end'))+
      draw('M364 248H360Q349 248 349 237V154Q349 143 338 143',mint,1.37,.6,1.8)+
      draw('M349 207Q349 196 338 196',mint,2.18,.3,1.8);
  }
  function grade(){
    return rubricPanel(true)+line('M349 116H565 M349 169H565 M349 222H565')+
      center(407,103,'Submitted',dim,18)+center(521,103,'Verdict',dim,18)+
      items.map(({actual,required},i)=>{
        const y=143+i*53, start=.55+i*1.15;
        const pass=actual===required, c=pass?mint:rose;
        return reveal(start,center(407,y+7,actual,c,21,630),0,6)+
          reveal(start+.53,rect(468,y-18,97,36,c+'16',10)+
            center(532,y+7,pass?'Pass':'Fail',c,18,630))+
          mark(489,y,c,start+.56,pass);
      }).join('')+
      scan(33,116,533,154,.05,3.87,gold);
  }

  // These two panels stay in place when the evidence converges on the Stage I card.
  function sources(){
    return panel(15,16,203,119)+icon(41,44,gold,'book')+txt(64,51,'Rubric results',white,19,620)+
      line('M15 64H218')+
      items.map(({id,required,actual},i)=>{
        const x=52+i*64, pass=required===actual;
        return center(x,89,id,dim,17,580)+center(x,119,pass?'Pass':'Fail',pass?mint:rose,18,620);
      }).join('')+
      panel(15,165,203,119)+icon(41,192,blue,'log')+txt(64,199,'Execution trace',white,18,620)+
      line('M15 212H218')+
      txt(33,240,'07',blue,18,610)+txt(72,240,'Set B5',white,18)+
      txt(33,270,'08',blue,18,610)+txt(72,270,'Update report',white,18);
  }
  function evidence(){
    return sources()+
      relay('M218 76H273',gold,.35,.8)+relay('M218 224H273',blue,1.55,.8)+
      reveal(.65,panel(273,16,312,119)+txt(293,51,'Where points were lost',gold,20,610)+
        line('M273 64H585'),9)+
      items.slice(0,2).map(({id,actual,required},i)=>reveal(1.1+.48*i,
        txt(293,92+31*i,id,dim,17,580)+txt(343,92+31*i,i?'Report':'Sheet',white,18)+
        txt(565,92+31*i,actual+' ≠ '+required,rose,18,600,'end'),0,5)).join('')+
      reveal(1.85,panel(273,165,312,119)+txt(293,199,'What the agent did',blue,20,610)+
        line('M273 212H585'),9)+
      reveal(2.36,txt(293,240,'07',dim,17,580)+txt(341,240,'B5',blue,18,610)+
        txt(398,240,'=SUM(B2:B3)',white,19,580),0,5)+
      reveal(3.32,txt(293,270,'08',dim,17,580)+txt(341,270,'B5',blue,18,610)+
        txt(447,270,'Report',white,18)+txt(565,270,'$200',rose,18,610,'end'),0,5)+
      draw('M378 263H432m-7 -6l7 6-7 6',blue,3.63,.62);
  }
  function reconstruct(){
    const loss='M218 76H235Q257 76 257 98V150';
    const trace='M218 224H235Q257 224 257 202V150';
    return sources()+relay(loss,gold,.25,1.42)+relay(trace,blue,.25,1.42)+
      relay('M257 150H297',mint,1.67,.57)+
      reveal(1.56,disk(257,150,12,mint+'28')+disk(257,150,5,mint))+
      reveal(1.94,panel(297,16,288,268)+
        icon(323,45,blue,'page')+txt(346,52,'Analysis card',white,21,640)+
        line('M297 69H585 M315 141H567 M315 219H567'),10)+
      reveal(2.45,txt(316,98,'R01 + R02',gold,18,620)+
        txt(316,127,'Both totals',dim,18)+txt(566,127,'$200 ≠ $250',rose,19,600,'end'),0,5)+
      reveal(3.35,txt(316,171,'07',blue,18,620)+txt(365,171,'=SUM(B2:B3)',white,19,600),0,5)+
      reveal(4.11,txt(316,202,'Skipped row',dim,18)+txt(566,202,'B4   $50',rose,19,620,'end'),0,5)+
      reveal(4.98,txt(316,257,'08',blue,18,620)+txt(361,257,'$200',white,20,610)+txt(566,257,'Report',white,18,580,'end'),0,5)+
      draw('M424 250H494m-7 -6l7 6-7 6',blue,5.09,.52);
  }
  // Both alternatives are illustrative counterfactuals, not new scores for the original run.
  function testReport(t){
    return panel(14,15,260,270)+icon(42,45,blue,'page')+txt(67,52,'Analysis card',white,21,620)+
      line('M14 70H274')+
      txt(35,110,'R01',blue,18,620)+txt(87,110,'Sheet',white,19)+txt(253,110,'$200',rose,21,630,'end')+
      txt(35,239,'R02',blue,18,620)+txt(87,239,'Report',white,19)+txt(253,239,'$200',rose,21,630,'end')+
      relay('M220 126V208',blue,t+.22,1.1)+draw('M213 201l7 7 7-7',blue,t+1.12,.27)+
      reveal(t+.51,txt(35,173,'Copied from B5',dim,18),0,-6)+
      panel(326,15,260,270)+center(456,52,'Report-only fix',white,21,620)+line('M326 70H586 M345 173H567')+
      relay('M274 232H326',mint,t+1.42,.75)+
      reveal(t+2,txt(348,210,'R02',blue,18,620)+txt(409,210,'$250',mint,21,630)+
        txt(348,248,'Report corrected',mint,18,580),5)+mark(550,204,mint,t+2.36)+
      relay('M274 103H326',rose,t+2.88,.75)+
      reveal(t+3.4,txt(348,110,'R01',blue,18,620)+txt(409,110,'$200',rose,21,630)+
        txt(348,148,'Still $50 short',rose,18,580),5)+mark(550,104,rose,t+3.76,false);
  }
  // Keep the taxonomy codes visible alongside their translated meanings.
  const code=(x,y,name,c,size=19)=>`<g translate="no">${txt(x,y,name,c,size,650)}</g>`;
  function matchStage(t){
    const categories=[
      ['Know','Rules & evidence',mint],
      ['Act','Method & execution',blue],
      ['Close','Checks & delivery',violet],
      ['Infra','Tools & limits',dim]
    ];
    return panel(14,15,238,270)+icon(42,45,blue,'page')+txt(68,52,'Analysis card',white,21,620)+
      line('M14 70H252 M30 198H236')+
      txt(34,103,'07',blue,18,630)+txt(71,103,'Set B5',white,19,600)+
      txt(34,139,'=SUM(B2:B3)',white,22,600)+txt(34,175,'Skipped row',dim,18)+txt(233,175,'B4   $50',rose,18,630,'end')+
      txt(34,232,'08',dim,18,630)+txt(71,232,'Update report',dim,18)+txt(34,263,'$200',white,19,610)+
      line('M96 256H144m-7 -6l7 6-7 6',dim,2)+txt(233,263,'Report',dim,18,540,'end')+
      panel(304,15,282,270)+icon(334,45,blue,'stack')+txt(361,52,'Taxonomy',white,21,620)+
      line('M304 70H586')+
      reveal(t+.55,rect(23,79,219,110,'#ff9fba0a',9,rose))+
      draw('M143 146h27',rose,t+1.16,.56,2.6)+
      relay('M242 135H266Q278 135 278 146Q278 150 290 150H313',blue,t+1.9,1.38)+
      categories.map(([name,meaning,tone],i)=>{
        const y=99+51*i;
        return (i===1?reveal(t+3.05,rect(313,y-22,264,44,'#2455ad',9,blue)): '')+
          code(326,y+6,name,i===1?white:tone,18)+txt(562,y+6,meaning,white,17,540,'end');
      }).join('')+
      draw('M371 166h187',blue,t+3.75,.77,1.6);
  }
  function testRange(t){
    const change=t+2.1, done=change+1.3;
    return panel(14,15,212,270)+icon(42,45,blue,'sheet')+txt(67,52,'Expenses',white,21,620)+
      line('M14 70H226 M14 226H226')+
      rect(27,81,186,88,'#5ae2cc0a',8)+
      `<rect x="27" y="81" width="186" height="88" rx="8" fill="#5ae2cc0c" stroke="${mint}" stroke-width="2" data-extend="${change} 1.3 88 136"/>`+
      reveal(t+.2,rect(27,177,186,40,'#ff9fba16',8,rose),0,0,change+.36)+
      [120,80,50].map((n,i)=>txt(43,108+48*i,'B'+(2+i),dim,18,600)+
        txt(193,108+48*i,'$'+n,white,21,610,'end')).join('')+
      txt(43,262,'B5',blue,18,620)+
      reveal(t-.4,txt(193,263,'$200',rose,24,640,'end'),0,0,done)+
      reveal(done,txt(193,263,'$250',mint,24,640,'end'),0,5)+
      relay('M213 197H240Q254 197 254 180V150Q254 136 266 136H280',mint,change+.41,1.07)+
      panel(280,15,306,270)+txt(303,52,'Cell B5',white,21,620)+txt(564,52,'Range only',blue,18,580,'end')+
      line('M280 70H586 M302 180H564')+
      txt(302,105,'Same method',dim,17)+
      txt(302,149,'=',white,27)+txt(322,149,'SUM',mint,26,650)+txt(386,149,'(B2:',white,26,580)+
      txt(496,149,')',white,26,580)+
      reveal(t-.4,rect(445,115,47,45,'#59334e',7,rose)+center(469,148,'B3',rose,25,640),0,0,change+.76)+
      scan(446,114,45,45,change,.84,blue)+
      reveal(change+.77,rect(445,115,47,45,'#13474d',7,mint)+center(469,148,'B4',mint,25,640),0,6)+
      center(353,211,'R01',dim,18)+center(511,211,'R02',dim,18)+
      reveal(t-.4,center(353,250,'$200',rose,26,630),0,0,done)+
      reveal(done,center(353,250,'$250',mint,26,650),0,5)+
      draw('M410 240H453m-8 -7l8 7-8 7',mint,done+.5,.82,2.5)+
      reveal(t-.4,center(511,250,'$200',rose,26,630),0,0,done+1.25)+
      reveal(done+1.25,center(511,250,'$250',mint,26,650),0,5);
  }
  function matchType(t){
    const comparisons=[
      ['SUM is correct','Strategy or reasoning'],
      ['No sign of overreach','Boundary or safety violation'],
      ['One row omitted','Implementation bug']
    ];
    return panel(14,15,572,270)+icon(40,44,blue,'page')+txt(65,51,'Evidence and repair',white,19,620)+
      icon(319,44,blue,'stack')+txt(344,51,'Act subtypes',white,19,620)+line('M14 69H586')+
      comparisons.map(([fact,type],i)=>{
        const y=97+i*50, at=t+.2+i*1.25, match=i===2;
        const c=match?mint:dim;
        return (match?reveal(at+.68,rect(24,y-22,552,44,'#154847',9,mint)): '')+
          txt(307,y+6,type,match?white:dim,18,match?620:510)+
          reveal(at,txt(36,y+6,fact,white,18,550),-7)+
          draw(`M236 ${y}h24`,c,at+.31,.42)+mark(279,y,c,at+.68,match);
      }).join('')+
      reveal(t+4.05,rect(24,230,552,44,'#2557b5',10,'#76acff')+
        code(43,259,'Act',white,21)+line('M96 252h29m-7 -6l7 6-7 6',white,2.1)+
        txt(144,259,'Implementation bug',white,21,650)+txt(557,258,'Primary error','#ddeaff',17,560,'end'),0,6);
  }
  function diagnose(){
    return decisions.map(({at,scene},i)=>
      `<g data-decision="${i}">${scene(at)}</g>`
    ).join('');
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
        const label=center(487,y+6,name,c,18,570);
        return (i===1?relay(route,blue,2.65,1):line(route,'#374f70',1.6))+
          rect(395,y-25,184,50,'#142b4a',10,'#314968')+(i===1?reveal(-.5,label,0,0,3.54):label);
      }).join('')+
      reveal(3.42,rect(395,79,184,60,'#2755b8',11,blue)+center(487,102,'Act',white,18,630)+
        center(487,126,'Implementation bug','#deecff',16,540));
  }
  const frames=[rubric,grade,evidence,reconstruct,diagnose,validate,count];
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
  const explanation=(title,text)=>`<h4>${title}</h4><p>${text}</p>`;
  const decisionPanels=`<div class="dx-reasons">${decisions.map(({title,copy})=>
    `<div aria-hidden="true">${explanation(title,copy)}</div>`).join('')}</div>
    <div class="dx-choices" role="group" aria-label="Steps in the diagnosis">${decisions.map(({tab})=>
      `<button type="button">${tab}</button>`).join('')}</div>`;
  el('copy').innerHTML=steps.map(([,,role,actor,title,text],i)=>
    `<div class="dx-caption" aria-hidden="true"><span class="dx-${role}">${actor}</span>
    ${i===diagnosisStep?decisionPanels:explanation(title,text)}</div>`).join('');
  const decisionButtons=Array.from(film.querySelectorAll('.dx-choices button'));
  const decisionText=Array.from(film.querySelectorAll('.dx-reasons > div'));
  const decisionStart=steps[diagnosisStep][0];
  const decisionEnd=i=>i+1<decisions.length?decisionStart+decisions[i+1].at:endOf(diagnosisStep);
  let selectedDecision=-1;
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
    // Wipe between panels during playback. A paused frame always shows one whole panel.
    for(const node of group.querySelectorAll('[data-decision]')){
      const i=Number(node.dataset.decision);
      const from=decisions[i].at, until=decisions[i+1]?.at??(endOf(diagnosisStep)-decisionStart);
      tracks.push(t=>{
        const wipe=playing&&!reduce?.matches&&i+1<decisions.length&&t>=until-.38;
        const entering=playing&&!reduce?.matches&&i>0&&t>=from-.38&&t<from;
        const show=entering||(t>=from&&t<until);
        opacity(node,show?1:0);
        if(!show)return;
        if(wipe)node.style.clipPath=`inset(0 0 0 ${phase(t,until-.38,.38)*100}%)`;
        else if(entering)node.style.clipPath=`inset(0 ${(1-phase(t,from-.38,.38))*100}% 0 0)`;
        else node.style.clipPath='none';
      });
    }
    for(const node of group.querySelectorAll('[data-extend]')){
      const [at,span,from,to]=node.dataset.extend.split(' ').map(Number);
      tracks.push(t=>node.setAttribute('height',from+(to-from)*phase(t,at,span)));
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
  const clock=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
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
    const local=Math.round((time-steps[index][0])*1000)/1000, shot=shots[index];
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
    let still=endOf(index);
    if(index===diagnosisStep){
      const choice=decisions.findLastIndex(({at})=>local>=at);
      if(choice!==selectedDecision){
        selectedDecision=choice;
        decisionButtons.forEach((button,i)=>{
          button.setAttribute('aria-pressed',String(i===choice));
          decisionText[i].setAttribute('aria-hidden',String(i!==choice));
        });
      }
      still=decisionEnd(choice)-.4;
    }
    const sample=reduce?.matches ? still-steps[index][0] : local;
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
  function showDecision(i){
    time=playing?decisionStart+decisions[i].at+.25:decisionEnd(i)-.5;
    previous=null;
    paint();
  }
  decisionButtons.forEach((button,i)=>button.addEventListener('click',()=>showDecision(i)));
  chapters.forEach((button,i)=>button.addEventListener('click',()=>{
    if(i===diagnosisStep)return showDecision(0);
    time=playing?steps[i][0]+.25:endOf(i)-.4;
    previous=null;
    paint();
  }));
  function openDiagnosis(){
    if(location.hash==='#diagnosis-act'){
      time=decisionStart;
      run(!reduce?.matches);
    }
  }
  window.addEventListener('hashchange',openDiagnosis);
  reduce?.addEventListener('change',()=>run(false));
  document.addEventListener('visibilitychange',schedule);
  film.hidden=false;
  run(playing);
  openDiagnosis();
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting&&entry.intersectionRatio>=.35;
      schedule();
    },{threshold:[0,.35]}).observe(el('art'));
  }
})();

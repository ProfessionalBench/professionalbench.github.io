/* Vector film for Figure 1. All coordinates are in the 640 × 360 scene.
   Each scene can be sought independently, including during GIF export. */
(() => {
  'use strict';
  const canvas = document.getElementById('workflow-canvas');
  const player = canvas.closest('figure');
  const byId = id => document.getElementById(id);
  const ink = '#112e58', blue = '#285db6', teal = '#087e79', muted = '#506987';
  const icon = (name,x,y,w,h=w,id='') =>
    `<use href="#pb-art-${name}" x="${x}" y="${y}" width="${w}" height="${h}" ${id?`id="${id}"`:''}/>`;
  const label = (x,y,txt,size=18,fill=ink,weight=550,align='start') =>
    `<text x="${x}" y="${y}" fill="${fill}" font-weight="${weight}" font-size="${size}" text-anchor="${align}">${txt}</text>`;
  const box = (x,y,w,h,r=15,fill='#fff',stroke='#cfdef2') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;
  const path = (d,c=blue,width=2) =>
    `<path d="${d}" stroke="${c}" stroke-width="${width}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;

  const group = (id,children) => `<g id="${id}">${children}</g>`;
  const star = (x,y,s) => `<path transform="translate(${x} ${y}) scale(${s})" fill="#6396e6" d="M0-10Q1-1 9 0Q1 1 0 10Q-1 1-9 0Q-1-1 0-10"/>`;


  // The same tax return leaves the tree, stays on screen as a case heading,
  // and returns to the stack of briefs at the end of the loop.
  const circle = (cx,cy,r,fill,stroke='none',width=1.4) =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const trace = (id,d,stroke,w=2.5) =>
    `<path id="${id}" d="${d}" stroke="${stroke}" stroke-width="${w}" pathLength="1" fill="none" stroke-linecap="round"/>`;
  const sky = '#336cdb', mint = '#00a49f', orange = '#df7345';
  const token = (id,col,r=4) => group(id,circle(0,0,r*2.8,col+'28')+circle(0,0,r,col,'white',1.4));

  function taxonomy(){
    const fields = ['Finance','Law','Healthcare'].map((d,i)=>{
      const y=83+82*i;
      return group('field-'+i,
        box(27,y,202,65,17,'#ffffff','#d6e4fa')+
        group('glow-'+i,box(27,y,202,65,17,'url(#focus-card)',sky))+
        icon(d.toLowerCase(),45,y+14,36)+label(95,y+40,d,21,ink,630));
    }).join('');
    const deck = group('collection',`
      ${circle(436,177,123,'url(#orb)')}
      <ellipse cx="436" cy="149" rx="147" ry="72" fill="none" stroke="#9ebff9" stroke-dasharray="3 5" transform="rotate(-18 436 149)"/>
      ${token('satellite',sky)}
      ${group('stack-a',icon('records',333,118,103))}
      ${group('stack-b',icon('draft',443,99,103))}
      ${icon('rules',388,78,99,126)}
      ${group('twinkle',star(327,93,1.25)+star(552,215,.95)+star(514,68,.66))}
      ${label(436,263,'A finished file can hide',21,blue,690,'middle')}
      ${label(436,291,'the decisions behind it.',21,ink,550,'middle')}`);
    const nodes=['Taxation','Corporate Tax','Tax Compliance','Return Review','Tax return review'].map((word,i)=>{
      const x=280+i*24,y=102+i*48,last=i===4;
      const d=i===0?'M228 116H242Q251 116 251 107V103Q251 102 260 102H280':`M${x-24} ${y-41}v28q0 13 13 13h11`;
      return trace('twig-'+i,d,'#6b96e4',2.5)+group('bud-'+i,
        circle(x,y,7,last?mint:blue,'white',2)+
        (last?box(x+15,y-29,218,58,14,'#dcfaf3','#68c7c4'):'')+
        label(x+(last?60:18),y+7,word,last?17.4:20,last?teal:ink,last?660:560));
    }).join('');
    return group('tree-heading',label(29,48,'How do we benchmark real work?',28,ink,680))+
      fields+deck+nodes+token('tracer',sky,4.5);
  }

  // The shoulder and head share a breathing motion. Each hand has a
  // separate wrist and three articulated fingertips above a fixed keyboard.
  function brief(){
    const layer=name=>icon(name,0,0,175,110,'analyst-'+name);
    const hand=(side)=>group('wrist-'+side,`
      <path d="M-3 -6Q4 -10 10 -8L16 -5 13 0 7 2 0 2Z" fill="#fff" stroke="#082951" stroke-width="1.65" stroke-linejoin="round"/>
      <path d="M-5 -6H0V2H-5Z" fill="#8eeaf0" stroke="#082951" stroke-width="1.45"/>
      ${[0,1,2].map(i=>group('finger-'+side+i,`
        <path d="M${8+3*i} ${-6+i*.6}q4 1 4 6" stroke="#0b2d55" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M${8+3*i} ${-6+i*.6}q4 1 4 6" stroke="white" stroke-width="1.9" fill="none" stroke-linecap="round"/>`)).join('')}`);
    const person=`
      <ellipse cx="85" cy="100" rx="86" ry="5" fill="#bed5f9"/>
      ${group('shoulders',layer('body')+layer('tie')+group('nod',layer('head')+
        group('blink',layer('eyes'))+layer('smile')+path('M47 25q3 -2 6 -1m9 0q3 -1 5 1',ink,1.2)))}
      ${layer('desk')}
      ${box(35,92,64,4,2,'#a4e2ef',ink)}
      ${Array.from({length:10},(_,i)=>group('key-'+i,box(38+i*5,89,4,3,1,'white',ink))).join('')}
      ${hand('b')}${hand('a')}
      ${layer('books')}
      ${group('laptop',layer('computer')+group('light',circle(108,79,5,'#82fbff88')))}
      ${group('spark',layer('rays'))}
      ${group('typing',path('M51 76l-4 -5M61 73l1 -7M72 74l5 -5',sky,1.9))}
      ${group('key-waves',path('M65 79l1 -5M75 76l4 -7M82 78l4 -3',mint,1.8))}
    `;
    const speech=[
      [79,'note','I need to review a draft','tax return.'],
      [166,'records','I have two records. One','corrects the other.'],
      [253,'return','I’ll send the revised return','and a memo on my changes.']
    ].map(([y,img,a,b],i)=>group('say-'+i,`
      ${box(249,y,367,76,18,i===2?'#ddfaf3':'white',i===2?'#83d8c9':'#c8daf1')}
      <path d="M250 ${y+39}l-14 13 14-1" stroke="${i===2?'#83d8c9':'#c8daf1'}" stroke-width="1.4" fill="${i===2?'#ddfaf3':'white'}"/>
      ${icon(img,265,y+16,38,45)}
      ${[a,b].map((str,k)=>`<text id="speech-${i}-${k}" x="317" y="${y+31+24*k}" data-line="${str}" font-size="18.5" font-weight="530" fill="${ink}">${str}</text>`).join('')}
      `)).join('');
    const docs=['corrections','draft','rules'].map((name,i)=>
      group('brief-doc-'+i,icon(name,-21,-23,42,46))).join('');
    return group('desk-glow',circle(120,204,103,'url(#orb)')+
      `<circle cx="120" cy="204" r="109" stroke="#9fbff1" fill="none" stroke-dasharray="3 7"/>`)+
      docs+group('desk-worker',person)+speech;
  }



  // Each position keeps the same responsibility throughout the example.
  // When the benchmark resolves it, the corresponding decision disappears.
  const positions=[109,320,531];
  const steps=[
    {art:'know', title:'Choose a record', question:'Which is current?', given:'Record preselected',
     risk:'Can it spot the outdated record?', role:'Know', action:'Find the valid record'},
    {art:'gears', title:'Revise the return', question:'What must change?', given:'Edits prescribed',
     risk:'Can it choose which entries to edit?', role:'Act', action:'Plan and make edits'},
    {art:'close', title:'Verify the totals', question:'Do they add up?', given:'Totals prechecked',
     risk:'Can it catch an incorrect total?', role:'Close', action:'Recalculate and verify'}
  ];
  const coral='#bd3c22', rust='#8d301b', emerald='#00796d';
  const center=(y,word,size=20,fill=ink,weight=540)=>label(320,y,word,size,fill,weight,'middle');
  const tickMark=path('M-5 0l3 3 7-7','#fff',2.6);
  const crossMark=path('M-4 -4l8 8m0 -8l-8 8','#fff',2.6);
  const pin=(ok)=>circle(0,0,11,ok?emerald:coral,'white',2)+(ok?tickMark:crossMark);

  function chain(){
    const nodes=steps.map((s,i)=>group('step-'+i,
      circle(0,0,46,'#e1edff')+circle(0,0,38,'white','#9bbbf5',2)+
      group('omit-'+i,circle(0,0,46,'#ffdfd2')+circle(0,0,38,'#fff6ef',orange,2))+
      group('back-'+i,circle(0,0,46,'#c8f4eb')+circle(0,0,38,'white',mint,2))+
      group('step-icon-'+i,icon(s.art,-24,-24,48,48))+
      group('removed-'+i,pin(false))+group('restored-'+i,pin(true))+
      group('words-'+i,
        group('task-name-'+i,label(0,78,s.title,20,ink,675,'middle')+
          group('question-'+i,label(0,105,s.question,17.5,muted,510,'middle')))+
        group('given-'+i,label(0,105,s.given,18,coral,670,'middle'))+
        group('role-'+i,label(0,76,s.role,23,emerald,720,'middle')+
          label(0,103,s.action,17.6,ink,530,'middle'))))).join('');
    const links=[0,1].map(i=>group('link-'+i,
      trace('connector-'+i,'M-54 0H54',blue,2.6)+path('M46 -7l8 7-8 7','currentColor',2.6)+
      token('flow-dot-'+i,sky,4.4))).join('');
    const returned=group('feedback',
      trace('feedback-line','M531 244V253Q531 269 514 269H126Q109 269 109 253V244',mint,2.5)+
      path('M102 251l7-8 7 8',emerald,2.4)+token('feedback-dot',emerald,4.8)+
      center(310,'A mismatch sends the agent back to the source.',20,emerald,640));
    return links+nodes+returned;
  }

  function shortcuts(){
    const notes=steps.map((s,i)=>group('risk-'+i,
      label(48,303,s.risk,20,ink,590)+
      box(435,277,164,39,19,'#fae1d5','none')+
      label(517,302,['2 decisions left','1 decision left','0 decisions left'][i],17.5,rust,670,'middle'))).join('');
    return group('real-note',box(25,263,590,68,18,'#e7f0ff','#c4d8ff')+
      center(305,'A workflow links these decisions.',23,blue,640))+
      group('warning-note',box(25,263,590,68,18,'#fff7f1','#f5c0a7')+notes)+
      group('compression-summary',
        box(25,252,590,91,17,'#fff5eb','#f4b185')+
        group('compression-alert',`<path d="M-15 8  -4 -12Q0 -19 4 -12L15 8Q18 14 11 14H-11Q-18 14 -15 8Z" fill="#ed702e" stroke="#c5521d" stroke-width="1.3"/>`+
          path('M0 -5v7','white',3.4)+circle(0,8,1.9,'white'))+
        group('compression-title',label(340,284,'Workflow compression',23,'#b5441a',700,'middle'))+
        group('compression-explanation',center(317,'All three choices are made before the agent starts.',21,ink,550)));
  }

  function solution(){
    const rays=Array.from({length:16},(_,i)=>
      `<g transform="rotate(${22.5*i})">${path('M0 59V'+(i%2?79:99),i%2?'#41dace':'#79adff',i%2?2:3)}</g>`).join('');
    return group('burst',rays)+
      group('crest',circle(0,0,52,'#b7f9f1','#ffffff',2)+icon('close',-32,-32,64,64))+
      group('pb-name',`<text x="320" y="0" font-size="51" font-weight="755" text-anchor="middle"
          letter-spacing="-2.4" fill="${ink}">Professional<tspan fill="#255dcc">Bench</tspan></text>`)+
      group('pledge',center(277,'We leave the decisions to the agent.',24,ink,590))+
      group('review-label',label(610,42,'Tax return review',18,emerald,635,'end'))+
      group('repair-note',center(296,'Independent experts restore the decisions',20,blue,610)+
        center(324,'the original job requires.',20,blue,610));
  }


  function evidence(){
    const D=window.PROFESSIONAL_BENCH;
    const counts=[
      ['records',D.stats.workflows,'workflows'],
      ['draft',D.stats.tasks,'tasks'],
      ['rules',D.stats.rubrics,'rubric items']
    ].map(([art,count,name],i)=>group('count-'+i,
      circle(0,0,38,'white','#bad0f5',2)+icon(art,-23,-23,46,46)+
      label(0,83,count.toLocaleString('en-US'),34,blue,740,'middle')+
      label(0,111,name,19,ink,570,'middle'))).join('');
    const inputs=[['artifacts','Files'],['store','Activity log'],['state','Final state']].map(([art,word],i)=>
      group('proof-'+i,icon(art,-20,-21,40,42)+label(28,7,word,18))).join('');
    const lines=['M178 100Q191 100 191 124V133Q191 155 211 155','M177 155H211',
      'M178 210Q191 210 191 186V177Q191 155 211 155',
      'M378 155H391Q400 155 400 145V126Q400 116 410 116H430',
      'M378 155H391Q400 155 400 165V185Q400 195 410 195H430'];
    const circuit=lines.map((d,i)=>trace('circuit-'+i,d,i>2?mint:'#739eea',2.2)+token('packet-'+i,i>2?mint:sky,3.6)).join('')+
      inputs+
      group('rubrics',box(210,69,171,173,23,'url(#focus-card)','#a5c1ff')+
        circle(295,122,38,'white','#b8d4ff')+
        label(295,190,'Dense rubrics',21,blue,690,'middle')+label(295,218,'Hybrid checks',18,ink,520,'middle'))+
      group('outcome-0',box(425,79,190,72,16,'white','#bcdadf')+icon('score',438,96,39,39)+
        label(487,109,'Outcome',18)+label(487,132,'Score',18))+
      group('outcome-1',box(425,160,190,72,16,'white','#bcdadf')+icon('pass',438,177,39,39)+
        label(487,190,'Professional',17.8)+label(487,213,'Pass Rate',17.8))+
      group('diagnosis',box(24,264,592,71,16,'#e0f8f2','#9fddd1')+icon('know',43,278,40,42)+
        label(98,293,'Trace each error to a decision',20,emerald,680)+
        label(98,318,'Did the agent use the corrected record?',18,ink,510));
    return group('build-label',label(610,42,'Task design',18,blue,635,'end'))+
      counts+group('build-note',center(290,'Practitioners supply cases. Experts review each task.',19.5,ink,580)+
      center(319,'We test every task end to end.',19.5,ink,580))+
      group('verify-label',label(610,42,'Evaluation',18,blue,635,'end'))+
      circuit+group('seal',icon('close',-28,-28,56,56));
  }

  function caseHead(){
    return group('case-title',label(76,43,'Tax return review',26,ink,690))+
      ['Task brief','At work','A conventional benchmark'].map((word,i)=>group('case-stage-'+i,
        label(612,39,word,17,i===2?coral:blue,635,'end'))).join('')+
      group('case-note',circle(0,0,23,'#fff','#b5ccf5')+icon('note',-13,-16,26,32));
  }

  canvas.innerHTML = `
    <defs>
      ${workflowArtwork}
      <pattern id="grid-film" width="21" height="21" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="3" r="1" fill="#c4d7f6"/>
      </pattern>
      <linearGradient id="film-bg" x2=".9" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#f1f6ff"/></linearGradient>
      <radialGradient id="film-fade">
        <stop offset=".38" stop-color="white"/>
        <stop offset="1" stop-color="white" stop-opacity="0"/>
      </radialGradient>
      <mask id="film-edge" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="360">
        <rect width="640" height="360" fill="url(#film-fade)"/>
      </mask>
      <linearGradient id="focus-card" x2=".85" y2="1"><stop stop-color="#f0f7ff"/><stop offset="1" stop-color="#d4e5ff"/></linearGradient>
      <radialGradient id="orb"><stop stop-color="#c1dbff"/><stop offset="1" stop-color="#e6f0ff"/></radialGradient>
      <radialGradient id="wash"><stop stop-color="#c0d9fd" stop-opacity=".52"/><stop offset="1" stop-color="#c0d9fd" stop-opacity="0"/></radialGradient>
      <linearGradient id="cool" x2="1" y2=".3"><stop stop-color="#e9f1ff"/><stop offset="1" stop-color="#cefbf0"/></linearGradient>
    </defs>
    <g id="film-backdrop" mask="url(#film-edge)">
      <rect width="640" height="360" fill="url(#film-bg)"/>
      ${group('bloom',circle(0,0,236,'url(#wash)'))}
      <rect id="map-grid" x="-190" y="0" width="1010" height="360" fill="url(#grid-film)" opacity=".58"/>
      ${group('cool-bg',circle(320,100,460,'url(#cool)'))}
    </g>
    ${group('shot-0',taxonomy())}
    ${group('shot-1',brief())}
    ${group('shot-2',shortcuts())}
    ${group('shared-chain',chain())}
    ${group('shot-3',solution())}
    ${group('shot-4',evidence())}
    ${group('handoff',circle(0,0,28,'#fff','#92c0f7')+icon('return',-17,-20,34,40))}
    ${Array.from({length:6},(_,i)=>group('dust-'+i,star(0,0,.35+i*.06))).join('')}
    ${caseHead()}`;

  const fit = v => Math.max(0, Math.min(v,1));
  const mix = (a,b,u) => a+(b-a)*u;
  const arc = u => Math.sin(u*Math.PI);
  const phase = (t,a,b) => fit((t-a)/(b-a));
  const flow = (t,a,b) => {
    const u=phase(t,a,b);
    return u*u*(3-2*u);
  };
  const pop = u => u+(.19*arc(u)*Math.sqrt(u));
  const xy = (x,y,s=1,angle=0) => `translate(${x} ${y}) rotate(${angle}) scale(${s})`;
  const pivot = (x,y,s,angle=0)=> xy(x,y,s,angle)+` translate(${-x} ${-y})`;
  function pose(id,alpha,transform) {
    const el=byId(id);
    el.style.opacity=String(fit(alpha));
    if(transform)el.setAttribute('transform',transform);
  }
  // Draw the path and locate its moving tip in the same coordinate system.
  const lengths = new Map();
  function draw(id,u,tip,weight=1,signal=u){
    const el=byId(id);
    el.style.opacity=u>0?'1':'0';
    el.style.strokeDasharray=`${u} 1`;
    if(!tip) return;
    if(!el.getPointAtLength || signal<=0 || signal>=1) {pose(tip,0);return;}
    if(!lengths.has(el))lengths.set(el,el.getTotalLength());
    const p=el.getPointAtLength(signal*lengths.get(el));
    pose(tip,weight*fit(arc(signal)*8),xy(p.x,p.y));
  }

  // A camera move toward the selected leaf starts while its parent branches
  // are still visible. A new deck arrives under the returning file at the end.
  function moveTree(t) {
    const enter=flow(t,-.78,0), leave=flow(t,7.08,8.18);
    const fold=flow(t,2.51,3.23);
    pose('shot-0',enter*(1-leave),pivot(415,294,1+.26*leave)+xy(-40*leave,23*leave));
    pose('tree-heading',flow(t,-.49,0)*(1-flow(t,7,7.72)),xy(0,(enter-1)*18));
    for(let i=0;i<3;i++){
      const y=116+82*i, a=.86*i;
      const active=i===0 ? 1-flow(t,.65,.97)+flow(t,2.35,2.77)
        : flow(t,a-.23,a+.12)*(1-flow(t,a+.65,a+.98));
      const arrive=flow(t,-1+.12*i,-.25+.12*i);
      pose('field-'+i,arrive*(.88+.12*active-fold*(i?.36:0)),xy(31*(arrive-1),0)+pivot(127,y,1+.035*active));
      pose('glow-'+i,active);
    }
    const spin=2*Math.PI*t/3;
    pose('collection',1-fold,xy(72*fold,3*Math.sin(spin))+pivot(436,177,.56+.44*enter-.24*fold));
    for(let i=0;i<2;i++){
      const d=i?1:-1;
      pose(i?'stack-b':'stack-a',1,pivot(436,176,1,d*(15+3*Math.sin(spin)-21*fold))+xy(-d*35*fold,0));
    }
    pose('satellite',.85,xy(436+141*Math.cos(spin),149+69*Math.sin(spin)-38*Math.cos(spin)));
    pose('twinkle',.62+.38*Math.cos(2*spin));
    pose('tracer',0);
    for(let i=0;i<5;i++){
      const at=2.9+i*.66, u=flow(t,at,at+.52);
      draw('twig-'+i,u,u>0&&u<1?'tracer':null);
      const v=flow(t,at+.26,at+.7);
      pose('bud-'+i,v*(i===4?1-flow(t,7,7.67):1),pivot(280+i*24,102+i*48,.68+.32*pop(v)));
    }
  }

  function moveDesk(t){
    const start=flow(t,7.42,8.64), pass=flow(t,15.45,16.99);
    pose('desk-glow',start*(1-pass),pivot(120,204,.35+.65*start-.5*pass));
    const breath=Math.sin(4*t);
    const look=flow(t,9.76,10.18)-flow(t,10.5,11.05)+flow(t,12.33,12.72)-flow(t,13.15,13.55);
    const nod=flow(t,14.15,14.52)-flow(t,14.52,14.87);
    const rhythm=18.8*t+1.2*Math.sin(t*3.65)+.45*Math.sin(t*7);
    const typing=(1-.8*look)*(1-flow(t,15.08,15.56));
    const strokeA=.5+.5*Math.sin(rhythm), strokeB=.5+.5*Math.sin(rhythm+2.86);
    const scale=1.33*pop(start)*(1-.73*pass);
    // The document moves from the desk to the first decision.
    pose('desk-worker',start*(1-flow(t,15.95,16.56)),
      xy(146-87*pass,280-98*pass+35*(1-start),scale,-5*pass)+'translate(-105 -80)');
    pose('shoulders',1,xy(.85*breath,1.15*breath+.32*Math.cos(rhythm)));
    pose('nod',1,xy(1.8*breath-2*look,1.9*nod-2*look)+pivot(52,50,1,4+3*breath-11*look+6*nod));
    const blink=Math.min(...[8.96,11.3,13.38,15.23].map(k=>Math.abs(t-k)));
    pose('blink',1,`translate(${1-1.4*look} ${30.3-2.1*look}) scale(1 ${.09+.91*flow(blink,0,.095)}) translate(0 -29.5)`);
    for (const [id,d,x] of [['a',strokeA,39],['b',strokeB,60]]) {
      const lift=d*typing;
      pose('wrist-'+id,1,xy(x+1.35*Math.sin(7*t+x),88.6-4.2*lift,1,-13*lift+1));
      for(let j=0;j<3;j++){
        const curl=typing*(1-Math.cos(rhythm+j*.9+x));
        pose('finger-'+id+j,1,pivot(8+3*j,-6,1,-10*curl));
      }
    }
    for(let i=0;i<10;i++){
      const down=i<2?0:Math.max(0,1-4*(i<6?strokeA:strokeB))*typing;
      pose('key-'+i,1,xy(0,down*1.7));
      byId('key-'+i).firstElementChild.setAttribute('fill',down>.42?'#11d5c2':'#fff');
    }
    pose('typing',strokeA*typing,xy(0,2.6*(1-strokeA)));
    pose('key-waves',strokeB*typing,xy(0,2*(1-strokeB)));
    pose('light',.25+.68*strokeA);
    pose('spark',.18+.7*look+.11*breath,pivot(86,37,.8+.23*look));
    for(let i=0;i<3;i++){
      const fall=flow(t,7.95+i*.17,8.76+i*.17), out=flow(t,15.25+i*.12,16.22+i*.08);
      const x=60+i*65;
      pose('brief-doc-'+i,fall*(1-out),xy(mix(x,137,out),mix(108+Math.sin(2.7*t+i)*4,242,out)-70*(1-fall),(.6+.4*fall)*(1-.7*out),8*(i-1)+3*breath));
      const a=[8.48,10.59,12.86][i], open=flow(t,a,a+.47), close=flow(t,15.2+i*.23,16.24+i*.21);
      const y=117+87*i;
      pose('say-'+i,open*(1-close),xy(0,17*(1-open))+pivot(284,y,.74+.26*pop(open)-.64*close)+xy(-120*close,(160-y)*close));
      const v=phase(t,a+.18,a+1.41);
      for(let j=0;j<2;j++){
        const el=byId(`speech-${i}-${j}`), str=el.dataset.line;
        const n=Math.floor(str.length*fit(2*v-j));
        const content=str.slice(0,n)+(n>0&&n<str.length?'▏':'');
        if(el.textContent!==content)el.textContent=content;
      }
    }
  }



  // The work, omission and recovery stages share one set of nodes. Moving the
  // actual decisions makes the change in responsibility visible at every step.
  const omissions=[20.28,22.49,24.7];
  const recovery=[34.43,35.48,36.53];
  function moveChain(t){
    const transition=flow(t,31.12,31.95);
    const restored=flow(t,34.02,35.25);
    const out=flow(t,40.48,41.37);
    const solution=t>=33;
    const spread=1-transition+restored;
    const y=122;
    pose('shared-chain',1-out);
    for (let i=0;i<3;i++){
      const enter=flow(t,16.05+i*.68,16.68+i*.68);
      const cut=flow(t,omissions[i],omissions[i]+.5);
      const back=flow(t,recovery[i],recovery[i]+.56);
      const impact=arc(cut)+arc(back);
      const x=320+(positions[i]-320)*spread;
      const weight=enter*(1-flow(t,31.22,31.82)+flow(t,34.4,34.83));
      const size=(.62+.38*spread)*(.67+.33*pop(enter))*(1+.085*impact);
      pose('step-'+i,weight,xy(x,y+24*(1-enter),size));
      pose('omit-'+i,cut-back);
      pose('back-'+i,back);
      pose('removed-'+i,cut-back,xy(30,-29,.65+.35*cut+.35*impact,-14*impact));
      pose('restored-'+i,back,xy(30,-29,.66+.34*back+.35*impact));
      pose('step-icon-'+i,1-(cut-back)*.49,xy(0,0,1-.09*impact,i===1?35*Math.sin(3*t)*(1-cut+back):0));
      // Clear the old labels before the new responsibility slides into place.
      const showWords=flow(t,16.51,16.83)-flow(t,31.07,31.54)+flow(t,34.78,35.19);
      pose('words-'+i,showWords*(1-flow(t,40.45,40.92)),xy(0,9*(1-showWords)));
      const old=1-flow(back,0,.48);
      pose('task-name-'+i,old,xy(0,-10*back));
      pose('question-'+i,1-flow(cut,0,.48),xy(0,-12*cut));
      pose('given-'+i,flow(cut,.48,1)*old,xy(0,11*(1-cut-back)));
      pose('role-'+i,flow(back,.48,1),xy(0,12*(1-back)));
    }
    for(let i=0;i<2;i++){
      const start=solution?recovery[i]+.36:16.39+i*.68;
      const u=phase(t,start,start+.47);
      const col=solution?emerald:t>=omissions[i]?orange:sky;
      const el=byId('link-'+i);
      el.setAttribute('color',col);
      byId('connector-'+i).setAttribute('stroke',col);
      pose('link-'+i,fit(u*4)*fit((spread-.55)*3)* (1-out),xy(320+(i?105.5:-105.5)*spread,y,spread));
      draw('connector-'+i,u,'flow-dot-'+i);
    }
    pose('real-note',flow(t,17.78,18.44)*(1-flow(t,19.65,20)),xy(0,15*(1-flow(t,17.78,18.44))));
    pose('warning-note',flow(t,19.98,20.54)*(1-flow(t,26.72,27.27)));
    for(let i=0;i<3;i++){
      const a=omissions[i], b=omissions[i+1]||27;
      const arrive=flow(t,a-.1,a+.33), exit=flow(t,b-.38,b);
      pose('risk-'+i,arrive-exit,xy(0,13*(1-arrive-exit)));
    }
    // The missing decisions stay visible above the definition.
    const summary=flow(t,27.04,27.64);
    pose('compression-summary',summary*(1-transition),xy(0,10*(1-summary)));
    pose('compression-title',summary);
    pose('compression-alert',summary,xy(189,275,pop(summary)*(1+.07*Math.sin((t-27.64)*7)*flow(t,27.64,27.9))));
    pose('compression-explanation',flow(t,27.28,27.9));
    const loop=phase(t,37.89,39.58);
    pose('feedback',flow(t,37.85,38.32)*(1-flow(t,40.4,40.97)));
    draw('feedback-line',loop,'feedback-dot');
    byId('feedback').children[1].style.opacity=flow(t,39.15,39.57);
  }

  function revealBench(t){
    const arrive=flow(t,31.38,32.16);
    const settle=flow(t,33.73,34.81);
    const spread=phase(t,31.48,32.88);
    const end=flow(t,49.85,50.49);
    pose('cool-bg',arrive*(1-.85*settle)*(1-end),pivot(320,99,arrive));
    pose('burst',arc(spread),xy(320,104,.51+.83*spread,18*spread));
    pose('crest',arrive*(1-end),xy(320-277*settle,98-65*settle,
      (.47+.53*arrive+.25*arc(arrive))*(1-.59*settle),-10*arc(arrive)));
    const brand=flow(t,31.65,32.32);
    pose('pb-name',brand*(1-end),xy(320-128*settle,217-174*settle+35*(1-brand),
      (.63+.37*brand+.13*arc(brand))*(1-.45*settle))+'translate(-320 0)');
    const caption=flow(t,32.04,32.56);
    pose('pledge',caption*(1-settle),xy(0,18*(1-caption)));
    pose('review-label',settle*(1-flow(t,40.28,40.58)));
    const note=flow(t,34.45,35.05);
    pose('repair-note',note*(1-flow(t,37.47,37.97)),xy(0,18*(1-note)));
  }

  function verify(t){
    const close=flow(t,49.71,50.57);
    pose('shot-4',1-close,pivot(436,177,1-.57*close));
    const build=flow(t,40.51,41.18), checks=flow(t,44.62,45.39);
    pose('build-label',build*(1-flow(t,44.31,44.62)));
    pose('build-note',flow(t,41.4,42)*(1-checks));
    pose('verify-label',checks);
    for(let i=0;i<3;i++){
      const arrive=flow(t,40.59+i*.26,41.28+i*.26);
      const fold=flow(t,44.46+i*.13,45.36+i*.13);
      pose('count-'+i,arrive*(1-fold),xy(mix(positions[i],49,fold),112+fold*(i*55-12),(.53+.47*arrive)*(1-.66*fold)));
      const u=flow(t,44.99+i*.16,45.58+i*.16);
      pose('proof-'+i,u,xy(49+12*(1-u),100+i*55,pop(u)));
    }
    const core=flow(t,45.13,45.9);
    pose('rubrics',core,pivot(295,122,.48+.52*pop(core)));
    pose('seal',core,xy(295,122,pop(core)));
    for(let i=0;i<5;i++){
      const a=i<3?45.45+.19*i:46.32+.35*(i-3);
      const u=phase(t,a,a+.53);
      draw('circuit-'+i,u,'packet-'+i);
    }
    for(let i=0;i<2;i++){
      const u=flow(t,46.72+i*.38,47.23+i*.38);
      pose('outcome-'+i,u,xy(-22*(1-u),0)+pivot(425,116+i*79,.82+.18*pop(u)));
    }
    const issue=flow(t,47.42,47.98);
    pose('diagnosis',issue,xy(0,52*(1-issue)));
  }


  function carry(t){
    const lift=flow(t,6.97,8.54), returnToDeck=flow(t,49.61,50.98);
    const note=flow(t,5.86,6.23)*(1-flow(t,31.02,31.55))+fit(arc(returnToDeck)*4);
    const x=mix(415,44,lift)+392*returnToDeck;
    const y=mix(294,34,lift)-48*arc(lift)+118*returnToDeck+59*arc(returnToDeck);
    const swell=arc(lift)+arc(returnToDeck);
    pose('case-note',note,xy(x,y,.73+.27*lift+1.53*swell,-18*arc(lift)+18*arc(returnToDeck)));
    const head=flow(t,7.97,8.68)*(1-flow(t,31.02,31.55));
    pose('case-title',head,xy(-18*(1-head),0));
    const cuts=[8,16.14,19.86,31.54];
    for(let i=0;i<3;i++){
      const up=flow(t,cuts[i],cuts[i]+.48), down=flow(t,cuts[i+1]-.44,cuts[i+1]);
      pose('case-stage-'+i,up-down,xy(0,16*(1-up-down)));
    }
    const fly=flow(t,15.46,16.65);
    const tx=287-178*fly, ty=291-169*fly-68*arc(fly);
    pose('handoff',fit(4*arc(fly)),xy(tx,ty,.5+.66*arc(fly),-20*arc(fly)));
    const handover=t<12?lift:t<22?fly:returnToDeck;
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3+handover,r=30+handover*88;
      const cx=t<12||t>=22?x:tx, cy=t<12||t>=22?y:ty;
      pose('dust-'+i,arc(handover),xy(cx+r*Math.cos(a),cy+r*Math.sin(a),.55+arc(handover),a*55));
    }
    pose('bloom',1,xy(436-316*lift+175*fly+141*returnToDeck,182));
    pose('map-grid',.56,xy(-42*(lift+fly+returnToDeck),0));
  }

  // The chapter bar is a set of bookmarks. Overlapping objects animate on
  // one clock, including when the reader seeks or the GIF is rendered.
  const chapters=[0,8,20,31.4,40.65,51];
  const stills=[6.84,14.95,29.6,39.9,49];
  const length=chapters.at(-1);
  const controls=[...player.querySelectorAll('.chapter-track button')];
  const play=byId('film-play'), modal=byId('film-dialog');
  const prefersStill=matchMedia('(prefers-reduced-motion: reduce)');
  const fromWorkflow=new URLSearchParams(location.search).get('scene')==='workflow';
  let time=fromWorkflow?(prefersStill.matches?18.9:16.2):(prefersStill.matches?stills[0]:0);
  let playing=!prefersStill.matches, visible=true, last, handle;
  function paint(t) {
    const chapter=chapters.findLastIndex(at=>at<=t);
    const active=[t<8.43||t>=50.2,t>=7.4&&t<17,t>=15.8&&t<32.07,t>=31.36&&t<50.79,t>=40.49&&t<50.6];
    controls.forEach((button,i)=>{
      byId('shot-'+i).style.display=active[i]?'inline':'none';
      if(i===chapter)button.setAttribute('aria-current','step');
      else button.removeAttribute('aria-current');
    });
    byId('shared-chain').style.display=t>=15.9&&t<41.4?'inline':'none';
    if(active[0])moveTree(t>=50.2?t-chapters.at(-1):t);
    if(active[1])moveDesk(t);
    if(t>=15.8&&t<41.4)moveChain(t);
    revealBench(t);
    if(active[4])verify(t);
    carry(t);
  }

  function tick(now) {
    if(last!==undefined)time=(time+Math.min((now-last)/1000,.125))%length;
    last=now;
    paint(time);
    handle=requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(handle);
    last=undefined;
    play.setAttribute('aria-label',playing?'Pause animation':'Play animation');
    play.title=play.getAttribute('aria-label');
    byId('film-play-icon').setAttribute('d',playing?'M8 5v14M16 5v14':'M7 5l11 7-11 7z');
    paint(time);
    if(playing && !document.hidden && (visible || modal.open))handle=requestAnimationFrame(tick);
  }
  play.addEventListener('click',()=>{ playing=!playing; update(); });
  byId('film-again').addEventListener('click',()=>{time=0;playing=true;update();});
  controls.forEach((button,i)=>button.addEventListener('click',()=>{
    time=playing ? chapters[i]+.28 : stills[i];
    update();
  }));
  let opener;
  function expand(event){
    opener=event.currentTarget;
    modal.append(player);
    modal.showModal();
    document.body.style.overflow='hidden';
    byId('film-close').focus();
    update();
  }
  byId('film-size').addEventListener('click',expand);
  byId('watch-compression').addEventListener('click',()=>{
    playing=!prefersStill.matches;
    time=playing ? 18.1 : stills[2];
    controls[2].focus({preventScroll:true});
    player.scrollIntoView({block:'center'});
    update();
  });
  byId('film-close').addEventListener('click',()=>modal.close());
  modal.addEventListener('close',()=>{
    document.querySelector('.film-slot').append(player);
    opener.focus({preventScroll:true});
    update();
  });
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting; update();
  }).observe(document.querySelector('.film-slot'));
  document.addEventListener('visibilitychange',update);
  prefersStill.addEventListener('change',()=>{if(prefersStill.matches){playing=false;time=stills[0];update();}});
  update();
})();

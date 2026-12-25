/* Animate the actual PowerPoint objects in their native coordinates.
   data-ppt is the element's index in slide1.xml's shape tree. */
(() => {
  'use strict';
  const id = key => document.getElementById('build-' + key);
  const host = document.getElementById('paper-figure-2');
  const player = document.getElementById('task-builder');
  const dialog = id('dialog');
  const buttons = [...player.querySelectorAll('.build-stages button')];
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  if (typeof constructionSlide === 'undefined') return;
  const diagram = document.importNode(new DOMParser().parseFromString(constructionSlide,'image/svg+xml').documentElement,true);
  const W = 34369, H = 14450;
  const parts = new Map([...diagram.children].map(shape=>[Number(shape.dataset.ppt),shape]));
  if (parts.size!==338) return;
  diagram.id='build-diagram';
  diagram.setAttribute('aria-describedby','build-description');
  diagram.removeAttribute('width');
  diagram.removeAttribute('height');
  const make = tag => document.createElementNS('http://www.w3.org/2000/svg',tag);
  const defs = make('defs');
  diagram.prepend(defs);
  const scene=make('g');
  diagram.append(scene);
  const set = (node,key,value) => {
    if (node.getAttribute(key)!==String(value)) node.setAttribute(key,value);
  };
  const ramp = (t,a,b)=>{
    const u=Math.max(0,Math.min(1,(t-a)/(b-a)));
    return u*u*(3-2*u);
  };
  const bell = (t,a,b)=>Math.sin(Math.PI*ramp(t,a,b));
  const range = (a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
  const layers=[], effects=[], used=new Set();
  const group=(name,...indices)=>{
    const node=make('g');
    node.setAttribute('data-layer',name);
    for (const i of indices.flat(2)){
      if (used.has(i) || !parts.has(i)) throw Error('Check slide object '+i);
      node.append(parts.get(i));
      used.add(i);
    }
    scene.append(node);
    return node;
  };
  // A layer moves only while the reader reaches it. Finished elements stay
  // at their original positions. Opening and closing frames show the full slide.
  function enter(at, name, indices, dx=0, dy=0, duration=.62){
    const node=group(name,indices);
    layers.push({node,at,dx,dy,duration});
    return node;
  }
  function shift(node,x,y){
    if(Math.abs(x)+Math.abs(y)<.01){
      if(node.hasAttribute('transform'))node.removeAttribute('transform');
    }else set(node,'transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);
  }
  function rotate(i,cx,cy,angle){
    if(Math.abs(angle)<.01)parts.get(i).removeAttribute('transform');
    else set(parts.get(i),'transform',`rotate(${angle.toFixed(2)} ${cx} ${cy})`);
  }
  // Reveal the original filled arrows from tail to head. The failure path
  // runs in the opposite direction, retracing the reviewer's work.
  function arrow(i,at,from,to,vertical=false,duration=.6,repeat=null){
    const node=group('arrow-'+i,i);
    const clip=make('clipPath'), rect=make('rect');
    clip.id='pb-ppt-arrow-'+i;
    clip.append(rect);
    defs.append(clip);
    set(rect,vertical?'width':'height',vertical?W:H);
    effects.push((t,focus)=>{
      let u=ramp(t,at,at+duration);
      if(repeat!==null && t>=repeat-.26) u=1-ramp(t,repeat-.26,repeat)+ramp(t,repeat,repeat+duration);
      const length=1-focus*(1-u);
      if(length>.9999){
        if(node.hasAttribute('clip-path'))node.removeAttribute('clip-path');
      }else{
        set(node,'clip-path',`url(#${clip.id})`);
        set(rect,vertical?'y':'x',Math.round(Math.min(from,from+(to-from)*length)));
        set(rect,vertical?'height':'width',Math.round(Math.abs(to-from)*length));
      }
    });
  }
  // Backplates, numbers and headings stay in view as a continuous reference.
  group('paper',6,28,2,91);
  const headings=[
    group('source-title',range(7,10)),
    group('recovery-title',range(29,31)),
    group('implementation-title',74,75),
    group('admission-title',range(92,95))
  ];

  // 1. Recruitment, domains and the four levels of the original pyramid.
  enter(0,'recruitment',[116,117]);
  [118,119,120].forEach((i,n)=>enter(.48+n*.19,'practitioner-'+n,i,0,165));
  for(let i=0;i<4;i++)enter(.68+.27*i,'source-'+i,[121+2*i,122+2*i],150);
  enter(1.72,'coverage',[174,175],0,-120);
  ['finance','legal','healthcare'].forEach((name,i)=>{
    const at=2.15+i*.47, start=219+i*3;
    enter(at,name,range(start,start+2),0,175);
    effects.push((t,f)=>shift(parts.get(start+1),0,-105*bell(t,at+.1,at+.94)*f));
  });
  enter(3.55,'domain-space',[172,173],0,-106);
  // Keep the real backing pages together, so their text never shows through.
  enter(4.02,'hierarchy',[range(11,27),range(129,149)],-85,-95);
  const tiers=[[153,154,158,161],[152,155,159,160,162,168],
    [151,156,163,165,167,170],[150,157,164,166,169,171]];
  tiers.forEach((items,i)=>{
    const at=4.46+i*.41;
    enter(at,'level-'+i,items,0,120,.52);
    effects.push((t,f)=>shift(parts.get(items[1]),145*bell(t,at-.2,at+.72)*f,0));
  });
  enter(6.23,'proposal',[176,177],0,-110);
  enter(6.86,'raw-task',range(178,181),0,-112);
  arrow(182,7.57,7310,8590,false,.86);

  // 2. Compare the raw task with the anchor and return the decisions.
  enter(8.14,'draft',[range(32,35),183],-155);
  enter(8.52,'anchor',range(36,39),155);
  enter(8.92,'reviewer',[40,41],0,105);
  enter(8.92,'comparison-label',[217,218],0,105);
  enter(9.23,'compare-left',[42,43],175);
  enter(9.23,'compare-right',[44,45],-175);
  enter(9.7,'scope',[184,185],0,120);
  enter(10.3,'compression',[192,193,194,204],0,100);
  enter(10.64,'record',range(195,201),-95);
  enter(10.99,'alert',[202,203],0,85);
  for(let i=0;i<3;i++)enter(11.14+i*.34,'gap-'+i,[205+i*2,206+i*2],220);
  enter(12.12,'recover',range(186,189),0,118);
  enter(12.44,'recovery-ground',46);
  ['know','act','close'].forEach((name,i)=>{
    const at=12.63+.57*i, recovery=23.34+i*.28;
    const node=enter(at,name,range([47,51,56][i],[50,55,60][i]),-205,0,.57);
    effects.push((t,f)=>{
      if(t>22.4 && t<25.8){
        const flash=bell(t,recovery,recovery+.81)*f;
        set(node,'opacity',(.64+.36*Math.max(flash,1-ramp(t,22.4,23.25),ramp(t,recovery+.38,recovery+.8))).toFixed(3));
        shift(node,0,-124*flash);
      }
    });
  });
  effects.push((t,f)=>rotate(52,12484,5973,f*(62*bell(t,13.2,14.53)+40*bell(t,23.6,24.66))));
  enter(14.47,'confirmation',range(61,65),0,162);
  arrow(191,14.98,3820,3045,true,.43,24.36);
  enter(15.31,'unified',[66,67,68,214],0,90);
  arrow(190,15.87,12540,12994,false,.43,24.72);
  enter(16.22,'task-package',range(69,73),-152);
  arrow(211,16.92,16363,17584,false,.96,25.05);

  // 3. The two reviewers, failed validation, revision and successful admission.
  enter(17.67,'package-pages',[3,4,5,76,212,213],-150);
  [[77,84],[81,78,85,86],[82,80,88],[83,79,87]].forEach((list,i)=>
    enter(18.09+i*.36,'input-'+i,list,0,-145,.53));
  enter(19.42,'validation',[215,216,89],0,-100);
  enter(19.83,'agent',[228,230,231],-140);
  enter(20.07,'expert',[233,234,235],140);
  enter(20.32,'analysis',[246,247,248]);
  [[236,237,337,240,241],[238,338,242,243],[239,256,339,244,245]].forEach((list,i)=>
    enter(20.52+i*.29,'validation-'+i,list,0,-85,.46));
  arrow(252,21.38,7650,8570,true,.44,26.11);
  enter(21.64,'decision',250,0,-50);
  enter(22.1,'failed',253,115);
  arrow(249,22.24,22642,15900,false,1.31);
  enter(22.61,'revision',254,187);
  arrow(251,26.61,9075,9835,true,.54);
  enter(26.72,'success',255,0,-90);
  enter(27.27,'rubrics',[96,97],0,-85);
  [98,99,100].forEach((i,j)=>enter(27.52+.18*j,'rubric-page-'+j,j===2?range(100,104):i,100,-85));
  for(let i=0;i<5;i++)enter(27.87+i*.31,'criterion-'+i,[105+2*i,106+2*i],155,0,.44);
  arrow(257,29.57,12640,13260,true,.49);
  enter(29.98,'complete',[90,229],0,-90);
  enter(29.98,'package-icon',[266,267],0,-90);
  [258,259,261,260,268].forEach((n,i)=>enter(30.22+i*.15,'file-'+i,i===4?range(268,271):n,0,-116,.4));
  arrow(272,31.2,25016,26360,false,.98);

  // 4. Work up the last column. The original files and acceptance marks
  // build the archive in place. No title card covers the final diagram.
  enter(32.04,'candidate',range(262,265),-120);
  arrow(336,32.51,13240,12774,true,.44);
  enter(32.8,'checks',301);
  enter(32.8,'checks-title',333);
  enter(33,'integrity',range(323,326),0,128);
  effects.push((t,f)=>rotate(324,27316,11152,58*bell(t,33.07,34.79)*f));
  for(let i=0;i<3;i++)enter(33.3+i*.28,'integrity-'+i,[327+2*i,328+2*i],128);
  arrow(334,34.18,10166,9760,true,.44);
  enter(34.5,'independent',range(313,316),0,116);
  for(let i=0;i<3;i++)enter(34.8+i*.29,'independent-'+i,[317+2*i,318+2*i],125);
  arrow(335,35.76,7920,7510,true,.42);
  enter(36.08,'smoke',range(303,306),0,119);
  for(let i=0;i<3;i++)enter(36.37+i*.32,'smoke-'+i,[307+2*i,308+2*i],136);
  enter(37.45,'release-arrow',[232,302],0,133);
  enter(38.16,'archive-base',273,0,80);
  [295,296,297,298].forEach((n,i)=>enter(38.37+i*.28,'folder-'+i,n,-185,118));
  enter(39.63,'archive-name',[299,300],0,95);
  [284,287,290,294].forEach((tick,i)=>{
    const at=40.11+i*.43;
    enter(at,'accepted-'+i,range(283+i*3,285+i*3),-115,0,.43);
    // Each check mark in the original is a short downstroke and a longer upstroke.
    parts.get(tick).querySelectorAll('path').forEach((stroke,j)=>{
      set(stroke,'pathLength',1);
      set(stroke,'stroke-dasharray','1 1');
      effects.push((t,f)=>{
        const drawn=ramp(t,at+(j ? .26 : .16),at+(j ? .48 : .26));
        set(stroke,'stroke-dashoffset',(f*(1-drawn)).toFixed(3));
      });
    });
  });
  [274,276,278].forEach((n,i)=>enter(41.93+i*.59,'seal-'+i,[n,n+1,280+i],0,-116));
  enter(38.16,'check-detail',115);
  if(used.size!==parts.size)throw Error('The figure contains unassigned PowerPoint objects.');
  // Playback moves up columns 2 and 4. Draw the backing layers and shadows
  // in slide order, independent of the time at which they light up.
  const z=node=>Math.min(...[...node.children].map(obj=>Number(obj.dataset.ppt)));
  scene.append(...[...scene.children].sort((a,b)=>z(a)-z(b)));

  // Keep emphasis on the same clock as the artwork, even when seeking,
  // replaying or exporting a single frame. Springs wrap the real slide objects
  // so that they can still spin or enter independently inside the wrapper.
  function pop(target,at,duration,x,y,lift,growth){
    const node=typeof target==='number' ? parts.get(target) : scene.querySelector(`[data-layer="${target}"]`);
    const wrap=make('g');
    node.replaceWith(wrap);
    wrap.append(node);
    effects.push(t=>{
      const u=(t-at)/duration;
      if(u<=0 || u>=1){
        if(wrap.hasAttribute('transform'))wrap.removeAttribute('transform');
        return;
      }
      const spring=bell(u,0,.56)-.21*bell(u,.56,.79)+.06*bell(u,.79,1);
      set(wrap,'transform',`translate(${x} ${y-lift*spring}) scale(${1+growth*spring}) translate(${-x} ${-y})`);
    });
  }
  [153,152,151,150].forEach((n,i)=>pop(n,4.7+.41*i,.56,1930,9700+530*i,88,.065));
  pop('alert',11.12,.97,10418,10124,134,.3);
  ['know','act','close'].forEach((name,i)=>pop(name,12.91+.57*i,.74,10040+2470*i,6620,164,.04));
  pop(70,16.49,.76,13570,2171,90,.21);
  pop(230,20.08,.7,18018,5411,114,.16);
  pop(234,20.39,.7,24607,5532,114,.16);
  pop('decision',21.94,.67,23561,8721,60,.08);
  pop(52,23.82,.73,12498,5978,90,.19);
  pop('success',26.97,.66,24432,9327,70,.13);
  pop('rubric-page-2',28.14,.82,18572,11516,102,.05);
  pop(314,34.82,.86,27324,8837,110,.07);
  pop(304,36.46,.92,27349,6667,87,.06);
  [283,286,289,292].forEach((n,i)=>pop(n,40.28+i*.43,.52,31052,1998+489*i,24,.23));
  [280,281,282].forEach((n,i)=>pop(n,42.17+i*.59,.55,26657+2576*i,4150,58,.2));

  // One moving highlight, with a short counter-arc and a soft expanding echo.
  // Use vector strokes instead of blurring the entire slide on every frame.
  const accents=make('g');
  set(accents,'aria-hidden','true');
  set(accents,'pointer-events','none');
  diagram.append(accents);
  const add=(parent,tag,attrs)=>{
    const node=make(tag);
    for(const [key,value] of Object.entries(attrs)) set(node,key,value);
    parent.append(node);
    return node;
  };
  const glow=add(defs,'radialGradient',{id:'pb-build-glow'});
  for(const [offset,opacity] of [[0,1],[.23,.85],[.5,.32],[1,0]]){
    add(glow,'stop',{offset,'stop-color':'white','stop-opacity':opacity});
  }
  const orbit=add(accents,'g',{'data-effect':'orbit',fill:'none',stroke:'currentColor','stroke-linecap':'round'});
  const echo=add(orbit,'circle',{r:100,'stroke-width':2});
  add(orbit,'circle',{r:100,'stroke-width':2,opacity:.4});
  const sweep=add(orbit,'g',{});
  for(const [stroke,width,length,opacity] of [['white',12,170,.85],['currentColor',6,170,1],['currentColor',3,235,.58]]){
    add(sweep,'circle',{r:100,stroke,'stroke-width':width,'stroke-dasharray':`${length} 630`,transform:`rotate(${-length*1.8/Math.PI})`,opacity});
  }
  const counter=add(orbit,'circle',{r:113,'stroke-width':3,'stroke-dasharray':'62 293',opacity:.8});
  add(sweep,'circle',{cx:100,r:31,stroke:'none',fill:'url(#pb-build-glow)'});
  add(sweep,'circle',{cx:100,r:8,'stroke-width':5,fill:'white'});
  // Start, duration, centre, radii, ink. Red retraces a rejected decision.
  const highlights=[
    [1.14,1.16,1650,3260,1030,850,'#1e9b73'],
    [9.04,.94,12415,13500,485,469,'#109578'],
    [11.06,1.1,10418,10082,443,440,'#ed573e'],
    [16.39,.91,13570,2120,455,461,'#069782'],
    [21.85,.93,23561,8675,818,424,'#ed543b',-1],
    [23.7,.96,12498,5830,552,462,'#eb8a17'],
    [26.58,1.1,23561,8700,816,395,'#03a573'],
    [28.14,1.26,18702,11420,1060,1080,'#00889f'],
    [33.22,1.1,27306,11140,945,950,'#735aca'],
    [36.44,1.25,27349,6608,887,1046,'#7053c7']
  ];
  effects.push(t=>{
    const hit=highlights.find(([at,d])=>t>=at && t<at+d);
    set(orbit,'display',hit?'inline':'none');
    if(!hit)return;
    const [at,d,x,y,rx,ry,color,direction=1]=hit, u=(t-at)/d;
    const angle=360*(.34*u+.66*ramp(u,0,.94));
    const scale=1+.12*(1-ramp(u,0,.24))+.06*bell(u,.48,.82);
    set(orbit,'color',color);
    set(orbit,'transform',`translate(${x} ${y}) scale(${direction*rx*scale/100} ${ry*scale/100})`);
    set(orbit,'opacity',ramp(u,0,.14)*(1-ramp(u,.76,1)));
    set(sweep,'transform',`rotate(${-95+angle})`);
    set(counter,'transform',`rotate(${30-angle*.62})`);
    set(echo,'r',100+38*ramp(u,.28,.96));
    set(echo,'opacity',.55*(1-ramp(u,.28,.96)));
  });

  // A travelling point of light carries the package across the original arrows.
  const handoffs=[
    [7.57,.86,7310,8590,13458,'#81a532'],
    [16.92,.96,16363,17584,2356,'#008bd1'],
    [22.24,1.31,22642,15900,8725,'#e45335'],
    [25.05,.96,16363,17584,2356,'#008bd1'],
    [31.2,.98,25016,26360,13552,'#785bcc']
  ];
  const runner=add(accents,'g',{'data-effect':'handoff'});
  const trail=add(runner,'line',{stroke:'currentColor','stroke-width':86,'stroke-linecap':'round'});
  const streak=add(runner,'line',{stroke:'white','stroke-width':32,'stroke-linecap':'round'});
  add(runner,'circle',{r:410,fill:'url(#pb-build-glow)'});
  add(runner,'circle',{r:117,fill:'white',stroke:'currentColor','stroke-width':46});
  effects.push(t=>{
    const pass=handoffs.find(([at,d])=>t>=at && t<at+d);
    set(runner,'display',pass?'inline':'none');
    if(!pass)return;
    const [at,d,x1,x2,y,color]=pass, u=(t-at)/d;
    const x=x1+(x2-x1)*ramp(u,0,1), tail=(x1-x2)*(ramp(u,0,1)-ramp(u-.19,0,1));
    set(runner,'transform',`translate(${x} ${y})`);
    set(runner,'color',color);
    set(runner,'opacity',ramp(u,0,.16)*(1-ramp(u,.88,1)));
    set(trail,'x2',tail);
    set(streak,'x2',tail*.83);
  });


  // Cue times are in the original drawing's 46-unit timeline. Playback
  // stretches every gesture and caption together to the requested duration.
  const chapters=[0,8,17.3,31.7], end=46;
  const rate=end/Number(player.dataset.duration);
  const colors=['#687c30','#277854','#176f95','#60589c'];
  const {stats}=window.PROFESSIONAL_BENCH;
  const timeline=[
    [0,'Practitioners bring real cases, professional standards and regulations.'],
    [2.15,'They map the work in finance, law and healthcare.'],
    [4.21,'Each case belongs to a workflow that professionals recognize.'],
    [6.2,'The first draft names the role, the goal and what to deliver.'],
    [8,'A second expert compares the draft with the original workflow.'],
    [10.3,'Did the author give away a decision the agent should make?'],
    [12.46,'Experts restore what the agent must find out, do and verify.'],
    [14.66,'The author confirms the scope and the criteria for completion.'],
    [17.3,'The team packages the brief, files, execution environment and grading rules.'],
    [19.7,'An agent tests the setup. Experts check that the work is realistic.'],
    [22.1,'Suppose the draft tells the agent which tax record to use.'],
    [23.65,'The reviewer puts that decision back in the agent’s hands.'],
    [25.1,'The revised task goes through both checks again.'],
    [26.72,'This time, the task passes.'],
    [27.85,'Experts specify the evidence needed to verify each requirement.'],
    [30,'The task and its rubrics move together into quality assurance.'],
    [32.65,'Automated checks catch missing files and setup errors.'],
    [34.5,'An independent expert checks the task against real practice.'],
    [36.14,'A final test runs the task and its grader from start to finish.'],
    [38.35,'Each accepted release preserves the instructions, files, environment and rubrics.'],
    [41.9,`The ${stats.tasks} validated tasks in ProfessionalBench cover ${stats.workflows} workflows.`]
  ];
  let time=0, playing=!preference.matches, visible=!('IntersectionObserver' in window);
  let frame, last, width=1200;

  // Feather only the edges where a label would otherwise get cut in half.
  // These translucent overlays never change the original slide objects.
  const borders=[0,8120,16890,25620,W];
  const veils=borders.slice(0,-1).map((left,i)=>{
    const rect=make('rect');
    set(rect,'x',left);
    set(rect,'width',borders[i+1]-left);
    set(rect,'height',H);
    set(rect,'fill','white');
    diagram.append(rect);
    return rect;
  });
  const frameEdges=make('g');
  diagram.append(frameEdges);
  const edges=Array.from({length:4},(_,i)=>{
    const horizontal=i%2===0;
    const gradient=make('linearGradient');
    gradient.id='pb-paper-edge-'+i;
    set(gradient,'x2',Number(horizontal));
    set(gradient,'y2',Number(!horizontal));
    for(const offset of [0,1]){
      const stop=make('stop');
      set(stop,'offset',offset);
      set(stop,'stop-color','white');
      set(stop,'stop-opacity',1-offset);
      gradient.append(stop);
    }
    defs.append(gradient);
    const rect=make('rect');
    set(rect,'width',horizontal ? .086 : 1);
    set(rect,'height',horizontal ? 1 : .085);
    if(i>=2)set(rect,'transform','rotate(180 .5 .5)');
    set(rect,'fill',`url(#${gradient.id})`);
    frameEdges.append(rect);
    return rect;
  });

  // Cue, centre x/y, visible width (all in slide coordinates). Short, wide
  // shots link columns. Slow pushes leave time to read the important steps.
  const shots=[
    [0,W/2,H/2,W], [.32,W/2,H/2,W],
    [1.52,5230,2460,11900], [2.04,4780,2300,11000],
    [2.84,4680,6340,10100], [3.57,4610,6640,9730],
    [4.72,4650,10230,10300], [5.98,4230,10370,9200],
    [6.94,5260,12100,11500], [7.44,5500,12220,11200],
    [8.03,8160,11080,16800], [8.95,12420,11940,11950],
    [9.86,12410,12270,10400], [10.98,12530,10520,9860],
    [11.92,12400,10470,9100],
    // Hold the three responsibilities in a single frame.
    [12.94,12320,7000,11450], [14.46,12580,6930,10400],
    [15.52,12480,3540,10350], [16.59,12540,3500,10050],
    [17.42,16940,3340,16500], [18.32,21170,2500,12100],
    [19.3,21330,2300,11100], [20.45,21250,5910,10750],
    [21.39,21340,6100,10150], [22.19,21800,8040,10200],
    // Pull back to see the rejected task travel against the flow, then
    // catch up with the revised package on the second pass.
    [22.43,21700,8040,10050], [23.1,17100,7730,18000],
    [23.88,12570,7020,10600], [24.34,12570,6570,10200],
    [25.39,15680,3760,17400], [26.2,21140,5510,15700],
    [26.97,21630,8360,10400], [27.44,21600,8430,10260],
    [28.25,21280,11110,10720], [29.6,21270,11160,9920],
    [30.51,21300,11980,11800], [30.99,21600,11990,11700],
    [31.78,25680,11000,17050], [32.67,29340,11940,12000],
    [33.99,29800,11340,10300], [35.08,29900,8970,10100],
    [35.62,29940,8910,10050], [36.64,29800,6680,10400],
    [37.36,29750,6600,10600], [38.65,28900,3450,13000],
    [39.93,29600,3580,10450], [41.79,29940,3390,9630],
    [43.45,29890,3490,9880], [45.43,W/2,H/2,W], [end,W/2,H/2,W]
  ];
  let aspect=H/W;
  function frameBox([at,x,y,span]){
    // A phone follows a single column, even at the beginning and end.
    // Clamp each shot before interpolation so the camera never hits a stop.
    if(width<580){
      if(span===W){
        x=at<1?4050:30000;
        y=0;
      }
      else if(x<6500) x=4080;
      else if(x>27500) x=30000;
      else if(x>19000 && x<25000) x=21290;
      span=Math.min(10000,8500+(span-9000)*.18);
    }
    const height=Math.min(H,span*aspect);
    return [x-span/2,Math.max(0,Math.min(H-height,y-height/2)),span,height];
  }
  function camera(t) {
    const index=Math.max(1,shots.findIndex(([at])=>at>=t));
    const a=shots[index-1], b=shots[index], start=frameBox(a), finish=frameBox(b);
    // Interpolate zoom geometrically. Fast moves ease into a gentle drift
    // without a last-frame snap as the subject fills the frame.
    const u=ramp(t,a[0],b[0]);
    const ratio=finish[2]/start[2];
    const mix=ratio===1?u:(ratio**u-1)/(ratio-1);
    const box=start.map((v,i)=>v+(finish[i]-v)*mix);
    const [left,top,span,height]=box, cx=left+span/2;
    const bounds=box.map(v=>v.toFixed(1));
    set(diagram,'viewBox',bounds.join(' '));
    const zoom=1-ramp(span,18400,W);
    const pan=(cx-4040)/8660;
    veils.forEach((node,i)=>{
      const dim=ramp(Math.abs(pan-i),.48,.91);
      set(node,'opacity',(.76*dim*zoom).toFixed(3));
    });
    set(frameEdges,'transform',`translate(${bounds[0]} ${bounds[1]}) scale(${bounds[2]} ${bounds[3]})`);
    [left,top,W-span-left,H-height-top].forEach((offset,i)=>{
      set(edges[i],'opacity',(ramp(offset,0,700)*zoom).toFixed(3));
    });
  }

  const failedPath=['failed','revision','arrow-249'].map(name=>scene.querySelector(`[data-layer="${name}"]`));
  function paint(){
    const t=time;
    const focus=ramp(t,.28,1.36)*(1-ramp(t,43.8,45.38));
    const stage=t>=23.1 && t<25.32 ? 1 : chapters.findLastIndex(at=>t>=at);
    const caption=timeline.findLast(([at])=>t>=at)[1];
    if(id('caption').textContent!==caption) id('caption').textContent=caption;
    if(!buttons[stage].hasAttribute('aria-current')) {
      player.style.setProperty('--build-current',colors[stage]);
      buttons.forEach((button,i)=>{
        if(i===stage) set(button,'aria-current','step');
        else button.removeAttribute('aria-current');
      });
    }
    camera(t);
    headings.forEach((node,i)=>{
      const u=i===0?1:ramp(t,chapters[i]-.5,chapters[i]+.38);
      set(node,'opacity',(1-.41*focus*(1-u)).toFixed(3));
    });
    for(const {at,node,dx,dy,duration} of layers){
      const pending=(1-ramp(t,at,at+duration))*focus;
      set(node,'opacity',(1-.76*pending).toFixed(3));
      // Keep future labels registered with the slide until their cue.
      const move=pending*ramp(t,at-.23,at+.04);
      shift(node,dx*move,dy*move);
    }
    effects.forEach(fn=>fn(t,focus));
    if (t>=26) {
      const alpha=(1-.65*ramp(t,26,26.87)*focus).toFixed(3);
      failedPath.forEach(node=>set(node,'opacity',alpha));
    } else failedPath[2].removeAttribute('opacity');
  }
  id('diagram').replaceWith(diagram);

  function advance(now) {
    if (last!==undefined) time=Math.min(end,time+Math.min(120,now-last)*rate/1000);
    last=now;
    if(time>=end){playing=false;update();return;}
    paint();
    frame=requestAnimationFrame(advance);
  }
  function update(){
    cancelAnimationFrame(frame);
    last=undefined;
    const label=playing?'Pause animation':time===end?'Replay animation':'Play animation';
    id('play').setAttribute('aria-label',label);
    id('play').title=label;
    id('play').querySelector('path').setAttribute('d',playing?'M8 5v14M16 5v14':'M7 5l11 7-11 7z');
    paint();
    if (playing&&!document.hidden&&(dialog.open||visible))frame=requestAnimationFrame(advance);
  }
  function size(){
    const actual=player.clientWidth || 1200;
    const ratio=actual<740 && diagram.clientHeight ? diagram.clientHeight/actual : H/W;
    if(width===actual && aspect===ratio) return;
    width=actual;
    aspect=ratio;
    camera(time);
  }
  buttons.forEach((button,i)=>button.addEventListener('click',()=>{
    // While paused, show a fully readable column instead of its entrance.
    time=playing ? chapters[i]+(i===0?0:.85) : [6.1,14.4,21.42,43.45][i];
    update();
  }));
  id('play').addEventListener('click',()=>{
    if(time>=end)time=0;
    playing=!playing;
    update();
  });
  id('replay').addEventListener('click',()=>{time=0;playing=true;update();});
  id('size').addEventListener('click',()=>{
    dialog.append(player);
    dialog.showModal();
    document.body.style.overflow='hidden';
    size();update();id('close').focus();
  });
  id('close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{
    host.prepend(player);
    size();update();id('size').focus({preventScroll:true});
  });
  document.addEventListener('visibilitychange',update);
  preference.addEventListener('change',()=>{if(preference.matches){playing=false;update();}});
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting && entry.intersectionRatio>=.25;
    update();
  },{threshold:[0,.25]}).observe(host);
  if('ResizeObserver' in window)new ResizeObserver(size).observe(player);
  else window.addEventListener('resize',size);
  update();
  id('fallback').hidden=true;
  player.hidden=false;
  size();
})();

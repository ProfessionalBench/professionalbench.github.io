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
  const viewport=make('clipPath'), crop=make('rect'), scene=make('g');
  viewport.id='pb-ppt-window';
  crop.setAttribute('height',H);
  viewport.append(crop);
  defs.append(viewport);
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

  // Slide coordinates never change. Track the three connecting arrows and
  // retrace the left-pointing validation arrow before making a second pass.
  function camera(t) {
    const single=width<580, compact=width<740;
    const zoom=(compact ? 1 : ramp(t,.27,2.08))*(1-ramp(t,42.68,45.58));
    const a=ramp(t,7.05,8.97), b=ramp(t,16.29,18.33)
      -ramp(t,22.28,23.72)+ramp(t,24.41,26.19), c=ramp(t,30.78,32.75);
    const pan=a+b+c;
    // Hold the frame at each handoff. The first and third columns read
    // downwards. The second and fourth read from bottom to top.
    const down=ramp(t,2.16,6.24)-ramp(t,9.27,16.46)+ramp(t,19.14,22.16)*.64
      -ramp(t,23.29,25.53)*.64+ramp(t,25.53,30.35)-ramp(t,32.25,39.68);
    const span=W-(W-(single?8750:compact?17250:20250))*zoom;
    const height=single?H:compact?H-2500*zoom:span*H/W;
    const left=single?(-330+8460*a+8710*b+8779*c)*zoom:(W-span)*pan/3;
    const top=(H-height)*down;
    if (single && zoom>0) {
      set(scene,'clip-path','url(#pb-ppt-window)');
      set(crop,'x',left);
      set(crop,'width',span-(1-a)*300*zoom);
    } else if (scene.hasAttribute('clip-path')) scene.removeAttribute('clip-path');
    const bounds=[left,top,span,height].map(v=>v.toFixed(1));
    set(diagram,'viewBox',bounds.join(' '));
    // Keep both ends of a handoff in focus, especially during revision.
    const both=ramp(t,21.67,22.23)*(1-ramp(t,25.86,26.56));
    veils.forEach((node,i)=>{
      const dim=ramp(Math.abs(pan-i),.79,1)*(i<pan ? .61 : .32);
      const transfer=(i===1||i===2)?1-both:1;
      set(node,'opacity',(single ? 0 : dim*transfer*zoom).toFixed(3));
    });
    set(frameEdges,'transform',`translate(${bounds[0]} ${bounds[1]}) scale(${bounds[2]} ${bounds[3]})`);
    [left,top,W-span-left,H-height-top].forEach((offset,i)=>{
      const fade=ramp(offset,0,700)*zoom;
      set(edges[i],'opacity',(single?0:fade).toFixed(3));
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
    if(width===actual) return;
    width=actual;
    camera(time);
  }
  buttons.forEach((button,i)=>button.addEventListener('click',()=>{
    // While paused, show a fully readable column instead of its entrance.
    time=playing ? chapters[i]+(i===0?0:.66) : [6.1,14.4,22.27,42.67][i];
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

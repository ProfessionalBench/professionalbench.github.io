/* Humanlaya interaction layer. No remote data, trackers, or animation dependencies. */
(() => {
  'use strict';
  const D = window.PROFESSIONAL_BENCH;
  const cases = window.PROFESSIONAL_CASES;
  if (!D || !cases) return;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const assetUrl = path => window.PROFESSIONAL_PREVIEW_ASSETS?.[path] || path;
  const fixed = (v, digits = 2) => Number(v).toFixed(digits);
  const domains = {overall:'Overall', finance:'Finance', legal:'Law', healthcare:'Healthcare'};
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const svg = $('#bubble-chart');
  const card = $('#efficiency .efficiency-card'), legend = $('#bubble-legend');
  const bubble = {domain:'overall', active:'gpt', points:[]};
  const tour = {paused:reduced.matches, hovered:false, keyboard:false, visible:!('IntersectionObserver' in window), timer:0};
  const tourDelay = 3500;
  const bounds = {left:76, right:1054, top:64, bottom:432};
  const compactChart = window.matchMedia('(max-width: 600px)');
  let plotWidth = 1100;
  let axisMaximum = 60;
  let axisStep = 10;
  const y = value => bounds.bottom - (value - 35) / 40 * (bounds.bottom - bounds.top);
  const x = value => bounds.left + value / axisMaximum * (bounds.right - bounds.left);
  function fitHorizontalScale() {
    const maximum=Math.max(...D.models.map(m=>m.results[bubble.domain].delay));
    const target=maximum*1.08/6;
    const magnitude=10**Math.floor(Math.log10(target));
    const candidates=[1,2,2.5,5,10].map(v=>v*magnitude);
    axisStep=candidates.reduce((best,value)=>Math.abs(value-target)<Math.abs(best-target)?value:best);
    axisMaximum=Math.ceil(maximum*1.08/axisStep)*axisStep;
  }
  const selectedModel = () => D.models.find(m => m.id === bubble.active) || D.models[0];

  // Keep the plotted centers and areas exact. Only the small logo badges can
  // move apart when two models have nearly identical times and scores.
  function logoLayer(compact) {
    const marks=bubble.points.map(p=>({...p,x:p.cx,y:p.cy,
      size:Math.max(compact?9:12,Math.min(p.radius*.55,compact?13:21))}));
    for(let i=0;i<10;i++){
      for(const [j,a] of marks.entries())for(const b of marks.slice(j+1)){
        const dx=b.x-a.x,dy=b.y-a.y,distance=Math.hypot(dx,dy);
        const overlap=a.size+b.size+3-distance;
        if(overlap<=0)continue;
        const x=distance?dx/distance:1, y=distance?dy/distance:0;
        a.x-=x*overlap/2; a.y-=y*overlap/2;
        b.x+=x*overlap/2; b.y+=y*overlap/2;
      }
    }
    return marks.map(({id,x,y,size})=>{
      const model=D.models.find(m=>m.id===id), side=size*1.36;
      return `<g data-model="${id}" transform="translate(${x} ${y})">
        <circle r="${size}" fill="white" stroke="${model.color}" stroke-width="1.2"/>
        <image href="${esc(assetUrl(model.logo))}" x="${-side/2}" y="${-side/2}" width="${side}" height="${side}"/>
      </g>`;
    }).join('');
  }

  function drawGuides(p,r) {
    svg.style.setProperty('--guide-color',selectedModel().color);
    const compact=compactChart.matches;
    const {left,right,top,bottom}=bounds;
    const beam=`M${left} ${p.cy}H${right} M${p.cx} ${top}V${bottom}`;
    $('#bubble-guides').innerHTML=`<g style="transform-origin: ${p.cx}px ${p.cy}px">
      <path class="beam-line" d="${beam}"/>
      <circle cx="${p.cx}" cy="${p.cy}" r="${p.radius+5}" stroke="var(--guide-color)" opacity=".85" stroke-width="1.5"/>
      </g>`;
    const badge=(x,y,w,value)=>`<g transform="translate(${x} ${y})">
      <rect x="${-w/2}" y="-12" rx="6" width="${w}" height="24"/>
      <text y="4.5" text-anchor="middle">${value}</text></g>`;
    $('#bubble-callout').innerHTML=badge(left/2,p.cy,compact?45:59,fixed(r.score))+
      badge(p.cx,bottom+21,compact?49:61,fixed(r.delay));
    for(const tick of $$('.axis-text',svg)){
      const obscured=tick.getAttribute('text-anchor')==='end'
        ? Math.abs(Number(tick.getAttribute('y'))-4-p.cy)<17
        : Math.abs(Number(tick.getAttribute('x'))-p.cx)<(compact?35:43);
      tick.style.visibility=obscured?'hidden':'visible';
    }
  }

  // Keep the original description across chart redraws and language changes.
  const description = $('#bubble-description').outerHTML;
  function renderBubble() {
    const compact = compactChart.matches;
    plotWidth = compact ? 420 : 1100;
    fitHorizontalScale();
    Object.assign(bounds, compact ? {left:48,right:376,top:56,bottom:306} : {left:76,right:1054,top:64,bottom:432});
    svg.setAttribute('viewBox', compact ? '0 0 420 375' : '0 0 1100 505');
    $('#bubble-title').textContent = `${domains[bubble.domain]}: execution time and Outcome Score; circle area represents cost`;
    $('#bubble-size-legend').textContent = 'Circle area = cost (USD/task)';
    $('#bubble-scope').textContent = `${bubble.domain === 'overall' ? 90 : 30} tasks · ${domains[bubble.domain]}`;
    $$('[data-eff-domain]').forEach(b => {
      const selected = b.dataset.effDomain === bubble.domain;
      b.classList.toggle('selected', selected); b.setAttribute('aria-pressed', String(selected));
    });
    const defs = `<defs>${D.models.map(m=>`<radialGradient id="orb-${m.id}" cx="32%" cy="28%" r="85%"><stop offset="0%" stop-color="${m.color}" stop-opacity=".55"/><stop offset="48%" stop-color="${m.color}" stop-opacity=".8"/><stop offset="100%" stop-color="${m.color}" stop-opacity=".94"/></radialGradient>`).join('')}</defs>`;
    const horizontal = (compact ? [35,45,55,65,75] : [35,40,45,50,55,60,65,70,75]).map(v=>`<line class="grid-line" x1="${bounds.left}" x2="${bounds.right}" y1="${y(v)}" y2="${y(v)}"/><text class="axis-text" text-anchor="end" x="${bounds.left-12}" y="${y(v)+4}">${v}</text>`).join('');
    const tickCount=Math.round(axisMaximum/axisStep);
    const ticks=Array.from({length:tickCount+1},(_,i)=>Number((i*axisStep).toFixed(3))).filter((v,i)=>!compact||i%2===0||i===tickCount);
    const vertical=ticks.map(v=>`<line class="grid-line" x1="${x(v)}" x2="${x(v)}" y1="${bounds.top}" y2="${bounds.bottom}"/><text class="axis-text" text-anchor="middle" x="${x(v)}" y="${bounds.bottom+25}">${Number(v.toFixed(2))}</text>`).join('');
    bubble.points = D.models.map(m => {
      const r = m.results[bubble.domain];
      // A = πr²: using sqrt(cost) makes circle area proportional to USD per task.
      return {id:m.id, cx:x(r.delay), cy:y(r.score), radius:Math.sqrt(r.cost)*32*(compact ? .52 : 1)};
    });
    const circles = [...bubble.points].sort((a,b)=>b.radius-a.radius).map(p=>{
      const m=D.models.find(m=>m.id===p.id),r=m.results[bubble.domain];
      const label=`${m.name}. Outcome Score ${fixed(r.score)}; cost ${fixed(r.cost)} US dollars; execution time ${fixed(r.delay)} minutes; Professional Pass ${fixed(r.pass,1)} percent.`;
      return `<g class="bubble-node" data-model="${m.id}" role="button" tabindex="0" aria-pressed="false" aria-label="${esc(label)}"><title>${esc(label)}</title><circle class="bubble-hit" cx="${p.cx}" cy="${p.cy}" r="${Math.max(p.radius+9,22)}"/><circle class="bubble-glow" cx="${p.cx}" cy="${p.cy}" r="${p.radius+8}" stroke="${m.color}"/><circle class="bubble-orb" cx="${p.cx}" cy="${p.cy}" r="${p.radius}" fill="url(#orb-${m.id})" stroke="${m.color}"/></g>`;
    }).join('');
    const title = $('#bubble-title').outerHTML;
    svg.innerHTML = title+description+defs+`<g aria-hidden="true">${horizontal}${vertical}<text class="axis-title" x="${bounds.left}" y="22">Outcome Score · higher is better</text><text class="axis-title" text-anchor="middle" x="${plotWidth/2}" y="${compact?363:489}">Execution time per task (minutes) · lower is better</text></g><g id="bubble-guides" aria-hidden="true"></g><g id="bubble-nodes">${circles}</g><g id="bubble-logos" aria-hidden="true">${logoLayer(compact)}</g><g id="bubble-callout" class="bubble-callout" aria-hidden="true" style="pointer-events:none"></g>`;
    if(!$('#bubble-distance')) svg.insertAdjacentHTML('afterend','<p id="bubble-distance"></p>');
    $('#bubble-legend').innerHTML = D.models.map(m=>`<button type="button" data-select-model="${m.id}" aria-pressed="false"><img src="${esc(assetUrl(m.logo))}" alt="" aria-hidden="true"><i class="legend-swatch" style="--swatch:${m.color}" aria-hidden="true"></i><span>${esc(m.name)}</span></button>`).join('');
    updateModel();
  }
  function updateModel() {
    const m=selectedModel(), r=m.results[bubble.domain],p=bubble.points.find(p=>p.id===m.id);
    $$('.bubble-node',svg).forEach(node=>{
      node.classList.toggle('is-active',node.dataset.model===m.id);
      node.classList.toggle('is-dimmed',node.dataset.model!==m.id);
      node.setAttribute('aria-pressed',String(node.dataset.model===m.id));
    });
    $$('[data-select-model]').forEach(b=>{
      b.classList.toggle('selected',b.dataset.selectModel===m.id);
      b.setAttribute('aria-pressed',String(b.dataset.selectModel===m.id));
    });
    // Keep the selected bubble visible when circles overlap; its data radius stays fixed.
    const activeNode=$(`.bubble-node[data-model="${m.id}"]`,svg);
    if(document.activeElement!==activeNode)$('#bubble-nodes').append(activeNode);
    drawGuides(p,r);
    for(const badge of $$('#bubble-logos g',svg))badge.classList.toggle('selected',badge.dataset.model===m.id);
    const [best,next]=[...D.models].sort((a,b)=>b.results[bubble.domain].score-a.results[bubble.domain].score);
    const peer=m===best?next:best;
    const gap=fixed(Math.abs(r.score-peer.results[bubble.domain].score));
    $('#bubble-distance').textContent=`${m.name} · ${gap} pts ${m===best?'ahead of':'behind'} ${peer.name}`;
    $('#model-inspector').innerHTML=`<div class="inspector-heading"><img src="${esc(assetUrl(m.logo))}" alt="${esc(m.company)}"><div><h3>${esc(m.name)}</h3><p>${esc(m.harness)}</p></div></div><div class="inspector-score"><strong>${fixed(r.score)}</strong><span>Outcome Score</span></div><dl class="inspector-metrics"><div><dt>Cost / task</dt><dd>$${fixed(r.cost)}</dd></div><div><dt>Time / task</dt><dd>${fixed(r.delay)}<small> min</small></dd></div><div><dt>Professional Pass</dt><dd>${fixed(r.pass,1)}%</dd></div></dl>`;
    updateTourControl();
  }
  function activateModel(id) {
    if(!D.models.some(m=>m.id===id))return;
    if(bubble.active===id)return;
    bubble.active=id;updateModel();
  }
  function updateTourControl() {
    const following=tour.hovered||tour.keyboard;
    $('#bubble-tour-state').textContent=`${tour.paused?'Paused':following?'Your selection':'Auto highlight'} · ${D.models.findIndex(m=>m.id===bubble.active)+1} / ${D.models.length}`;
    $('#bubble-tour-toggle').textContent=tour.paused?'▶ Auto tour':'Ⅱ Pause tour';
    $('#bubble-tour-toggle').setAttribute('aria-pressed',String(!tour.paused));
  }
  function scheduleTour() {
    clearTimeout(tour.timer);
    updateTourControl();
    if(tour.paused||tour.hovered||tour.keyboard||!tour.visible||document.hidden)return;
    tour.timer=setTimeout(()=>{
      const next=(D.models.findIndex(m=>m.id===bubble.active)+1)%D.models.length;
      activateModel(D.models[next].id);scheduleTour();
    },tourDelay);
  }
  let pointerFrame=0;
  function pointerTakesOver(event) {
    if(event.pointerType==='touch')return;
    if(!tour.hovered){tour.hovered=true;scheduleTour();}
  }
  card.addEventListener('pointerenter',pointerTakesOver);
  card.addEventListener('pointermove',pointerTakesOver);
  card.addEventListener('pointerleave',()=>{cancelAnimationFrame(pointerFrame);tour.hovered=false;scheduleTour();});
  card.addEventListener('pointerdown',event=>{
    if(event.pointerType==='touch'&&!event.target.closest('#bubble-tour-toggle'))tour.paused=true;
    tour.keyboard=false;scheduleTour();
  });
  card.addEventListener('focusin',event=>{
    if(event.target.matches(':focus-visible')){tour.keyboard=true;scheduleTour();}
  });
  card.addEventListener('focusout',event=>{
    if(!card.contains(event.relatedTarget)){tour.keyboard=false;scheduleTour();}
  });
  svg.addEventListener('pointermove',event=>{
    if(event.pointerType==='touch')return;
    pointerTakesOver(event);
    cancelAnimationFrame(pointerFrame);
    const badge=event.target.closest('#bubble-logos g');
    if(badge){activateModel(badge.dataset.model);return;}
    const clientX=event.clientX,clientY=event.clientY;
    pointerFrame=requestAnimationFrame(()=>{
      if(!tour.hovered)return;
      const matrix=svg.getScreenCTM();if(!matrix)return;
      const point=new DOMPoint(clientX,clientY).matrixTransform(matrix.inverse());
      const nearest=bubble.points.map(p=>({...p,distance:Math.hypot(point.x-p.cx,point.y-p.cy)})).sort((a,b)=>a.distance-b.distance)[0];
      if(nearest&&nearest.distance<nearest.radius+36)activateModel(nearest.id);
    });
  });
  svg.addEventListener('click',e=>{const node=e.target.closest('[data-model]');if(node)activateModel(node.dataset.model);});
  svg.addEventListener('focusin',e=>{const node=e.target.closest('[data-model]');if(node)activateModel(node.dataset.model);});
  svg.addEventListener('keydown',e=>{
    const node=e.target.closest('[data-model]');if(!node)return;
    if(e.key==='Enter'||e.key===' '){e.preventDefault();activateModel(node.dataset.model);}
    if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','Home','End'].includes(e.key)){
      e.preventDefault();const nodes=D.models.map(m=>$(`.bubble-node[data-model="${m.id}"]`,svg)),i=nodes.indexOf(node);
      const next=e.key==='Home'?0:e.key==='End'?nodes.length-1:(i+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1)+nodes.length)%nodes.length;
      nodes[next].focus();
    }
  });
  for(const type of ['pointerover','focusin','click'])legend.addEventListener(type,e=>{
    const b=e.target.closest('[data-select-model]');if(b)activateModel(b.dataset.selectModel);
  });
  $$('[data-eff-domain]').forEach(b=>b.addEventListener('click',()=>{bubble.domain=b.dataset.effDomain;renderBubble();scheduleTour();}));
  $('#bubble-tour-toggle').addEventListener('click',()=>{
    tour.paused=!tour.paused;
    // Explicitly resuming the tour takes effect immediately, even with button focus.
    if(!tour.paused){tour.hovered=false;tour.keyboard=false;}
    scheduleTour();
  });
  document.addEventListener('visibilitychange',scheduleTour);
  reduced.addEventListener('change',()=>{if(reduced.matches)tour.paused=true;scheduleTour();});
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{
    tour.visible=entries[0].isIntersecting&&entries[0].intersectionRatio>=.15;scheduleTour();
  },{threshold:[0,.15]}).observe(card);

  compactChart.addEventListener('change',renderBubble);
  renderBubble();
  scheduleTour();
})();


/* ProfessionalBench static presentation. No external libraries, tracking, or backend calls. */
(() => {
  'use strict';
  const D = window.PROFESSIONAL_BENCH;
  if (!D || !Array.isArray(D.models)) {
    console.error('ProfessionalBench data is missing. Include data/benchmark-data.js before app.js.');
    return;
  }
  const $ = (q, root = document) => root.querySelector(q);
  const $$ = (q, root = document) => [...root.querySelectorAll(q)];
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const number = (value, digits = 0) => Number.isFinite(Number(value)) ? Number(value).toFixed(digits) : '—';
  const color = value => /^#[a-f\d]{6}$/i.test(value || '') ? value : '#397a69';
  const percent = value => Math.max(0, Math.min(100, Number(value) || 0));
  // Only serve locally bundled assets in the showcase viewer, never arbitrary navigation URLs.
  const localPath = value => typeof value === 'string' && /^(?:\.\/)?(?:assets|cases)\/[a-zA-Z0-9_./%\-]+$/.test(value) && !value.includes('..') ? value : null;
  const domainNames = {overall:'Overall', finance:'Finance', legal:'Law', healthcare:'Healthcare'};
  const state = {domain:'overall', sort:'score', reverse:false, caseId:null, caseTab:'task'};
  const icons = {
    finance: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h18M4 20h16M2 22h20M4 9l8-6 8 6M6 12v6M10 12v6M14 12v6M18 12v6"/></svg>',
    legal: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v17M7 22h10M5 7h14M12 3l1 2-1 2-1-2zM5 7l-3 8h6L5 7zm14 0-3 8h6l-3-8zM2 15c1 3 5 3 6 0M16 15c1 3 5 3 6 0"/></svg>',
    healthcare: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3h8v5h5v8h-5v5H8v-5H3V8h5z"/></svg>'
  };
  const assetUrl = path => window.PROFESSIONAL_PREVIEW_ASSETS?.[path] || path;
  const mark = m => `<span class="model-mark" style="--model-color:${color(m.color)}" aria-hidden="true">${localPath(m.logo) ? `<img src="${escape(assetUrl(m.logo))}" alt="">` : escape(m.mark)}</span>`;
  function sortModels(domain, metric) {
    const sign = ['cost','delay'].includes(metric) ? 1 : -1;
    return [...D.models].sort((a,b) => sign * (a.results[domain][metric] - b.results[domain][metric]) || b.results[domain].score - a.results[domain].score || a.name.localeCompare(b.name));
  }
  function setSelected(buttons, key, value) {
    buttons.forEach(b => {
      const selected = b.dataset[key] === value;
      b.classList.toggle('selected', selected);
      b.setAttribute('aria-pressed', String(selected));
    });
  }
  function renderChart(metric, target) {
    const sorted = sortModels(state.domain, metric);
    target.innerHTML = sorted.map(m => {
      const v=m.results[state.domain][metric], label=number(v, metric==='pass'?1:2)+(metric==='pass'?'%':'');
      return `<div class="chart-row" style="--model-color:${color(m.color)}"><div class="chart-model" title="${escape(m.name)} · ${escape(m.harness)}">${mark(m)}<span>${escape(m.name)}</span></div><div class="bar-track" aria-hidden="true"><div class="bar-fill" style="width:${percent(v)}%"></div></div><strong class="chart-value">${label}</strong></div>`;
    }).join('');
    target.setAttribute('aria-label', `${domainNames[state.domain]} ${metric==='pass'?'Professional Pass Rate':'Outcome Score'}: ${sorted.map(m => `${m.name} ${number(m.results[state.domain][metric],metric==='pass'?1:2)}${metric==='pass'?' percent':''}`).join('; ')}`);
  }

  // Both orientations read the same Table 3 records. Keep scales fixed when
  // switching domains so the bars remain comparable.
  const metrics=['score','pass','delay','cost'];
  const cohorts=['overall','finance','legal','healthcare'];
  const measurements=['Outcome Score','Pass Rate','Time / task','Cost / task'];
  const scale={score:100,pass:100};
  for(const key of ['delay','cost']){
    scale[key]=Math.max(...D.models.flatMap(m=>cohorts.map(d=>m.results[d][key])));
  }
  const lower=key=>key==='delay'||key==='cost';
  const valueText=(key,v)=>({score:number(v,2),pass:number(v,1)+'%',delay:number(v,2)+' min',cost:'$'+number(v,2)})[key];
  const symbols=[
    'M4 20h16M6 16v-4m6 4V5m6 11V8',
    'M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9ZM8 12l3 3 5-6',
    'M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9ZM12 7v5l4 2',
    'M12 2v20M17 7c0-4-10-4-10 .8 0 5.2 10 2.7 10 8 0 4.4-10 4.4-10 .4'
  ];
  const signs=symbols.map(d=>`<svg viewBox="0 0 24 24" class="glyph" aria-hidden="true"><path d="${d}"/></svg>`);
  const modelButton=m=>`<button class="rank-model" data-agent="${m.id}" aria-label="Compare ${escape(m.name)} with another agent">
    ${mark(m)}<span>${escape(m.name)}<small>${escape(m.harness)}</small></span>
    </button>`;

  function updateRows(body,html){
    const move=body.offsetHeight && body.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const positions=move ? new Map([...body.rows].map(row=>[row.dataset.id,row.offsetTop])) : null;
    body.innerHTML=html;
    if(!move)return;
    for(const row of body.rows){
      const dy=positions.get(row.dataset.id)-row.offsetTop;
      if(dy)row.animate([{transform:`translateY(${dy}px)`},{transform:'translateY(0)'}],
        {duration:430,easing:'cubic-bezier(.2,.75,.2,1)'});
    }
  }

  const cross={metric:'score', domain:'overall', reverse:false};
  function renderBoard(){
    const across=state.view==='across';
    const domain=across?cross.domain:state.domain;
    const sort=across?cross.metric:state.sort;
    const reverse=across?cross.reverse:state.reverse;
    const direction=lower(sort)!==reverse?'ascending':'descending';
    const list=$('#rank-list');
    const second=across?cohorts.indexOf(domain)>1:lower(sort);
    list.classList.toggle('show-cost',second);
    list.classList.toggle('by-metric',across);
    $('.swap-columns').textContent=across ?
      (second?'Show overall and finance ⇄':'Show law and healthcare ⇄'):
      (second?'Show scores and pass rates ⇄':'Show time and cost per task ⇄');
    const count=across||domain==='overall'?D.meta.evaluationTasks:D.meta.tasksPerDomain;
    $('#scope-label').textContent=`${D.models.length} agents · ${count} tasks · ${across||domain==='overall'?'3 domains':domainNames[domain]}`;
    const legend=across?measurements[metrics.indexOf(sort)]:domainNames[domain];
    $('#sort-note').textContent=across?
      `${legend} · ${lower(sort)?'Lower':'Higher'} is better`:'Score & pass rate ↑  ·  Time & cost ↓';
    if(!across){
      renderChart('score',$('#score-chart'));
      renderChart('pass',$('#pass-chart'));
    }
    const fields=metrics.map((m,i)=>({key:across?sort:m,cohort:across?cohorts[i]:domain}));
    const title=['<span class="long-unit">Outcome </span>Score','Pass<span class="long-unit"> Rate</span>',
      'Time<span class="long-unit"> / task</span>','Cost<span class="long-unit"> / task</span>'];
    $$('.rankings thead button').forEach((button,i)=>{
      const {key,cohort}=fields[i], active=key===sort && domain===cohort;
      const th=button.parentElement;
      const column=across?domainNames[cohort]:measurements[i];
      button.dataset.sort=across?cohort:key;
      button.setAttribute('aria-label',`Sort by ${column}`);
      const header=cohort==='healthcare'?'Health<span class="care-suffix">care</span>':column;
      button.innerHTML=`${across?header:signs[i]+title[i]}<span aria-hidden="true"></span>`;
      th.dataset.tone=key;
      if(active)th.setAttribute('aria-sort',direction);
      else th.removeAttribute('aria-sort');
    });
    const models=sortModels(domain,sort);
    const ranks=new Map();
    models.forEach(({results},i)=>{
      const value=results[domain][sort];
      if(!ranks.has(value))ranks.set(value,i+1);
    });
    if(reverse)models.reverse();
    updateRows($('#leaderboard-body'),models.map(model=>{
      const rank=ranks.get(model.results[domain][sort]);
      const cells=fields.map(({key,cohort})=>{
        const v=model.results[cohort][key];
        const active=key===sort&&domain===cohort;
        return `<td data-tone="${key}" class="${active?'in-order':''}">
          <div class="metric"><span aria-hidden="true"><i style="width:${percent(v*100/scale[key])}%"></i></span>
          <b>${valueText(key,v)}</b></div></td>`;
      });
      return `<tr data-id="${model.id}"><td><span class="place" data-place="${rank}">${String(rank).padStart(2,'0')}</span></td>
        <th scope="row">${modelButton(model)}</th>${cells.join('')}</tr>`;
    }).join(''));
    $('.rankings caption').textContent=`${legend} results, ${domainNames[domain]} ${sort} ${direction}.`;
  }


  function setupFindings(){
    const {gpt,claude,kimi,qwen}=Object.fromEntries(D.models.map(m=>[m.id,m]));
    const figure=$('#insight-figure');
    let metric='score';
    function showLeaders(){
      figure.innerHTML=`<figcaption>Top two in each domain
        <div class="metric-switch" role="group" aria-label="Ranking metric">
          <button type="button" data-leader="score">Average score</button>
          <button type="button" data-leader="pass">Pass rate</button>
        </div></figcaption>
        <div id="domain-leaders"></div>
        <div class="score-foot"><span>30 tasks per domain</span><a class="chapter-link" href="#leaderboard">Compare all agents ↑</a></div>`;
      const controls=$$('[data-leader]',figure);
      function render(key){
        metric=key;
        setSelected(controls,'leader',key);
        $('.chapter-link',figure).dataset.leaderMetric=key;
        $('#domain-leaders').innerHTML=D.domains.map(({id,name})=>{
          const sorted=sortModels(id,key);
          const value=model=>model.results[id][key];
          const best=value(sorted[0]);
          const rows=sorted.filter((model,i)=>i<2||value(model)===best).map(model=>{
            const v=value(model);
            return `<div class="leader-row${v===best?' first':''}">
              <span>${mark(model)}${escape(model.name)}</span>
              <span class="leader-track" aria-hidden="true"><i style="width:${percent(v)}%"></i></span>
              <b>${valueText(key,v)}</b>
            </div>`;
          }).join('');
          return `<section class="leader-domain" data-field="${id}">
            <h4>${icons[id]}${name}${value(sorted[1])===best?'<small>Tied for first</small>':''}</h4>${rows}
          </section>`;
        }).join('');
      }
      for(const button of controls) button.addEventListener('click',()=>render(button.dataset.leader));
      render(metric);
    }

    // The two overall comparisons use one dot for every task in the main evaluation.
    const n=D.meta.evaluationTasks;
    const row=model=>({name:model.name,logo:mark(model),...model.results.overall});
    const a=gpt.results.overall, b=claude.results.overall;
    const passed=r=>Math.round(r.pass*n/100);
    const stories={
      'insight-speed': {
        rows:[row(gpt),row(claude)],
        text:`Only ${number(a.score-b.score,2)} points separated the two leaders. ${claude.name} took ${number(b.delay/a.delay,2)} times as long per task as ${gpt.name}.`,
        link:'#efficiency',action:'Explore time and cost ↓'
      },
      'insight-passes': {
        rows:[row(kimi),row(qwen)],
        text:`${kimi.name} scored ${number(kimi.results.overall.score-qwen.results.overall.score,2)} points higher on average, yet passed ${passed(kimi.results.overall)} tasks to ${qwen.name}’s ${passed(qwen.results.overall)}. Partial credit lifts the average even when a task falls short of the pass threshold.`,
        link:'#leaderboard',action:'Rank agents by pass rate ↑'
      }
    };
    const buttons=$$('.insight-choices button');
    function show(button){
      const key=button.getAttribute('aria-controls');
      for(const item of buttons){
        const selected=item===button;
        item.setAttribute('aria-expanded',String(selected));
        item.setAttribute('aria-disabled',String(selected));
        document.getElementById(item.getAttribute('aria-controls')).hidden=!selected;
      }
      if(key==='insight-leaders') return showLeaders();
      const data=stories[key];
      const panel=r=>{
        const count=passed(r);
        const dots=Array.from({length:n},(_,i)=>
          `<i${i<count?` class="filled" style="--i:${i}"`:''}></i>`).join('');
        const meter=(label,key)=>{
          const limit=key==='score'?100:Math.max(...data.rows.map(item=>item[key]));
          return `<div class="meter" style="--width:${100*r[key]/limit}%"><dt>${label}</dt><dd>${valueText(key,r[key])}</dd></div>`;
        };
        return `<section class="comparison">
          <h4>${r.logo}${escape(r.name)}</h4>
          <div class="pass-lead"><strong>${number(r.pass,1)}<small>%</small></strong><span>pass rate</span></div>
          <div class="pass-field" aria-hidden="true">${dots}</div>
          <p><b>${count}</b> of ${n} tasks passed</p>
          <dl>${meter('Outcome Score','score')}${meter('Time per task','delay')}${meter('Cost per task','cost')}</dl></section>`;
      };
      figure.innerHTML=`<figcaption>Overall<span>${n} tasks per agent</span></figcaption>
        <div class="score-pair">${data.rows.map(panel).join('')}</div>
        <div class="score-foot"><span>Each dot represents one task</span><a class="chapter-link" href="${data.link}">${data.action}</a></div>`;
    }
    for(const button of buttons){
      const key=button.getAttribute('aria-controls');
      if(stories[key]) document.getElementById(key).textContent=stories[key].text;
      button.addEventListener('click',()=>{if(button.getAttribute('aria-expanded')!=='true')show(button);});
    }
    show(buttons[0]);
  }

  function renderDomains(){
    // Every level denotes a different unit, so the counts are labels, not areas.
    const pyramid=id=>{
      const gradient=`prism-${id}`;
      const layers=Array.from({length:4},(_,i)=>{
        const top=5+i*47, bottom=top+37, neck=i*19, base=neck+18;
        const left=82-base, right=82+base, lip=top+neck*.34, tip=bottom+base*.34;
        const y=26+i*52;
        // The photon traverses all four levels in 3.2 seconds. Light each front
        // edge from its middle precisely when the head reaches that tier.
        return `<g style="--layer:${i};--arrival:${Math.round((tip-5)*3200/203.5)}ms">
          <path d="M${82-neck} ${top} L82 ${top-neck*.26} ${82+neck} ${top} 82 ${lip}Z" fill="var(--ledge)"/>
          <path d="M82 ${lip} L${82-neck} ${top} ${left} ${bottom} 82 ${tip}Z" fill="url(#${gradient})"/>
          <path d="M82 ${lip} L${82+neck} ${top} ${right} ${bottom} 82 ${tip}Z" fill="url(#${gradient}-shade)"/>
          <path d="M82 ${lip} V${tip}" stroke="#fff" opacity=".48"/>
          <path class="prism-light prism-bloom" d="M82 ${lip} L${82-neck} ${top} ${left} ${bottom} 82 ${tip} ${right} ${bottom} ${82+neck} ${top}Z" fill="url(#${gradient}-light)"/>
          <path class="prism-flash" pathLength="2" d="M${left} ${bottom} L82 ${tip} ${right} ${bottom}" fill="none" stroke="white" stroke-width="2.3" stroke-linecap="round"/>
          <path d="M${90+neck} ${y}H175" stroke="currentColor" opacity=".65" stroke-width="1.4"/>
          <circle cx="175" cy="${y}" r="4.6" fill="currentColor" stroke="#fff" stroke-width="2"/>
        </g>`;
      });
      return `<svg class="pyramid" viewBox="0 0 181 208" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="${gradient}" gradientUnits="userSpaceOnUse" x1="82" y1="0" x2="45" y2="208">
            <stop stop-color="var(--shine)"/><stop offset="1" stop-color="var(--base)"/>
          </linearGradient>
          <linearGradient id="${gradient}-shade" gradientUnits="userSpaceOnUse" x1="128" y1="20" x2="94" y2="198">
            <stop stop-color="var(--base)"/><stop offset="1" stop-color="var(--tone)"/>
          </linearGradient>
          <linearGradient id="${gradient}-tail" x2="0" y2="1">
            <stop stop-color="white" stop-opacity="0"/><stop offset=".65" stop-color="var(--ledge)" stop-opacity=".8"/><stop offset="1" stop-color="white"/>
          </linearGradient>
          <radialGradient id="${gradient}-light">
            <stop stop-color="white"/><stop offset=".25" stop-color="var(--ledge)"/>
            <stop offset=".57" stop-color="var(--shine)" stop-opacity=".52"/><stop offset="1" stop-color="var(--base)" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <ellipse cx="82" cy="187" rx="69" ry="9" fill="currentColor" opacity=".14"/>
        ${layers.reverse().join('')}
        <svg y="5" width="181" height="208" overflow="hidden">
          <path class="prism-light photon" d="M79.8 0 L82 -60 84.2 0Z" fill="url(#${gradient}-tail)"/>
        </svg>
        <circle class="prism-light photon" cx="82" cy="5" r="16" fill="url(#${gradient}-light)"/>
        <circle class="prism-light photon" cx="82" cy="5" r="4" fill="white" stroke="var(--ledge)" stroke-width="1.3"/>
        <ellipse class="prism-light prism-ripple" cx="82" cy="208.5" rx="34" ry="7" fill="none" stroke="var(--base)" stroke-width="1.6"/>
      </svg>`;
    };
    const branch=(value,label)=>`<span class="tree-node"><b>${value}</b><span>${label}</span></span>`;
    $('#domain-grid').innerHTML=D.domains.map(d=>`
      <button type="button" data-collection="${d.id}" aria-haspopup="dialog" class="tree-branch">
        <span class="branch-name">${icons[d.id]} ${d.name}</span>
        <span class="tree-children">
          <svg viewBox="0 0 100 24" preserveAspectRatio="none" class="branch-join" aria-hidden="true">
            <path d="M100 0 C100 18 0 6 0 24" vector-effect="non-scaling-stroke"/>
          </svg>
          ${pyramid(d.id)}
          ${branch(d.subdomains,'subdomains')}
          ${branch(d.units,'professional units')}
          ${branch(d.workflows,'anchor workflows')}
          <span class="tree-node tree-leaf"><b>${d.tasks}</b><span>tasks <em>${number(d.tasks/D.stats.tasks*100,1)}%</em></span></span>
        </span>
        <span class="branch-open">Explore ${d.name.toLowerCase()} <span aria-hidden="true">↗</span></span>
      </button>`).join('');
  }

  // Table 10 counts distinct categories. Only the separate F.4 mapping rate counts tasks.
  function setupCoverage(){
    const {crossDomain,domainSpecific}=D.externalCoverage;
    const all=[...crossDomain,...domainSpecific];
    const pools=$$('[data-pool]'), levels=$$('[data-coverage]'), tabs=$$('[data-field-tab]');
    let entries=all, level='units', field='finance';

    // An absent field is unassessed. A recorded zero still gets a full row of empty blocks.
    const ranked=(id,key)=>entries.filter(row=>row[id]).sort((a,b)=>b[id][key]-a[id][key]);
    function blocks(count,total){
      const rate=number(100*count/total,1)+'%';
      return `<span class="coverage-value">${count}/${total} <strong>${rate}</strong></span>
        <span class="coverage-strip" aria-hidden="true" style="--total:${total}">${'<i class="covered"></i>'.repeat(count)}${'<i></i>'.repeat(total-count)}</span>`;
    }
    function summary(pool){
      setSelected(pools,'pool',pool);
      entries=pool==='all'?all:domainSpecific;
      $('#coverage-bars').innerHTML=D.domains.map(({id,name,units})=>{
        const [widest]=ranked(id,'units');
        return `<div class="coverage-row" data-field="${id}">
          <span><b>${name}</b> ${escape(widest.name)}</span>
          ${blocks(widest[id].units,units)}
        </div>`;
      }).join('');
      $('#coverage-context').textContent=pool==='all'?
        'PRBench spans finance and law. HealthBench Professional focuses on clinical work.':
        'The eight benchmarks include three in finance, two in law and three in healthcare.';
      $('#coverage-summary').textContent=pool==='all'?'Compare all 13 benchmarks':'Compare the 8 domain-specific benchmarks';
      details();
    }
    function selectField(id){
      field=id;
      setSelected(tabs,'fieldTab',id);
      for(const group of $$('.coverage-domain')) group.classList.toggle('selected',group.dataset.field===id);
    }
    function details(){
      setSelected(levels,'coverage',level);
      $('#coverage-list').innerHTML=D.domains.map(domain=>{
        const rows=ranked(domain.id,level).map(row=>{
          const scope=crossDomain.includes(row)?'Cross-domain':'Single-domain';
          return `<li>
            <a href="${escape(row.source)}" target="_blank" rel="noopener">${escape(row.name)}</a>
            <small><span>${scope}</span><span><span>Audited tasks</span> ${row.audited.toLocaleString('en-US')}</span></small>
            ${blocks(row[domain.id][level],domain[level])}
          </li>`;
        }).join('');
        return `<section class="coverage-domain" data-field="${domain.id}">
          <h4>${domain.name}</h4><ol>${rows}</ol>
        </section>`;
      }).join('');
      selectField(field);
    }
    for(const button of pools) button.addEventListener('click',()=>summary(button.dataset.pool));
    for(const button of levels) button.addEventListener('click',()=>{level=button.dataset.coverage;details();});
    for(const button of tabs) button.addEventListener('click',()=>selectField(button.dataset.fieldTab));
    summary('all');
    if(location.hash==='#coverage-details') $('#coverage-details').open=true;
  }

  function showCollection(key){
    const {stats,domains,meta}=D;
    const table=(headers,rows)=>`<div class="detail-table"><table><thead><tr>${headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(([name,...values])=>`<tr><th scope="row">${escape(name)}</th>${values.map(v=>`<td>${v.toLocaleString('en-US')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    const domain=domains.find(d=>d.id===key);
    let title,body;
    if(domain){
      title=domain.name+' subdomains';
      body=`<p>${domain.description} The ${domain.tasks} validated tasks cover ${domain.workflows} distinct anchor workflows.</p>`+
        table(['Subdomain','Professional units','Anchor workflows'],domain.branches.map(d=>[d.name,d.units,d.workflows]));
    }else if(key==='files'){
      title='Files and deliverables';
      body=`<p>${stats.inputs.toLocaleString('en-US')} input files and ${stats.deliverables.toLocaleString('en-US')} required deliverables across ${stats.tasks} tasks. Each task starts with ${number(stats.inputs/stats.tasks,1)} files on average.</p>`+
        table(['Domain','Input files','Deliverables','Rubric items'],domains.map(d=>[d.name,d.inputs,d.deliverables,d.rubrics]))+
        '<p>File formats include PDF, DOCX, XLSX and Markdown (MD).</p>';
    }else{
      title='Leaderboard subset';
      const coverage=key=>domains.reduce((total,d)=>total+d.coverage[key],0);
      body=`<p>The ${meta.evaluationTasks} tasks on the leaderboard cover ${coverage('subdomains')} subdomains and ${coverage('units')} professional units. Experts selected ${meta.tasksPerDomain} tasks per domain.</p>`+
        table(['Domain','Tasks','Subdomains','Units'],domains.map(d=>[d.name,meta.tasksPerDomain+' / '+d.tasks,d.coverage.subdomains+' / '+d.subdomains,d.coverage.units+' / '+d.units]))+
        '<p>Each cell gives the selected count followed by the full collection count.</p>';
    }
    $('#collection-title').textContent=title;
    $('#collection-details').innerHTML=body;
    openDialog('collection-dialog');
    $('#collection-dialog').scrollTop=0;
  }

  function openDialog(id) {
    const dlg=document.getElementById(id);
    dlg.showModal();document.body.style.overflow='hidden';
  }
  const figureZoomLevels=[100,150,200,300,400,600];
  let figureZoomIndex=0;
  function zoomFigure(index, reset=false) {
    const viewport=$('.figure-scroll');
    const previous=figureZoomLevels[figureZoomIndex];
    figureZoomIndex=Math.max(0,Math.min(index,figureZoomLevels.length-1));
    const current=figureZoomLevels[figureZoomIndex];
    const left=viewport.scrollLeft, top=viewport.scrollTop;
    $('.figure-canvas').style.width=current+'%';
    $('#figure-zoom-value').textContent=current+'%';
    $('#figure-zoom-out').disabled=figureZoomIndex===0;
    $('#figure-zoom-in').disabled=figureZoomIndex===figureZoomLevels.length-1;
    viewport.scrollLeft=reset?0:(left+viewport.clientWidth/2)*current/previous-viewport.clientWidth/2;
    viewport.scrollTop=reset?0:(top+viewport.clientHeight/2)*current/previous-viewport.clientHeight/2;
  }
  $('#figure-zoom-out').addEventListener('click',()=>zoomFigure(figureZoomIndex-1));
  $('#figure-zoom-in').addEventListener('click',()=>zoomFigure(figureZoomIndex+1));
  $('#figure-zoom-fit').addEventListener('click',()=>zoomFigure(0,true));
  async function copyCitation() {
    const text=D.meta.citation;
    try {
      if(navigator.clipboard && window.isSecureContext){await navigator.clipboard.writeText(text);}
      else {
        const ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.left='-9999px';document.body.append(ta);ta.select();
        const success=document.execCommand('copy');ta.remove();if(!success)throw Error('Clipboard unavailable');
      }
      $('#copy-citation').textContent='Copied';$('#copy-status').textContent='Manuscript citation copied.';
      setTimeout(()=>$('#copy-citation').textContent='Copy',1800);
    } catch {
      const range=document.createRange();range.selectNodeContents($('#citation-text'));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
      $('#copy-status').textContent='Citation selected. Press Control+C or Command+C to copy.';
      $('#copy-citation').textContent='Select + copy';
    }
  }
  document.addEventListener('click',e=>{
    const target=e.target.closest('button,a');if(!target)return;
    if (target.dataset.domain) {
      state.domain = target.dataset.domain;
      setView($('#metric-charts').hidden ? 'table' : 'chart');
    }
    if (target.matches('#insight-figure a[href="#leaderboard"]')) {
      const metric=target.dataset.leaderMetric;
      if(metric){
        Object.assign(cross,{metric,domain:'overall',reverse:false});
        setView('across');
      }else{
        Object.assign(state,{domain:'overall',sort:'pass',reverse:false});
        setView('table');
      }
    }
    if(target.dataset.collection)showCollection(target.dataset.collection);
    if(target.dataset.close){document.getElementById(target.dataset.close).close();}
    if(target.dataset.figure){
      $('#figure-dialog-title').textContent=target.dataset.figureTitle||'Paper figure';
      $('#figure-dialog-image').src=target.dataset.figure;
      $('#figure-dialog-image').alt=target.dataset.figureTitle||'ProfessionalBench paper figure';
      $('#figure-original').href=target.dataset.figure;
      const isVector=/\.svg(?:[?#]|$)|^data:image\/svg\+xml/.test(target.dataset.figure);
      $('#figure-format-note').textContent=isVector?'Vector · zoom without blur':'Scroll to explore details';
      openDialog('figure-dialog');
      zoomFigure(0,true);
    }
  });

  $('.rankings thead').addEventListener('click',e=>{
    const button=e.target.closest('[data-sort]');
    if(!button)return;
    const key=button.dataset.sort;
    if(state.view==='across'){
      cross.reverse=cross.domain===key&&!cross.reverse;
      cross.domain=key;
    }else{
      state.reverse=state.sort===key&&!state.reverse;
      state.sort=key;
    }
    renderBoard();
  });
  $('.swap-columns').addEventListener('click',()=>{
    const second=$('#rank-list').classList.contains('show-cost');
    if(state.view==='across')Object.assign(cross,{domain:second?'overall':'legal',reverse:false});
    else Object.assign(state,{sort:second?'score':'delay',reverse:false});
    renderBoard();
  });

  // Table 3, with a sortable column for each metric in each domain.
  const domains = ['finance', 'legal', 'healthcare', 'overall'];
  const columns = [
    ['score', 'Score', 'Outcome Score', 2],
    ['pass', 'Pass', 'Professional Pass Rate, percent', 1],
    ['delay', 'Time', 'Minutes per task', 2],
    ['cost', 'Cost', 'USD per task', 2]
  ];
  const matrix = {domain:'overall', sort:'score', reverse:false};
  const table = $('#matrix');
  const titles = domains.map(d =>
    `<th scope="colgroup" colspan="4" class="cell-${d}">${domainNames[d]}</th>`);
  const headerCells = domains.map(d => columns.map(([metric,short,title]) => `
    <th scope="col" class="cell-${d}">
      <button data-order="${metric}" data-group="${d}" title="${title}" aria-label="${domainNames[d]} · ${title}">
        ${short}${metric==='pass'?' %':''}
      </button>
    </th>`).join(''));
  $('thead',table).innerHTML = `
    <tr><th scope="col" rowspan="2">Model / Harness</th>${titles.join('')}</tr>
    <tr>${headerCells.join('')}</tr>`;

  function renderMatrix() {
    const {domain,sort,reverse} = matrix;
    const models = sortModels(domain,sort);
    if (reverse) models.reverse();
    const distinct = {};
    for (const d of domains) {
      for (const key of ['score','pass']) {
        const values = models.map(m => m.results[d][key]);
        distinct[d+key] = [...new Set(values)].sort((a,b)=>b-a);
      }
    }
    const direction = ['delay','cost'].includes(sort) !== reverse ? 'ascending' : 'descending';
    for (const button of $$('[data-order]',table)) {
      const active = button.dataset.order===sort && button.dataset.group===domain;
      if (active) button.parentElement.setAttribute('aria-sort',direction);
      else button.parentElement.removeAttribute('aria-sort');
    }
    updateRows($('tbody',table),models.map(m => {
      const groups = domains.map(d => columns.map(([key,,,digits]) => {
        const val = m.results[d][key];
        const rank = distinct[d+key]?.indexOf(val);
        const highlight = rank===0?'first':rank===1?'second':'';
        return `<td class="cell-${d} ${highlight}">${number(val,digits)}</td>`;
      }).join(''));
      return `<tr data-id="${m.id}"><th scope="row">${modelButton(m)}</th>${groups.join('')}</tr>`;
    }).join(''));
  }
  table.addEventListener('click', e => {
    const button = e.target.closest('[data-order]');
    if (!button) return;
    const {order,group} = button.dataset;
    matrix.reverse = matrix.domain===group && matrix.sort===order && !matrix.reverse;
    matrix.domain = group;
    matrix.sort = order;
    renderMatrix();
  });

  function setView(view){
    state.view=view;
    const full=view==='matrix', across=view==='across';
    const mode=full?'matrix':across?'metric':'domain';
    setSelected($$('[data-mode]'),'mode',mode);
    setSelected($$('[data-view]'),'view',view==='chart'?'chart':'table');
    setSelected($$('[data-domain]'),'domain',state.domain);
    setSelected($$('[data-metric]'),'metric',cross.metric);
    $('#domain-picker').hidden=mode!=='domain';
    $('#metric-picker').hidden=!across;
    $('.matrix-hint').hidden=!full;
    $('.switch-view').hidden=mode!=='domain';
    $('#all-results').hidden=!full;
    $('#rank-list').hidden=full||view==='chart';
    $('#metric-charts').hidden=view!=='chart';
    if(full){
      $('#scope-label').textContent=`${D.models.length} agents · ${D.meta.evaluationTasks} tasks · 3 domains`;
      $('#sort-note').textContent='Score & pass rate ↑  ·  Time & cost ↓';
      renderMatrix();
    }else renderBoard();
  }
  $$('[data-mode]').forEach(b=>b.addEventListener('click',()=>{
    setView({matrix:'matrix',metric:'across',domain:'table'}[b.dataset.mode]);
  }));
  $$('[data-metric]').forEach(b=>b.addEventListener('click',()=>{
    Object.assign(cross,{metric:b.dataset.metric,reverse:false});
    setView('across');
  }));
  $$('[data-view]').forEach(button=>button.addEventListener('click',()=>setView(button.dataset.view)));

  // A direct, two-agent comparison uses identical units and thresholds to the table.
  const selects=[$('#agent-left'),$('#agent-right')];
  const compareDomain=$('#compare-picker');
  let comparing='overall';
  compareDomain.innerHTML=cohorts.map(d=>`<button data-cohort="${d}">${domainNames[d]}</button>`).join('');
  function renderPair(){
    setSelected($$('[data-cohort]'),'cohort',comparing);
    const [a,b]=selects.map((s,i)=>{
      for(const item of s.options)item.disabled=item.value===selects[1-i].value;
      const m=D.models.find(m=>m.id===s.value);
      $(i?'#mark-right':'#mark-left').innerHTML=mark(m);
      return m.results[comparing];
    });
    $('#comparison-data').innerHTML=metrics.map((key,i)=>{
      const favorable=lower(key)?Math.min(a[key],b[key]):Math.max(a[key],b[key]);
      const v=[a[key],b[key]];
      const cells=v.map((value,j)=>`<div class="pair-value ${v[0]!==v[1]&&value===favorable?'best':''}">${valueText(key,value)}
        <span><i style="width:${percent(value*100/scale[key])}%"></i></span></div>`);
      const delta=Math.abs(v[0]-v[1]);
      const diff=key==='pass'?number(delta,1)+' pp':valueText(key,delta);
      return `<div class="pair-row" data-tone="${key}">${cells[0]}<div>${measurements[i]}
        <small>${delta?'Gap '+diff:'Tie'}</small></div>${cells[1]}</div>`;
    }).join('')+`<p>${domainNames[comparing]} · ${comparing==='overall'?D.meta.evaluationTasks:D.meta.tasksPerDomain} tasks per agent. The stronger result is highlighted. Pass rate gaps are in percentage points.</p>`;
  }
  for(const select of selects){
    select.innerHTML=D.models.map(m=>`<option value="${m.id}">${escape(m.name)}</option>`).join('');
    select.addEventListener('change',renderPair);
  }
  compareDomain.addEventListener('click',e=>{
    if(!e.target.dataset.cohort)return;
    comparing=e.target.dataset.cohort;
    renderPair();
  });
  $('#leaderboard').addEventListener('click',e=>{
    const b=e.target.closest('[data-agent],#compare-agents');
    if(!b)return;
    const current=state.view==='across'?cross:state.view==='matrix'?matrix:state;
    comparing=current.domain;
    const order=sortModels(comparing,current.sort||current.metric);
    selects[0].value=b.dataset.agent || order[0].id;
    selects[1].value=order.find(m=>m.id!==selects[0].value).id;
    renderPair();
    openDialog('compare-dialog');
  });


  const nav = $('#navigation');
  const menu = $('.menu-trigger');
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menu.setAttribute('aria-expanded', String(open));
  }
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      menu.focus();
    }
  });
  const links = $$('#navigation a');
  const contents = $('#contents');
  const landmarks = $$('a',contents).map(link=>({
    link, target: $(link.hash), chapter: link.parentElement.firstElementChild.hash
  }));
  let lastSection;
  function markSection() {
    const line = $('.masthead').offsetHeight + 46;
    const active = landmarks.findLast(({target}) => target.getBoundingClientRect().top <= line);
    if (active === lastSection) return;
    lastSection = active;
    for (const link of links) {
      if (link.hash === active?.chapter) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
    for (const item of landmarks) {
      if (item === active) item.link.setAttribute('aria-current','location');
      else item.link.removeAttribute('aria-current');
    }
    if (!active || !contents.clientHeight) return;
    const top = active.link.offsetTop;
    const bottom = top + active.link.offsetHeight;
    if (top < contents.scrollTop || bottom > contents.scrollTop + contents.clientHeight) {
      contents.scrollTop = top - contents.clientHeight / 2;
    }
  }
  window.addEventListener('scroll',markSection,{passive:true});
  window.addEventListener('resize',markSection);
  if ('ResizeObserver' in window) new ResizeObserver(markSection).observe($('.report-body'));
  $('#copy-citation').addEventListener('click',copyCitation);
  $$('dialog').forEach(dlg=>{
    dlg.addEventListener('close',()=>{
      if(!$$('dialog[open]').length)document.body.style.overflow='';
    });
    dlg.addEventListener('click',e=>{
      const r=dlg.getBoundingClientRect();
      if(e.target===dlg && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dlg.close();
    });
  });
  setView('table');
  renderDomains();
  setupCoverage();
  setupFindings();
  markSection();
})();

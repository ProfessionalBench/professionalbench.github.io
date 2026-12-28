const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {JSDOM, VirtualConsole} = require('jsdom');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

function report(t) {
  const errors = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', e => errors.push(e));
  const dom = new JSDOM(read('index.html'), {
    url: 'https://humanlaya.com/professionalbench/',
    runScripts: 'outside-only', virtualConsole
  });
  const w = dom.window;
  t.after(() => {
    w.close();
    assert.deepEqual(errors, []);
  });
  const one = selector => w.document.querySelector(selector);
  const all = selector => Array.from(w.document.querySelectorAll(selector));
  w.eval(read('data/benchmark-data.js'));
  w.eval(read('app.js'));
  w.eval(read('findings.js'));
  return {w, one, all, click: selector => one(selector).click()};
}

function loadLanguage(w) {
  w.eval(read('data/zh.js'));
  w.eval(read('language.js'));
}

test('switching languages preserves the current chart, filters, URL and original evidence', async t => {
  const {w, one, click} = report(t);
  w.history.replaceState(null, '', '?source=paper#findings');
  const source = w.document.createElement('pre');
  source.textContent = 'Outcome Score';
  one('#replay-body').append(source);
  loadLanguage(w);
  assert.equal(one('#language-toggle span').textContent, '中文');
  click('[data-domain="finance"]');
  click('[aria-controls="insight-passes"]');
  const figure = one('#insight-figure');
  const chart = figure.innerHTML;
  click('#language-toggle');
  assert.equal(one('html').lang, 'zh-CN');
  assert.equal(w.location.search, '?source=paper&lang=zh');
  assert.equal(w.location.hash, '#findings');
  assert.equal(one('#insights-title').textContent, '主要发现');
  assert.match(one('#scope-label').textContent, /30 道题 · 金融/);
  assert.match(figure.textContent, /每个智能体 90 道题/);
  assert.equal(source.textContent, 'Outcome Score');
  click('[data-diagnosis="healthcare"]');
  click('[data-compression="act"]');
  click('[data-domain="legal"]');
  await Promise.resolve();
  assert.match(one('#flow-heading').textContent, /医疗 · 执行.*39\.8%/);
  assert.match(one('#intervention-detail').textContent, /90 次运行中有 11 次/);
  assert.match(one('#failures .section-aside').textContent,/71\.3%.*金融和医疗.*执行.*法律.*核验与交付/);
  click('[data-diagnosis="legal"]');
  await Promise.resolve();
  assert.match(one('#flow-heading').textContent,/法律 · 核验与交付.*36\.0%[\s\S]*并列第一.*策略或推理错误.*17\.2%.*工作未完成或中途放弃.*17\.2%/);
  click('[data-diagnosis="healthcare"]');
  await Promise.resolve();
  assert.match(one('#scope-label').textContent, /30 道题 · 法律/);
  assert.match(one('.rankings [data-sort="pass"]').getAttribute('aria-label'), /通过率/);
  click('#language-toggle');
  assert.equal(one('html').lang, 'en');
  assert.equal(w.location.search, '?source=paper&lang=en');
  assert.equal(figure.innerHTML, chart);
  assert.match(one('#flow-heading').textContent, /Healthcare · Act leads/);
  assert.match(one('#scope-label').textContent, /30 tasks · Law/);
  assert.equal(one('.rankings [data-sort="pass"]').getAttribute('aria-label'), 'Sort by Pass Rate');
  assert.equal(w.localStorage.getItem('professionalbench.language'), 'en');
});

test('explicit language links override the local preference and work without storage', t => {
  for (const [query, saved, expected] of [['', 'zh', 'zh-CN'], ['?lang=en', 'zh', 'en'], ['?lang=zh', null, 'zh-CN']]) {
    const {w,one,click} = report(t);
    w.history.replaceState(null, '', query+'#interventions');
    if (saved) w.localStorage.setItem('professionalbench.language', saved);
    else Object.defineProperty(w, 'localStorage', {get() {throw new Error('storage blocked');}});
    loadLanguage(w);
    assert.equal(one('html').lang, expected);
    click('#language-toggle');
    assert.notEqual(one('html').lang, expected);
    assert.equal(w.location.hash, '#interventions');
  }
});

test('paper links and bilingual findings keep the chart legend and explain every diagnostic type', async t => {
  const {w,one,all,click}=report(t);
  const pdf='https://openreview.net/pdf?id=BXbgt7pyxc';
  assert.equal(w.PROFESSIONAL_BENCH.meta.paper,pdf);
  assert.equal(one('.report-actions .paper-link').href,pdf);
  assert.ok(one('#project a[href="'+pdf+'"]'));
  assert.equal(one('#efficiency .section-aside'),null);
  assert.match(one('#bubble-size-legend').textContent,/cost/i);
  const types=w.PROFESSIONAL_BENCH.failures.flatMap(f=>Array.from(f.types));
  assert.deepEqual(all('#diagnosis-definitions dt').map(e=>e.textContent),Array.from(types));
  const original=all('#diagnosis-definitions dd').map(e=>e.textContent);
  assert.equal(new Set(original).size,11);
  assert.ok(original.every(text=>text.length>30));
  w.history.replaceState(null,'','#diagnosis-guide');
  w.dispatchEvent(new w.HashChangeEvent('hashchange'));
  assert.equal(one('#diagnosis-guide').open,true);
  loadLanguage(w);
  click('#language-toggle');
  assert.equal(one('#contents [href="#interventions"]').textContent,'干预实验');
  assert.equal(one('#contents [href="#failures"]').textContent,'潜在错误分析');
  assert.equal(all('#diagnosis-definitions h4').length,4);
  for(const item of all('#diagnosis-definitions :is(h4,p,dt,dd)')) assert.match(item.textContent,/[\u4e00-\u9fff]/);
  for(const tab of all('#failure-domains button')){
    tab.click();
    await Promise.resolve();
    for(const [i,button] of all('.type-line').entries()){
      button.click();
      const tip=one('#'+button.getAttribute('aria-controls'));
      assert.equal(tip.hidden,false);
      assert.equal(tip.textContent,all('#diagnosis-definitions dd')[i].textContent);
      assert.equal(all('.type-tip:not([hidden])').length,1);
    }
    one('.type-line[aria-expanded=true]').dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
    assert.equal(one('.type-tip:not([hidden])'),null);
  }
  click('#language-toggle');
  assert.deepEqual(all('.type-tip').map(e=>e.textContent),original);
});

test('the seven diagnosis scenes are seekable with reduced motion and keep their place across languages', async t => {
  const {w,one,all,click}=report(t);
  w.matchMedia=()=>({matches:true,addEventListener(){}});
  w.requestAnimationFrame=()=>assert.fail('No autoplay in reduced motion');
  w.eval(read('diagnosis.js'));
  assert.ok(one('#diagnosis-film + #failure-plot'));
  assert.equal(one('#diagnosis-film').hidden,false);
  const steps=all('#diagnosis-path button');
  assert.equal(steps.length,7);
  loadLanguage(w);
  click('#language-toggle');
  for(const [index,button] of steps.entries()){
    button.click();
    assert.equal(one('#diagnosis-path [aria-current=step]'),button);
    assert.match(one('.dx-caption[aria-hidden=false] h4').textContent,/[\u4e00-\u9fff]/);
    const shots=all('.dx-shot').filter(node=>node.style.display!=='none');
    assert.deepEqual(shots,[all('.dx-shot')[index]]);
    assert.doesNotMatch(shots[0].innerHTML,/NaN|undefined/);
  }
  const seek=one('#diagnosis-seek');
  seek.value='27';
  seek.dispatchEvent(new w.Event('input'));
  await Promise.resolve();
  assert.equal(one('#diagnosis-path [aria-current]'),steps[4]);
  assert.match(one('.dx-reasons [aria-hidden=false]').textContent,/分析卡和分类表.*R02.*R01/);
  click('#language-toggle');
  assert.equal(seek.value,'27');
  assert.match(one('.dx-reasons [aria-hidden=false]').textContent,/fixing the report/);
  assert.match(all('.dx-shot')[3].textContent,/=SUM\(B2:B3\)/);
});

test('the diagnosis starts with an ungraded rubric and traces both failures to the same actions before attribution',t=>{
  const {w,one,all,click}=report(t);
  w.matchMedia=()=>({matches:false,addEventListener(){}});
  w.requestAnimationFrame=()=>1;
  w.cancelAnimationFrame=()=>{};
  w.eval(read('diagnosis.js'));
  const seek=one('#diagnosis-seek');
  const sample=second=>{
    seek.value=String(second);
    seek.dispatchEvent(new w.Event('input'));
    const shot=all('.dx-shot').find(g=>g.style.display!=='none');
    return Array.from(shot.querySelectorAll('text')).filter(t=>!t.closest('[opacity="0"]')).map(t=>t.textContent);
  };
  const rubric=sample(5.4);
  const results=sample(11.8);
  for(const item of ['R01','R02','R03','Sheet total','Report total','Files submitted']){
    assert.ok(rubric.includes(item)&&results.includes(item));
  }
  assert.deepEqual(rubric.filter(s=>s.startsWith('$')),['$250','$250','$120','$80','$50','$250']);
  assert.doesNotMatch(rubric.join(' '),/Fail|Pass|Verdict|Submitted/);
  const verdicts=t=>sample(t).filter(s=>s==='Pass'||s==='Fail');
  assert.deepEqual(verdicts(6.2),[]);
  assert.deepEqual(verdicts(8),['Fail']);
  assert.deepEqual(verdicts(11.8),['Fail','Fail','Pass']);
  const inputs=sample(18.5),card=sample(25.7);
  for(const label of ['Rubric results','Execution trace','07','08','=SUM(B2:B3)','$200']){
    assert.ok(inputs.includes(label)&&card.includes(label),label);
  }
  assert.ok(!inputs.includes('Analysis card'));
  assert.ok(!sample(20.5).includes('Analysis card'));
  assert.ok(card.includes('Analysis card')&&card.includes('R01 + R02')&&card.includes('B4   $50'));
  assert.doesNotMatch(card.join(' '),/Taxonomy|Implementation bug/);
  const reportOnly=sample(31.8);
  assert.ok(reportOnly.includes('Analysis card')&&reportOnly.includes('Report-only fix'));
  assert.ok(reportOnly.includes('Still $50 short')&&reportOnly.includes('Report corrected'));
  assert.doesNotMatch(reportOnly.join(' '),/Implementation bug/);
  for(const time of [32.4,32.5,39.2,39.3,44.9,45]){
    sample(time);
    assert.equal(all('.dx-shot [data-decision][opacity="1"]').length,1);
  }
  const before=sample(34);
  assert.equal(before.filter(v=>v==='$200').length,3);
  assert.equal(one('[data-extend]').getAttribute('height'),'88');
  const corrected=sample(38.7);
  assert.equal(one('[data-extend]').getAttribute('height'),'136');
  assert.equal(corrected.filter(v=>v==='$250').length,3);
  assert.ok(corrected.includes('SUM')&&corrected.includes('R01')&&corrected.includes('R02'));
  const stage2=sample(44);
  assert.ok(stage2.includes('Analysis card')&&stage2.includes('Taxonomy'));
  assert.ok(!stage2.includes('Execution trace'));
  for(const category of ['Know','Act','Close','Infra']) assert.ok(stage2.includes(category));
  const cause=sample(51.4);
  for(const type of ['Strategy or reasoning','Boundary or safety violation','Implementation bug']) assert.ok(cause.includes(type));
  assert.ok(cause.includes('Act')&&cause.includes('Primary error'));
  assert.equal(one('.dx-choices button[aria-pressed=true]').textContent,'Subtype');
  sample(65);
  assert.equal(one('#diagnosis-clock').textContent,'1:05 / 1:05');
  loadLanguage(w);
  click('#language-toggle');
  assert.deepEqual(all('#diagnosis-path b').slice(0,5).map(b=>b.textContent),['专家预设细则','逐项判分','对照轨迹','生成分析卡','判断主因']);
  assert.match(one('.diagnosis-intro').textContent,/失分项.*执行轨迹.*分析卡.*主因/);
  assert.deepEqual(sample(11.8).filter(s=>s.endsWith('通过')),['未通过','未通过','通过']);
  assert.match(sample(25.7).join(' '),/评分结果.*执行轨迹.*分析卡/);
});

test('the Act example deep link supports stepping through repairs without motion or a language reset',t=>{
  const {w,one,all,click}=report(t);
  w.history.replaceState(null,'','?lang=zh#diagnosis-act');
  w.matchMedia=()=>({matches:true,addEventListener(){}});
  w.requestAnimationFrame=()=>assert.fail('No autoplay in reduced motion');
  w.eval(read('diagnosis.js'));
  loadLanguage(w);
  assert.equal(one('#construction-title').textContent,'题目如何构建？');
  assert.equal(one('#build-dialog strong').textContent,'题目如何构建？');
  assert.equal(one('#build-dialog').getAttribute('aria-label'),'题目如何构建？');
  assert.equal(one('#diagnosis-path [aria-current] span').textContent,'5');
  const choices=all('.dx-choices button');
  assert.deepEqual(choices.map(b=>b.textContent),['失分影响','修复检验','匹配大类','匹配子类']);
  const captions=[/只改报告.*R01 依然未通过/,/按原步骤复制合计/,/单元格范围.*Act/,/方法正确、具体操作出错/];
  for(const [i,choice] of choices.entries()){
    choice.click();
    assert.deepEqual(all('.dx-choices [aria-pressed=true]'),[choice]);
    assert.equal(all('.dx-reasons > [aria-hidden=false]').length,1);
    assert.match(one('.dx-reasons > [aria-hidden=false]').textContent,captions[i]);
  }
  click('#language-toggle');
  assert.equal(one('#construction-title').textContent,'How are the tasks built?');
  assert.equal(one('.dx-choices button[aria-pressed=true]').textContent,'Subtype');
  assert.match(one('.dx-reasons > [aria-hidden=false]').textContent,/implementation bug/);
});

test('the five chapters can be read while paused and all their icons are local', t => {
  const {w, one, all} = report(t);
  w.matchMedia = () => ({matches: true, addEventListener() {}});
  w.cancelAnimationFrame = () => {};
  w.requestAnimationFrame = () => assert.fail('Reduced motion must start paused');
  w.eval(read('assets/workflow-icons.js') + '\n' + read('workflow.js'));
  assert.equal(one('#film-play').getAttribute('aria-label'), 'Play animation');
  const chapters = all('.chapter-track button');
  assert.deepEqual(chapters.map(b=>b.textContent), ['Real work','Case','Problem','Solution','Checks']);
  const details = ['#bud-4', '#say-2', '#compression-title', '#feedback', '#diagnosis'];
  for (const [i, button] of chapters.entries()) {
    button.click();
    assert.equal(one('.chapter-track [aria-current]'), button);
    assert.equal(one('#shot-' + i).style.display, 'inline');
    assert.equal(one(details[i]).style.opacity, '1');
    if (i === 3) {
      for (let step=0;step<3;step++) {
        assert.equal(one('#given-'+step).style.opacity, '0');
        assert.equal(one('#role-'+step).style.opacity, '1');
      }
    }
  }
  for (const use of all('#workflow-canvas use')) {
    const [file, id] = use.getAttribute('href').split('#');
    assert.equal(file, '');
    assert.ok(one('#workflow-canvas defs symbol#' + id), id);
  }
});

test('the problem keeps the pre-resolved decisions above the definition, then restores them', t => {
  const {w, one, all} = report(t);
  Object.defineProperty(w.document,'hidden',{value:false});
  w.matchMedia = () => ({matches:false, addEventListener() {}});
  let frame;
  w.cancelAnimationFrame = () => {};
  w.requestAnimationFrame = callback => { frame = callback };
  w.eval(read('assets/workflow-icons.js') + '\n' + read('workflow.js'));
  const visible = id => one('#'+id).style.opacity === '1';
  const advance = seconds => {
    frame(0);
    for(let ms=125; ms<=seconds*1000; ms+=125)frame(ms);
  };
  const chapters = all('.chapter-track button');
  for (const [i, delay] of [1,3.25,5.5].entries()) {
    chapters[2].click();
    advance(delay);
    assert.ok(visible('risk-'+i));
    assert.match(one('#risk-'+i).textContent,new RegExp((2-i)+' decisions? left'));
    assert.deepEqual([0,1,2].map(n=>visible('given-'+n)),[0,1,2].map(n=>n<=i));
  }
  chapters[2].click();
  advance(10.5);
  assert.ok(visible('compression-title'));
  assert.ok(visible('compression-explanation'));
  assert.equal(one('#alarm'),null);
  assert.ok(visible('case-title') && visible('shared-chain'));
  assert.ok([0,1,2].every(i=>visible('given-'+i) && visible('step-'+i)));
  assert.equal(one('#shot-3').style.display,'none');
  chapters[3].click();
  advance(1.5);
  assert.ok(visible('pb-name'));
  assert.ok(visible('pledge'));
  chapters[3].click();
  advance(8);
  assert.ok(visible('feedback'));
  assert.ok([0,1,2].every(i=>visible('role-'+i) && !visible('given-'+i)));
});

function workflow(t,reduced=false) {
  const view = report(t);
  const {w,one,all} = view;
  Object.defineProperty(w.document,'hidden',{value:false});
  let frame, observer, now=0;
  w.IntersectionObserver=class {
    constructor(callback) {observer=callback;}
    observe(el) {assert.equal(el,one('#kac-sequence'));}
  };
  w.matchMedia=()=>({matches:reduced,addEventListener(){}});
  w.requestAnimationFrame=cb=>{
    frame=time=>{frame=null;cb(time);};
    return 1;
  };
  w.cancelAnimationFrame=()=>{frame=null;};
  w.eval(read('kac.js'));
  const ids = all('[id]').map(el=>el.id);
  assert.equal(ids.length,new Set(ids).size);
  assert.equal(all('.kac-art').length,3);
  assert.ok(all('.kac-art').every(el=>el.getAttribute('aria-label')));
  assert.equal(all('.kac-toggle').length,1);
  assert.equal(one('.kac-toggle').getAttribute('aria-controls'),'kac-sequence');
  const show = visible=>observer([{isIntersecting:visible,intersectionRatio:visible?1:0}]);
  const advance = ms=>{
    if (frame) frame(now);
    for (let step=0; step<ms && frame; step+=100) frame(now+=100);
  };
  const part = name=>one(`.kac-art [data-part="${name}"]`);
  const packet = name=>one(`[data-file="${name}"]`);
  return {...view,show,advance,part,packet,scheduled:()=>Boolean(frame)};
}

test('one clock hands the corrected record to Act and the revised return to Close before verification', t => {
  const {one,show,advance,part,packet,scheduled}=workflow(t);
  assert.equal(scheduled(),false);
  show(true);
  advance(1800);
  assert.equal(part('reject').style.opacity,'1');
  assert.equal(part('chosen').getAttribute('stroke-dashoffset'),'1');
  assert.equal(packet('source').style.opacity,'0');
  advance(2600);
  assert.equal(part('chosen').getAttribute('stroke-dashoffset'),'0');
  assert.equal(packet('source').style.opacity,'1');
  assert.equal(one('.kac-status strong').textContent,'Know → Act');
  assert.equal(part('entry').textContent,'$1,200');
  assert.equal(part('amount-0').style.opacity,'0');
  advance(4400);
  assert.equal(packet('source').style.opacity,'0');
  assert.equal(part('entry').textContent,'$1,500');
  assert.equal(part('total').textContent,'$1,400');
  assert.equal(packet('return').style.opacity,'0');
  advance(1900);
  assert.equal(part('total').textContent,'$1,700');
  assert.equal(packet('return').style.opacity,'1');
  assert.equal(one('.kac-status strong').textContent,'Act → Close');
  assert.equal(part('amount-0').style.opacity,'0');
  assert.equal(part('amount-1').style.opacity,'0');
  advance(2900);
  assert.equal(packet('return').style.opacity,'0');
  assert.equal(part('match-0').getAttribute('stroke-dashoffset'),'0');
  assert.equal(part('match-1').getAttribute('stroke-dashoffset'),'1');
  assert.equal(part('seal').style.opacity,'0');
  advance(2500);
  assert.equal(part('match-1').getAttribute('stroke-dashoffset'),'0');
  assert.equal(part('seal').style.opacity,'1');
  advance(3000);
  assert.equal(part('seal').style.opacity,'0');
  assert.equal(part('entry').textContent,'$1,200');
});

test('pausing or leaving the workflow freezes every robot and the paper in flight', t => {
  const {one,click,show,advance,scheduled} = workflow(t);
  show(true);
  advance(4400);
  const snapshot = ()=>one('#kac-sequence').innerHTML;
  const held = snapshot();
  click('.kac-toggle');
  assert.equal(scheduled(),false);
  advance(1500);
  assert.equal(snapshot(),held);
  click('.kac-toggle');
  advance(200);
  assert.notEqual(snapshot(),held);
  const offscreen = snapshot();
  show(false);
  advance(2000);
  assert.equal(scheduled(),false);
  assert.equal(snapshot(),offscreen);
  show(true);
  advance(200);
  assert.notEqual(snapshot(),offscreen);
});

test('reduced motion starts verified and plays the complete workflow once on request', t => {
  const {one,click,show,advance,part,scheduled}=workflow(t,true);
  show(true);
  assert.equal(scheduled(),false);
  assert.equal(part('total').textContent,'$1,700');
  assert.equal(part('seal').style.opacity,'1');
  click('.kac-toggle');
  advance(100);
  assert.equal(part('total').textContent,'$1,400');
  assert.equal(part('seal').style.opacity,'0');
  advance(19000);
  assert.equal(scheduled(),false);
  assert.equal(one('.kac-toggle').getAttribute('aria-label'),'Play workflow animation');
  assert.equal(part('total').textContent,'$1,700');
  assert.equal(part('seal').style.opacity,'1');
});

test('expert audit uses Table 13b and distinguishes the Unified subset from the full collection', t => {
  const {w, all} = report(t);
  const audit = all('.audit-chart tbody tr').map(row=>{
    const [name, retained] = row.cells;
    const tasks=name.querySelector('small').textContent.slice(1,-1);
    const value = parseFloat(retained.textContent);
    assert.equal(parseFloat(retained.querySelector('i').style.getPropertyValue('--share')), value);
    return [name.firstChild.textContent.trim(),tasks==='Unified'?tasks:+tasks,value];
  });
  assert.deepEqual(audit,[
    ['GDPval',220,45],['PRBench',220,33.2],['ALE',157,26.8],
    ['EnterpriseOps-Gym',649,12],['APEX-Agents-v1.1',240,6.7],
    ['ProfessionalBench','Unified',100]
  ]);
  assert.equal(w.PROFESSIONAL_BENCH.stats.tasks,435);
  assert.equal(w.PROFESSIONAL_BENCH.meta.evaluationTasks,90);
  for(const item of all('meta[name=description],meta[property="og:description"],#overview,#benchmark')){
    const copy=item.content||item.textContent;
    assert.ok(copy.includes('435'));
    assert.doesNotMatch(copy,/\b90\b/);
  }
  assert.equal(audit.slice(0,-1).reduce((sum,row)=>sum+row[1],0),1486);
});

test('the navigation follows the report and the experiment is part of Key findings', t => {
  const {one,all} = report(t);
  const links = all('#navigation a');
  assert.deepEqual(links.map(a=>a.textContent), ['Leaderboard','Motivation','Benchmark','Key findings','Case studies']);
  assert.deepEqual(links.map(a=>a.hash.slice(1)),all('.report-body > section').filter(s=>links.some(a=>a.hash==='#'+s.id)).map(s=>s.id));
  assert.ok(one('#benchmark #construction + dialog + #statistics'));
  assert.deepEqual(all('.finding-jumps a').map(a=>a.hash),['#scores','#efficiency','#interventions','#failures']);
  for (const a of all('.finding-jumps a')) assert.ok(one('#findings '+a.hash));
  assert.ok(one('#cases #replays').compareDocumentPosition(one('#case-grid')) & 4);
  assert.equal(one('#construction [data-figure]').dataset.figure, 'assets/construction-slide.svg');
  assert.equal(one('#build-fallback').getAttribute('src'),one('#construction [data-figure]').dataset.figure);
});

test('the contents track each subsection and highlight its chapter in the header', t => {
  const {w,one,all}=report(t);
  const links=all('#contents a');
  assert.deepEqual(all('#contents div a:first-child').map(a=>a.hash),all('#navigation a').map(a=>a.hash));
  let at=-1;
  links.forEach((a,i)=>{
    one(a.hash).getBoundingClientRect=()=>({top:100*(i-at)});
  });
  for(at=0;at<links.length;at++) {
    w.dispatchEvent(new w.Event('scroll'));
    assert.equal(one('#contents a[aria-current]'),links[at]);
    assert.equal(one('#navigation a[aria-current]').hash, links[at].parentElement.firstElementChild.hash);
  }
});

test('construction holds the revision loop in frame and keeps slide objects stationary', t => {
  const {w, one, all} = report(t);
  Object.defineProperty(w.document,'hidden',{value:false});
  w.matchMedia = () => ({matches:true, addEventListener() {}});
  w.cancelAnimationFrame = () => {};
  w.requestAnimationFrame = () => assert.fail('Reduced motion must pause the diagram');
  const artwork = read('assets/construction-slide.js');
  assert.equal(w.eval(artwork+'\nconstructionSlide'),read('assets/construction-slide.svg').trim());
  w.eval(artwork+'\n'+read('construction.js'));
  const ids = all('[id]').map(node => node.id);
  assert.equal(ids.length, new Set(ids).size);
  assert.equal(one('#task-builder input[type=range]'),null);
  const bounds=()=>one('#build-diagram').getAttribute('viewBox').split(' ').map(Number);
  const duration=Number(one('#task-builder').dataset.duration);
  assert.equal(duration,66);
  assert.equal(one('#task-builder').hidden,false);
  assert.equal(one('#build-play').title,'Play animation');
  const parts=all('#build-diagram [data-ppt]').map(el=>Number(el.dataset.ppt));
  assert.deepEqual(parts.sort((a,b)=>a-b), Array.from({length:338},(_,i)=>i+2));
  const layer=name=>one(`#build-diagram [data-layer="${name}"]`);
  const alpha=name=>Number(layer(name).getAttribute('opacity'));
  const outcome=one('#build-diagram [data-effect="outcome"]');
  const light=one('#build-diagram [data-effect="handoff"]');
  const original=()=>{
    assert.deepEqual(bounds(),[0,0,34369,14450]);
    assert.equal(+outcome.getAttribute('opacity'),0);
    assert.equal(light.getAttribute('display'),'none');
    assert.equal(all('#build-diagram [data-layer][transform],#build-diagram [data-layer][clip-path]').length,0);
    assert.ok(all('#build-diagram [data-layer][opacity]').every(el=>Number(el.getAttribute('opacity'))===1));
    assert.equal(one('#build-diagram [data-ppt="294"] path').getAttribute('stroke-dashoffset'),'0.000');
  };
  original();
  for (const stage of all('.build-stages button')) {
    stage.click();
    assert.equal(one('.build-stages [aria-current]'),stage);
  }
  let frame, elapsed=0;
  w.requestAnimationFrame = callback => {frame=callback};
  one('#build-replay').click();
  frame(0);
  const diagram=one('#build-diagram');
  const reviewFrames=new Set(), scales=new Set();
  const objects=all('#build-diagram [data-ppt], #build-diagram [data-layer]');
  const seek = cue=>{
    const ms=duration*1000*cue/46+.01;
    while(elapsed<ms) {
      elapsed=Math.min(ms,elapsed+100);
      frame(elapsed);
      const now=elapsed*46/(duration*1000);
      if(now>=2.25 && now<=43.25)scales.add(bounds()[2]);
      if(now>=22 && now<=27.5)reviewFrames.add(diagram.getAttribute('viewBox'));
      assert.ok(objects.every(node=>!node.hasAttribute('transform')));
    }
  };
  seek(5.2);
  assert.ok(bounds()[2]>=34369/2 && bounds()[2]<24000 && bounds()[1]>0);
  assert.ok(alpha('level-0')>alpha('level-3'));
  seek(13.3);
  assert.ok(alpha('know')>alpha('act'));
  seek(22.4);
  const rejected=outcome.getAttribute('stroke');
  assert.equal(+outcome.getAttribute('opacity'),1);
  const [left,top,span,height]=bounds();
  assert.ok(left<=8500 && left+span>=25200);
  assert.ok(top<=1800 && top+height>=9500);
  seek(22.95);
  assert.equal(light.getAttribute('display'),'inline');
  assert.ok(+light.querySelector('line').getAttribute('x2')>0);
  assert.equal(alpha('failed'),1);
  assert.ok(layer('arrow-249').hasAttribute('clip-path'));
  assert.ok(alpha('success')<1);
  seek(23.9);
  assert.equal(+outcome.getAttribute('opacity'),0);
  assert.equal(one('.build-stages [aria-current]'),all('.build-stages button')[1]);
  assert.match(one('#build-caption').textContent,/decision/);
  assert.ok(!layer('arrow-249').hasAttribute('clip-path'));
  seek(25.5);
  assert.ok(layer('arrow-211').hasAttribute('clip-path'));
  assert.equal(light.getAttribute('display'),'inline');
  assert.ok(+light.querySelector('line').getAttribute('x2')<0);
  seek(27.1);
  assert.equal(+outcome.getAttribute('opacity'),1);
  assert.notEqual(outcome.getAttribute('stroke'),rejected);
  seek(27.5);
  assert.equal(reviewFrames.size,1);
  assert.equal(alpha('success'),1);
  assert.ok(alpha('failed')<1);
  seek(41);
  assert.equal(alpha('accepted-0'),1);
  assert.ok(alpha('accepted-3')<1);
  seek(42);
  assert.match(one('#build-caption').textContent,/435 validated tasks.*355 workflows/);
  assert.ok(alpha('seal-2')<1);
  seek(46);
  assert.equal(scales.size,1);
  original();
  assert.equal(one('#build-play').title,'Replay animation');
  one('#build-replay').click();
  original();
  assert.equal(one('.build-stages [aria-current]'),all('.build-stages button')[0]);
});

test('public assets use stable URLs without release parameters', t => {
  const {all,one}=report(t);
  for (const node of all('[src],[href],[data-figure]')) {
    for (const attr of ['src','href','data-figure']) {
      const ref=node.getAttribute(attr);
      if (!ref || ref.startsWith('#') || /^(?:https?:|data:)/.test(ref)) continue;
      assert.equal(new URL(ref,'https://professionalbench.github.io/').search,'',ref);
    }
  }
  assert.equal(one('#paper-figure-5').dataset.figure,'assets/failure-attribution.svg');
  assert.equal(one('#failures .section-aside strong').textContent,'71.3%');
});

test('every section and page asset resolves under the deployment prefix', t => {
  const {all} = report(t);
  const ids = all('[id]').map(e => e.id);
  assert.equal(ids.length, new Set(ids).size);
  for (const a of all('a[href^="#"]')) assert.ok(ids.includes(a.hash.slice(1)), a.href);
  for (const el of all('[src],link[rel=icon],link[rel=stylesheet],link[rel=preload],a[download]')) {
    const url = new URL(el.src || el.href);
    assert.ok(url.pathname.startsWith('/professionalbench/'), url.href);
    assert.ok(fs.existsSync(path.join(root, url.pathname.slice('/professionalbench/'.length))), url.href);
  }
});

test('table matches the 28 CSV results after domain changes, ties and reverse sorting', t => {
  const {one, all, click} = report(t);
  const lines = read('data/professionalbench-results.csv').trim().split(/\r?\n/).slice(1);
  const csv = lines.map(line => line.split(','));
  assert.equal(csv.length, 28);
  for (const tab of all('[data-domain]')) {
    tab.click();
    const data = csv.filter(row => row[3] === tab.dataset.domain);
    assert.equal(data.length, 7);
    for (const [i, metric] of ['score','pass','delay','cost'].entries()) {
      const selector = '[data-sort="' + metric + '"]';
      if (!one(selector).parentElement.hasAttribute('aria-sort')) click(selector);
      const sign = i < 2 ? -1 : 1;
      data.sort((a,b) => sign * (a[4+i] - b[4+i]));
      for (const reverse of [false, true]) {
        if (reverse) click(selector);
        const rows = all('#leaderboard-body tr');
        assert.equal(rows.length, 7);
        rows.forEach(({cells}, j) => {
          const name = cells[1].querySelector('.rank-model span:last-child').firstChild.textContent.trim();
          const item = data.find(r => r[0] === name);
          const rank = data.findIndex(r => +r[4+i] === +item[4+i]) + 1;
          assert.equal(+cells[0].textContent, rank);
          assert.equal(+item[4+i], +data[reverse ? 6-j : j][4+i]);
          const metrics = Array.from(cells).slice(2).map(cell => parseFloat(cell.textContent.trim().replace('$','')));
          assert.deepEqual(metrics, item.slice(4,8).map(Number));
        });
      }
    }
  }
});

test('chart, mobile metrics and research panels update with the active controls', t => {
  const {one, all, click} = report(t);
  click('[data-domain="finance"]');
  click('[data-view="chart"]');
  assert.ok(one('#rank-list').hidden);
  assert.match(one('#score-chart').textContent, /Claude Opus 563.58/);
  click('[data-view="table"]');
  assert.ok(one('#metric-charts').hidden);
  click('.swap-columns');
  assert.equal(one('[aria-sort] button').dataset.sort, 'delay');
  click('.swap-columns');
  assert.equal(one('[aria-sort] button').dataset.sort, 'score');
  for (const [index, value] of ['Claude Opus 5', '0.51', '4.53'].entries()) {
    const button = all('.insight-choices button')[index];
    button.click();
    assert.equal(button.getAttribute('aria-expanded'), 'true');
    assert.equal(all('.insight-choices p:not([hidden])').length, 1);
    assert.ok(one('#'+button.getAttribute('aria-controls')).textContent.includes(value));
    assert.equal(all('#insight-figure .comparison').length, index===0?0:2);
  }
});

test('all-domain results match the CSV and retain ties when sorted', t => {
  const {one, all, click} = report(t);
  click('#all-domains');
  assert.equal(one('#all-results').hidden, false);
  assert.equal(all('#matrix tbody td').length, 112);
  const csv = read('data/professionalbench-results.csv').trim().split(/\r?\n/).slice(1).map(line => line.split(','));
  const domains = ['finance', 'legal', 'healthcare', 'overall'];
  for (const row of all('#matrix tbody tr')) {
    const name = row.querySelector('.rank-model span:last-child').firstChild.textContent.trim();
    const expected = domains.flatMap(domain =>
      csv.find(r => r[0] === name && r[3] === domain).slice(4, 8)
    );
    assert.deepEqual(Array.from(row.cells).slice(1).map(cell => cell.textContent), expected);
  }
  for (const [i, column] of all('#matrix thead button').entries()) {
    const ascending = i % 4 >= 2;
    if (!column.parentElement.hasAttribute('aria-sort')) column.click();
    for (const reversed of [false, true]) {
      if (reversed) column.click();
      const values = all('#matrix tbody tr').map(row => +row.cells[i + 1].textContent);
      const up = ascending !== reversed;
      assert.deepEqual(values, values.slice().sort((a, b) => up ? a - b : b - a));
      assert.equal(column.parentElement.getAttribute('aria-sort'), up ? 'ascending' : 'descending');
    }
  }
  assert.deepEqual(all('#matrix .cell-overall.first:nth-child(15)').map(c => c.textContent), ['32.2', '32.2']);
  assert.deepEqual(all('#matrix .cell-finance.first:nth-child(3)').map(c => c.textContent), ['33.3', '33.3']);
  click('[data-domain="finance"]');
  assert.ok(one('#all-results').hidden);
  assert.equal(one('#rank-list').hidden, false);
});

test('cross-domain rankings preserve every score, rate, cost and time', t => {
  const {one, all, click} = report(t);
  const entries = read('data/professionalbench-results.csv').trim().split(/\r?\n/).slice(1).map(s => s.split(','));
  click('[data-mode="metric"]');
  for (const [i, metric] of ['score','pass','delay','cost'].entries()) {
    click('[data-metric="' + metric + '"]');
    const sign = i < 2 ? -1 : 1;
    for (const [j, group] of ['overall','finance','legal','healthcare'].entries()) {
      const header = one('[data-sort="' + group + '"]');
      if (!header.parentNode.hasAttribute('aria-sort')) header.click();
      const data = entries.filter(r => r[3] === group);
      const order = data.map(r => Number(r[4+i])).sort((a,b) => sign * (a - b));
      for (const reverse of [false,true]) {
        if (reverse) header.click();
        all('#leaderboard-body tr').forEach((row,k) => {
          const name = row.querySelector('.rank-model span:last-child').firstChild.textContent.trim();
          const v = parseFloat(row.cells[j+2].textContent.trim().replace('$',''));
          assert.equal(v, Number(data.find(r => r[0] === name)[4+i]));
          assert.equal(v, order[reverse ? 6-k : k]);
          assert.equal(Number(row.cells[0].textContent), order.indexOf(v)+1);
        });
      }
    }
  }
  click('[data-mode="domain"]');
  assert.ok(one('#metric-picker').hidden);
  assert.equal(one('#domain-picker').hidden,false);
});

test('agent comparison uses the selected domain, including ties and lower cost', t => {
  const {one, all, click} = report(t);
  one('#compare-dialog').showModal = () => {};
  click('[data-domain="finance"]');
  click('#leaderboard-body [data-agent="claude"]');
  assert.equal(one('#agent-left').value,'claude');
  assert.equal(one('#agent-right').value,'gpt');
  assert.equal(one('[data-cohort="finance"]').getAttribute('aria-pressed'),'true');
  assert.equal(one('.pair-row[data-tone=score] .best').textContent.trim(),'63.58');
  assert.equal(one('.pair-row[data-tone=cost] .best').textContent.trim(),'$1.78');
  assert.equal(all('.pair-row[data-tone=pass] .best').length,0);
  click('[data-cohort=overall]');
  assert.match(one('#comparison-data').textContent,/Gap 0.51/);
  assert.equal(one('#agent-left option[value=gpt]').disabled,true);
});

test('the cover has one question and a single weight wordmark with an accented suffix', t => {
  const {one} = report(t);
  assert.equal(one('#report-title').textContent, 'ProfessionalBench');
  assert.equal(one('#report-title span').textContent, 'Bench');
  assert.equal(one('.cover-inner .edition'), null);
  assert.equal(one('.report-subtitle').textContent.trim(),
    'Benchmarking AI Agents On Real-World Professional Workflows');
  assert.ok(one('.report-subtitle br'));
  assert.equal(one('.cover-inner p').textContent.replace(/\s+/g,' ').trim(),
    'Can AI agents handle a professional workflow from start to finish?');
  assert.equal(one('.cover-inner .circled').textContent.trim(), 'professional workflow');
  assert.ok(one('.circled path'));
});

test('the three pyramid lights follow the four tiers and respect pause across tab changes', t => {
  const {w, one, all, click}=report(t);
  const tree=one('.task-tree');
  assert.equal(all('.pyramid circle.photon[fill="white"]').length,3);
  for(const pyramid of all('.pyramid')){
    const tiers=Array.from(pyramid.querySelectorAll('g'),g=>parseInt(g.style.getPropertyValue('--arrival'))).reverse();
    assert.ok(tiers.every((ms,i)=>ms>(tiers[i-1]||0)));
    assert.equal(tiers.at(-1),3200);
    assert.equal(pyramid.querySelectorAll('.prism-flash').length,4);
  }
  function hidden(value){
    Object.defineProperty(w.document,'hidden',{configurable:true,value});
    w.document.dispatchEvent(new w.Event('visibilitychange'));
  }
  hidden(false);
  assert.ok(tree.classList.contains('flowing'));
  click('#prism-toggle');
  assert.equal(one('#prism-toggle').getAttribute('aria-label'),'Play light animation');
  hidden(true);
  hidden(false);
  assert.ok(!tree.classList.contains('flowing'));
  click('#prism-toggle');
  assert.ok(tree.classList.contains('flowing'));
  hidden(true);
  assert.ok(!tree.classList.contains('flowing'));
});

test('external task mapping and domain coverage use separate Appendix F.4 denominators', async t => {
  const {w,one,all,click}=report(t);
  const {domains,externalCoverage:{crossDomain,domainSpecific}}=w.PROFESSIONAL_BENCH;
  assert.equal(crossDomain.length,5);
  assert.equal(domainSpecific.length,8);
  assert.equal(crossDomain.reduce((n,r)=>n+r.audited,0),1817);
  assert.match(one('.coverage-intro p').textContent,/1,817.*1,536.*1,472/);
  assert.equal(one('.mapping-rate strong').textContent,(1472/1536*100).toFixed(1)+'%');
  assert.deepEqual(all('#coverage-bars .coverage-value').map(el=>el.textContent),['33/41 80.5%','26/28 92.9%','33/58 56.9%']);
  assert.deepEqual(all('.coverage-row span:first-child').map(el=>el.textContent),
    ['Finance PRBench','Law PRBench','Healthcare HealthBench Professional']);
  assert.equal(one('#coverage-details').open,false);
  click('#coverage-details summary');
  assert.equal(one('#coverage-details').open,true);
  const entries=[...crossDomain,...domainSpecific];
  assert.deepEqual(entries.map(row=>domains.reduce((n,d)=>n+(row[d.id]?.units||0),0)),
    [29,36,33,23,59,3,2,16,25,7,3,5,33]);
  assert.equal(one('#coverage-details table'),null);
  for(const pool of ['all','specialists']){
    click('[data-pool="'+pool+'"]');
    const compared=pool==='all'?entries:domainSpecific;
    assert.equal(all('#coverage-list li').length,pool==='all'?23:8);
    assert.equal(one('.mapping-rate strong').textContent,'95.8%');
    if(pool==='specialists'){
      assert.deepEqual(all('#coverage-bars .coverage-value').map(el=>el.textContent),['16/41 39.0%','25/28 89.3%','33/58 56.9%']);
      assert.deepEqual(all('.coverage-row span:first-child').map(el=>el.textContent),
        ['Finance FinGAIA','Law Harvey LAB','Healthcare HealthBench Professional']);
    }
    for(const key of ['units','subdomains']){
      click('[data-coverage="'+key+'"]');
      assert.equal(one('[data-coverage][aria-pressed=true]').dataset.coverage,key);
      for(const d of domains){
        click('[data-field-tab="'+d.id+'"]');
        assert.equal(one('.coverage-domain.selected').dataset.field,d.id);
        const rows=all('.coverage-domain.selected li');
        const expected=compared.filter(r=>r[d.id]).sort((a,b)=>b[d.id][key]-a[d.id][key]);
        assert.equal(rows.length,expected.length);
        for(const [i,row] of rows.entries()){
          const benchmark=expected[i], covered=benchmark[d.id][key];
          assert.equal(row.querySelector('a').textContent,benchmark.name);
          assert.match(row.querySelector('a').href,/^https:\/\//);
          assert.equal(row.querySelector('small span').textContent,crossDomain.includes(benchmark)?'Cross-domain':'Single-domain');
          assert.ok(row.querySelector('small').textContent.includes(benchmark.audited.toLocaleString('en-US')));
          assert.equal(row.querySelector('.coverage-value').textContent,covered+'/'+d[key]+' '+(100*covered/d[key]).toFixed(1)+'%');
          assert.equal(row.querySelectorAll('.coverage-strip i').length,d[key]);
          assert.equal(row.querySelectorAll('.covered').length,covered);
        }
      }
    }
  }
  loadLanguage(w);
  click('#language-toggle');
  assert.equal(one('#coverage-details').open,true);
  assert.equal(one('#coverage-summary').textContent,'对比 8 个单领域基准');
  assert.match(one('.coverage-domain.selected li small').textContent,/单领域.*审查题数/);
  click('[data-pool=all]');
  await Promise.resolve();
  assert.equal(one('.coverage-domain.selected').dataset.field,'healthcare');
  assert.equal(all('.coverage-domain li .coverage-value').filter(el=>el.textContent==='0/8 0.0%').length,2);
  assert.match(one('.coverage-domain[data-field=finance] li').textContent,/PRBench.*跨领域.*12\/12 100\.0%/s);
  assert.match(one('.coverage-domain[data-field=legal] li').textContent,/PRBench.*10\/10 100\.0%/s);
  click('#language-toggle');
  assert.equal(one('#coverage-summary').textContent,'Compare all 13 benchmarks');
});

test('the collection tree reconciles all 30 branches, with files and subset in dialogs only', t => {
  const {w, one, all, click} = report(t);
  const {domains, stats} = w.PROFESSIONAL_BENCH;
  const sum = (list,key) => list.reduce((n,item)=>n+item[key],0);
  for (const [key,value] of Object.entries(stats)) assert.equal(sum(domains,key),value,key);
  assert.deepEqual(all('.tree-leaf b').map(el=>+el.textContent),[141,167,127]);
  assert.deepEqual(all('.tree-branch .pyramid').map(el=>el.querySelectorAll('g').length),[4,4,4]);
  assert.doesNotMatch(one('#task-breakdown').textContent,/8,308|1,880|19\.1|26 subdomains/);
  assert.equal(all('#task-breakdown img').length,0);
  assert.equal(all('#task-breakdown .figure-links button').length,5);
  const dialog=one('#collection-dialog');
  dialog.showModal=()=>dialog.setAttribute('open','');
  for(const d of domains){
    assert.equal(d.branches.length,d.subdomains);
    assert.equal(sum(d.branches,'units'),d.units);
    assert.equal(sum(d.branches,'workflows'),d.workflows);
    click('[data-collection="'+d.id+'"]');
    assert.ok(dialog.open);
    assert.equal(all('#collection-details tbody tr').length,d.subdomains);
    dialog.removeAttribute('open');
  }
  click('[data-collection=files]');
  assert.match(dialog.textContent,/8,308.*1,880.*19\.1/s);
  dialog.removeAttribute('open');
  click('[data-collection=subset]');
  assert.match(dialog.textContent,/90 tasks.*26 subdomains and 72 professional units/);
  for(const button of all('#task-breakdown [data-figure],#findings [data-figure]')){
    assert.ok(fs.existsSync(path.join(root,button.dataset.figure)),button.dataset.figure);
  }
});

test('findings show domain leaders from Table 3, time, then the pass rate reversal', async t => {
  const {w,one,all,click}=report(t);
  const choices=all('.insight-choices button');
  assert.deepEqual(choices.map(b=>b.getAttribute('aria-controls')),['insight-leaders','insight-speed','insight-passes']);
  const csv=read('data/professionalbench-results.csv').trim().split(/\r?\n/).slice(1).map(line=>line.split(','));
  for(const metric of ['score','pass']){
    click('[data-leader="'+metric+'"]');
    const col=metric==='score'?4:5;
    for(const domain of ['finance','legal','healthcare']){
      const results=csv.filter(r=>r[3]===domain).sort((a,b)=>b[col]-a[col]||b[4]-a[4]).slice(0,2);
      const rows=all('.leader-domain[data-field='+domain+'] .leader-row');
      assert.deepEqual(rows.map(r=>r.firstElementChild.textContent),results.map(r=>r[0]));
      assert.deepEqual(rows.map(r=>parseFloat(r.querySelector('b').textContent)),results.map(r=>+r[col]));
      assert.equal(rows.filter(r=>r.classList.contains('first')).length,results[0][col]===results[1][col]?2:1);
    }
    click('#insight-figure a');
    assert.equal(one('[data-mode][aria-pressed=true]').dataset.mode,'metric');
    assert.equal(one('[data-metric][aria-pressed=true]').dataset.metric,metric);
  }
  loadLanguage(w);
  click('#language-toggle');
  assert.match(one('.leader-domain small').textContent,/并列第一/);
  assert.match(one('#insight-figure').textContent,/各领域前两名.*平均分.*通过率/s);
  const expected=[[29,29],[17,18]];
  for(const [i,button] of choices.slice(1).entries()){
    button.click();
    const fields=all('.pass-field');
    assert.deepEqual(fields.map(el=>el.children.length),[90,90]);
    assert.deepEqual(fields.map(el=>el.querySelectorAll('.filled').length),expected[i]);
  }
  click('#insight-figure a');
  assert.equal(one('[data-mode][aria-pressed=true]').dataset.mode,'domain');
  assert.equal(one('[aria-sort] button').dataset.sort,'pass');
  choices[0].click();
  await Promise.resolve();
  assert.equal(one('[data-leader][aria-pressed=true]').dataset.leader,'pass');
  assert.equal(one('.leader-domain small').textContent,'并列第一');
});

test('the trial comparison keeps nine baselines fixed and includes negative effects', t => {
  const {one,all,click}=report(t);
  const values=selector=>all(selector).map(el=>Number(el.textContent));
  const base=[67.1,65.2,48.2,42.3,35.8,20.6,59.9,58.1,45.0];
  const variants=[
    ['know',6.01,3,[66.9,69.6,45.8,57.6,46.9,31.2,62,67,49.5]],
    ['act',8.23,11,[64.1,70.8,59,51.7,50.4,34.4,61.1,71.6,53.1]],
    ['close',9.78,12,[76.8,67.5,55.7,53,50,23.8,68,68.8,66.7]]
  ];
  for(const [key,gain,passes,assisted] of variants){
    click('[data-compression='+key+']');
    assert.equal(values('#compression-bars [aria-pressed=true] strong')[0],gain);
    assert.ok(one('#intervention-detail').textContent.includes(passes+' of 90 runs'));
    assert.deepEqual(values('.trial-values span'),base);
    assert.deepEqual(values('.trial-values b'),assisted);
    assert.deepEqual(all('.trial-scale strong').map(el=>el.textContent),
      assisted.map((v,i)=>(v<base[i]?'−':'+')+Math.abs(v-base[i]).toFixed(1)));
    assert.equal(all('.trial-bar.drops').length,assisted.filter((v,i)=>v<base[i]).length);
  }
  for(const button of all('#trial-domains button')){
    button.click();
    assert.equal(one('.trial-domain.selected').id,button.getAttribute('aria-controls'));
    assert.equal(all('#trial-domains [aria-pressed=true]').length,1);
  }
});

test('each diagnostic flow partitions all primary diagnoses, including infrastructure', t => {
  const {one,all,click}=report(t);
  const shares=selector=>all(selector).map(el=>parseFloat(el.textContent));
  // Figure 5 prints the category totals separately from the rounded subtype shares.
  const figure5={
    overall:    [[25.3,36.8,34.5,3.4], [6.8,14.2,4.3,20,15,1.7,19,12.1,3.4,.3,3.1]],
    finance:    [[23.6,40.3,33.5,2.6], [3.7,18.8,1,18.3,19.4,2.6,18.3,13.6,1.6,.5,2.1]],
    legal:      [[28.1,30.5,36,5.4],   [7.4,14.3,6.4,17.2,12.3,1,17.2,14.3,4.4,.5,4.9]],
    healthcare: [[24.1,39.8,34,2.1],   [9.4,9.4,5.2,24.6,13.6,1.6,21.5,8.4,4.2,0,2.1]]
  };
  const [,act,close]=figure5.overall[0];
  assert.equal(one('#failures .section-aside strong').textContent,(act+close).toFixed(1)+'%');
  for(const [key,[expected,subtypes]] of Object.entries(figure5)){
    click('[data-diagnosis='+key+']');
    assert.equal(one('#failure-domains [aria-pressed=true]').dataset.diagnosis,key);
    assert.deepEqual(shares('.category-share strong'),expected);
    assert.equal(expected.reduce((sum,x)=>sum+Math.round(10*x),0),1000);
    assert.equal(all('.trunk path[fill]').length,4);
    const types=shares('.type-line b');
    assert.deepEqual(types,subtypes);
    assert.deepEqual(shares('.flow-leaders b'),[...subtypes].sort((a,b)=>b-a).slice(0,2));
    assert.equal(one('.flow-leaders > span').textContent,key==='legal'?'Most common types (tie)':'Most common types');
    assert.match(one('#flow-heading').textContent,key==='legal'?/Close leads with 36\.0%/:/Act leads/);
    assert.equal(all('.tributaries path[fill]').length,types.filter(v=>v>0).length);
    for(const [i,row] of all('.type-list').entries()){
      const sum=Array.from(row.querySelectorAll('b')).reduce((s,b)=>s+parseFloat(b.textContent),0);
      assert.ok(Math.abs(expected[i]-sum)<.11);
    }
    click('#flow-replay');
    assert.deepEqual(shares('.type-line b'),types);
    assert.doesNotMatch(one('.flow-art').outerHTML,/NaN|Infinity/);
  }
  assert.match(one('#flow-heading').textContent,/Act.*39\.8%/);
});

test('ranking cells show harness names without version numbers in all table views',t=>{
  const {w,all,click}=report(t);
  for(const selector of ['#leaderboard-body','#matrix']){
    if(selector==='#matrix')click('#all-domains');
    const buttons=all(selector+' [data-agent]');
    assert.equal(buttons.length,7);
    for(const button of buttons){
      const agent=w.PROFESSIONAL_BENCH.models.find(m=>m.id===button.dataset.agent);
      assert.equal(button.querySelector('small').textContent,agent.harness);
      assert.ok(!button.textContent.includes(agent.harnessVersion));
    }
  }
});

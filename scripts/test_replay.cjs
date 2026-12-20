const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {JSDOM, VirtualConsole} = require('jsdom');
const root = path.resolve(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'cases/manifest.json')));
const flush = () => new Promise(resolve => setImmediate(resolve));

async function harness(options = {}) {
  const errors = [], requests = [], timers = new Map(), frames = new Map(), scrolls = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', e => errors.push(e));
  const dom = new JSDOM(fs.readFileSync(path.join(root,'index.html'),'utf8'), {url:'https://professionalbench.github.io/' + (options.hash || ''), runScripts:'outside-only', pretendToBeVisual:true, virtualConsole});
  const w = dom.window;
  w.Element.prototype.scrollIntoView = function() {};
  w.Element.prototype.scrollTo = function(options) {scrolls.push({id:this.id,...options}); this.scrollTop = options.top;};
  w.matchMedia = () => ({matches:!!options.reducedMotion});
  if (options.IntersectionObserver) w.IntersectionObserver = options.IntersectionObserver;
  w.performance.now = () => 0;
  w.HTMLDialogElement.prototype.showModal = function() {this.open = true;};
  w.HTMLDialogElement.prototype.close = function() {this.open = false; this.dispatchEvent(new w.Event('close'));};
  let sequence = 0;
  w.setTimeout = (callback, delay) => {const id = ++sequence; timers.set(id,{callback,delay}); return id;};
  w.clearTimeout = id => timers.delete(id);
  w.requestAnimationFrame = callback => {const id = ++sequence; frames.set(id,callback); return id;};
  w.cancelAnimationFrame = id => frames.delete(id);
  w.fetch = async url => {
    requests.push(url);
    if (options.fetch) {const value = await options.fetch(url); if (value) return value;}
    const filename = path.join(root,decodeURI(url));
    return {ok:fs.existsSync(filename), status:fs.existsSync(filename) ? 200 : 404, json:async () => {
      const data = JSON.parse(fs.readFileSync(filename));
      if (options.transform) options.transform(data, url);
      return data;
    }};
  };
  w.eval(fs.readFileSync(path.join(root,'data/benchmark-data.js'),'utf8'));
  w.eval(fs.readFileSync(path.join(root,'replay.js'),'utf8'));
  await flush();
  const $ = q => w.document.querySelector(q);
  const click = async q => {assert.ok($(q), q); $(q).click(); await flush();};
  const change = async (q,value,kind='change') => {$(q).value=value; $(q).dispatchEvent(new w.Event(kind,{bubbles:true})); await flush();};
  return {w,$,click,change,errors,requests,timers,frames,scrolls,close:() => dom.window.close(),frame:time => {const [id,callback] = frames.entries().next().value; frames.delete(id); callback(time);},tick:async () => {const [id,timer] = timers.entries().next().value; timers.delete(id); timer.callback(); await flush();}};
}

test('21 runs retain matching scores, valid evidence links and submitted file hashes', () => {
  const crypto = require('node:crypto');
  let runs = 0;
  for (const c of manifest.cases) {
    assert.equal(c.runs.length,7);
    for (const r of c.runs) {
      runs++;
      const data = JSON.parse(fs.readFileSync(path.join(root,r.href)));
      assert.equal(data.score,r.score);
      assert.equal(data.prompt_verified,true);
      assert.equal(data.events.length,r.stats.events);
      assert.equal(data.rubric.filter(x => ['unmet','triggered'].includes(x.status)).length,r.failure_count);
      assert.ok(data.rubric.filter(x => x.hurdle && !x.hit).every(x => x.status === 'clear'));
      assert.equal(data.events[0].id,1);
      assert.equal(data.events.at(-1).id,data.events.length);
      assert.ok(data.events.every(e => e.source && e.blocks.length));
      for (const e of data.events) for (const b of e.blocks) {
        for (const match of (b.text || '').matchAll(/\[Recorded image: (cases\/media\/[^\]]+)\]/g)) {
          assert.ok(fs.statSync(path.join(root,match[1])).size > 0, 'recorded images contain actual bytes');
        }
      }
      for (const f of data.files) assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,f.href))).digest('hex'),f.sha256);
    }
  }
  assert.equal(runs,21);
  const finance = manifest.cases.find(c => c.id === 'finance');
  assert.equal(Object.keys(finance.runs.find(r => r.model_id === 'qwen38-code').stats.sessions).length,6);
  assert.equal(finance.runs.find(r => r.model_id === 'qwen38-code').file_count,0);
});

test('all case/model combinations open all four views without browser errors', async () => {
  const h = await harness();
  assert.equal(h.w.document.querySelectorAll('[data-open-replay]').length,3);
  for (const c of manifest.cases) {
    await h.click(`[data-open-replay="${c.id}"]`);
    for (const r of c.runs) {
      await h.click(`#replay-models [data-model-run="${r.model_id}"]`);
      for (const tab of ['task','trajectory','results','files']) {
        await h.click(`[data-replay-tab="${tab}"]`);
        assert.ok(h.$('#replay-body').textContent.length > 100);
        assert.equal(h.$('#replay-models [aria-pressed="true"]').dataset.modelRun,r.model_id);
        if (tab === 'trajectory') assert.equal(h.w.document.querySelectorAll('[data-event]').length,r.stats.events);
        if (tab === 'results') assert.equal(h.w.document.querySelectorAll('.replay-rubric').length,r.failure_count);
        if (tab === 'files') assert.equal(h.w.document.querySelectorAll('[data-file]').length,r.file_count);
      }
    }
    await h.click('#replay-close');
  }
  assert.equal(h.requests.filter(x => x.endsWith('/run.json')).length,21);
  assert.deepEqual(h.errors,[]);
  h.close();
});

test('playback speed, pause, end, restart, scrub and tab/close cleanup', async () => {
  const h = await harness({hash:'#replay/legal/codex-gpt56/trajectory/1'});
  await flush();
  assert.match(h.$('#replay-counter').textContent,/1 \/ 27/);
  await h.change('#replay-speed','4');
  await h.click('[data-action="play"]');
  assert.equal([...h.timers.values()][0].delay,750);
  await h.tick();
  assert.match(h.$('#replay-counter').textContent,/2 \/ 27/);
  await h.click('[data-action="play"]');
  assert.equal(h.timers.size,0);
  await h.change('#replay-scrubber','26','input');
  assert.equal(h.$('[data-action="next"]').disabled,true);
  await h.click('[data-action="play"]');
  assert.match(h.$('#replay-counter').textContent,/1 \/ 27/);
  await h.click('[data-replay-tab="results"]');
  assert.equal(h.timers.size,0);
  await h.click('[data-replay-tab="trajectory"]');
  await h.change('#replay-scrubber','25','input');
  await h.click('[data-action="play"]');
  await h.tick(); await h.tick();
  assert.equal(h.timers.size,0);
  assert.match(h.$('#replay-live').textContent,/complete/);
  await h.click('[data-action="restart"]');
  assert.match(h.$('#replay-counter').textContent,/1 \/ 27/);
  await h.click('[data-action="play"]');
  await h.click('#replay-close');
  assert.equal(h.timers.size,0);
  assert.equal(h.frames.size,0);
  assert.equal(h.$('#replay-dialog').open,false);
  h.close();
});

test('Start opens dark playback at 1.5x; long content scrolls and user interaction pauses', async () => {
  const h = await harness();
  assert.match(h.$('[data-open-replay="legal"]').getAttribute('aria-label'), /^Start/);
  await h.click('[data-open-replay="legal"]');
  assert.equal(h.$('[data-replay-tab="trajectory"]').getAttribute('aria-selected'),'true');
  assert.equal(h.$('#replay-speed').value,'1.5');
  assert.equal(h.$('[data-action="play"]').getAttribute('aria-pressed'),'true');
  assert.ok(h.$('#replay-dialog').classList.contains('replay-dark'));
  assert.equal([...h.timers.values()][0].delay,2000);
  await h.click('[data-action="play"]');
  const detail = h.$('#replay-event-detail');
  Object.defineProperty(detail,'scrollHeight',{value:1440});
  Object.defineProperty(detail,'clientHeight',{value:440});
  await h.click('[data-action="play"]');
  assert.equal([...h.timers.values()][0].delay,10000);
  h.frame(5000);
  assert.ok(detail.scrollTop > 400 && detail.scrollTop < 500);
  assert.equal(h.$('.replay-event-progress span').style.transform,'scaleX(0.5)');
  detail.dispatchEvent(new h.w.WheelEvent('wheel',{bubbles:true}));
  assert.equal(h.frames.size,0);
  assert.equal(h.timers.size,0);
  assert.equal(h.$('#replay-playback-status').textContent,'Paused');
  await h.click('[data-action="next"]');
  assert.equal(h.scrolls.at(-1).id,'replay-events');
  assert.equal(h.scrolls.at(-1).behavior,'smooth');
  await h.click('[data-replay-tab="task"]');
  assert.equal(h.$('#replay-dialog').classList.contains('replay-dark'),false);
  assert.deepEqual(h.errors,[]);
  h.close();
});

test('shared links stay paused and reduced-motion playback avoids scrolling animation', async () => {
  const h = await harness({hash:'#replay/legal/codex-gpt56/trajectory/1',reducedMotion:true});
  await flush();
  assert.equal(h.timers.size,0);
  const detail = h.$('#replay-event-detail');
  Object.defineProperty(detail,'scrollHeight',{value:1440});
  Object.defineProperty(detail,'clientHeight',{value:440});
  await h.click('[data-action="play"]');
  h.frame(5000);
  assert.equal(detail.scrollTop,0);
  await h.tick();
  assert.equal(h.scrolls.at(-1).behavior,'instant');
  await h.click('#replay-close');
  assert.equal(h.frames.size,0);
  h.close();
});

test('native session filters, search, zero-result state and XSS escaping', async () => {
  const h = await harness({hash:'#replay/finance/qwen38-code/trajectory/1', transform:(data,url) => {
    if (url.includes('qwen38-code')) data.events[0].blocks[0].text += '<img src=x onerror="window.hacked=true">';
  }});
  await flush();
  assert.equal(h.w.document.querySelectorAll('#replay-event-detail img').length,0);
  await h.change('#replay-session','main');
  assert.equal(h.w.document.querySelectorAll('[data-event]').length,59);
  await h.change('#replay-search','no-such-event-123456','input');
  assert.equal(h.$('[data-action="play"]').disabled,true);
  assert.match(h.$('#replay-event-detail').textContent,/No matching/);
  await h.change('#replay-search','','input');
  assert.equal(h.$('[data-action="play"]').disabled,false);
  await h.click('[data-replay-tab="files"]');
  assert.match(h.$('#replay-body').textContent,/No final files/);
  await h.click('#replay-models [data-model-run="codex-gpt56"]');
  await h.click('[data-replay-tab="trajectory"]');
  await h.change('#replay-filter','observation');
  assert.ok(h.w.document.querySelectorAll('[data-event]').length > 0, 'structured events retain tool results inside tool-call steps');
  assert.ok(h.$('#replay-event-detail .observation'));
  assert.deepEqual(h.errors,[]);
  h.close();
});

test('stale requests cannot replace the currently selected model; failed fetch retries', async () => {
  let release, fail = true;
  const h = await harness({fetch:async url => {
    if (url === 'cases/legal/cc-opus5/run.json') await new Promise(resolve => {release = resolve;});
    if (url === 'cases/legal/cc-glm/run.json' && fail) {fail=false; return {ok:false,status:503};}
  }});
  await h.click('[data-open-replay="legal"]');
  await h.click('#replay-models [data-model-run="cc-opus5"]');
  await h.click('#replay-models [data-model-run="kimi-k3"]');
  release(); await flush();
  await h.click('[data-replay-tab="trajectory"]');
  assert.match(h.$('#replay-counter').textContent,/25 events/);
  await h.click('#replay-models [data-model-run="cc-glm"]');
  assert.match(h.$('#replay-body').textContent,/Could not open/);
  await h.click('[data-action="retry"]');
  assert.match(h.$('#replay-counter').textContent,/40 events/);
  assert.deepEqual(h.errors,[]);
  h.close();
});

test('Full recordings displays the 21 archived scores on one scale with no automatic run downloads',async t=>{
  const h=await harness();
  t.after(h.close);
  assert.equal(h.$('#replay-heading').textContent,'Full recordings');
  assert.equal(h.$('#case-story'),null);
  assert.equal(h.$('script[src*="story.js"],script[src*="replay-checks"]'),null);
  assert.deepEqual(h.requests,['cases/manifest.json']);
  for(const c of manifest.cases){
    const card=h.$(`[data-recorded-case="${c.id}"]`);
    const bars=card.querySelectorAll('[data-recording]');
    assert.equal(bars.length,c.runs.length);
    for(const [index,run] of c.runs.entries()){
      const bar=bars[index];
      assert.equal(bar.dataset.recording,run.model_id);
      assert.equal(bar.style.getPropertyValue('--score'),run.score+'%');
      assert.equal(bar.querySelector('.recording-value').textContent,run.score.toFixed(2));
      assert.ok(bar.getAttribute('aria-label').includes(run.model));
      assert.ok(bar.querySelector('img').getAttribute('src').startsWith('assets/logos/'));
      bar.focus();
      assert.equal(card.querySelector('.recording-key span').textContent,run.model);
      assert.equal(h.w.document.querySelectorAll(`.is-highlighted[data-recording="${run.model_id}"]`).length,3);
      bar.blur();
      assert.equal(card.querySelector('.recording-key span').textContent,'Outcome Score');
      assert.equal(h.$('.recording-bar.is-highlighted'),null);
    }
  }
  assert.deepEqual(h.errors,[]);
});

test('each chart rises once when in view, with a static fallback for reduced motion',async t=>{
  const observed = new Set();
  let notify;
  class IntersectionObserver {
    constructor(callback) {notify=callback;}
    observe(plot) {observed.add(plot);}
    unobserve(plot) {observed.delete(plot);}
  }
  const h = await harness({IntersectionObserver});
  t.after(h.close);
  assert.equal(observed.size,3);
  for (const target of [...observed]) {
    notify([{target,intersectionRatio:0}]);
    assert.ok(target.classList.contains('is-waiting'));
    notify([{target,intersectionRatio:1}]);
    assert.ok(target.classList.contains('is-revealed'));
    assert.equal(observed.has(target),false);
  }
  const still = await harness({IntersectionObserver,reducedMotion:true});
  t.after(still.close);
  assert.equal(observed.size,0);
  assert.equal(still.$('.replay-spark.is-waiting'),null);
  assert.equal(still.w.document.querySelectorAll('.recording-value').length,21);
});

test('hover compares the same model across all cases, including zero scores, without loading runs',async t=>{
  const h=await harness();
  t.after(h.close);
  const pointer=(bar,type,relatedTarget=null)=>bar.dispatchEvent(new h.w.MouseEvent(type,{bubbles:true,relatedTarget}));
  let last;
  for(const model of manifest.cases[1].runs){
    const bar=h.$(`.replay-legal [data-recording="${model.model_id}"]`);
    if(last) pointer(last,'pointerout',bar);
    pointer(bar,'pointerover',last);
    assert.equal(h.w.document.querySelectorAll('.recording-bar.is-highlighted').length,3);
    for (const c of manifest.cases){
      const run = c.runs.find(r=>r.model_id===model.model_id);
      const card=h.$(`[data-recorded-case="${c.id}"]`);
      assert.equal(card.querySelector('.is-highlighted').dataset.recording,model.model_id);
      assert.equal(card.querySelector('.recording-key span').textContent,model.model);
      assert.equal(card.querySelector('.recording-key small').textContent,run.score.toFixed(2)+' / 100');
    }
    last=bar;
  }
  pointer(last,'pointerout');
  assert.equal(h.$('.recording-bar.is-highlighted, .replay-cards.is-comparing'),null);
  for (const key of h.w.document.querySelectorAll('.recording-key')) {
    assert.equal(key.querySelector('span').textContent,'Outcome Score');
    assert.equal(key.querySelector('small').textContent,'0–100');
  }
  assert.deepEqual(h.requests,['cases/manifest.json']);
  assert.deepEqual(h.errors,[]);
});

test('each bar starts its own archived run and returns keyboard focus on close',async t=>{
  const h=await harness();
  t.after(h.close);
  for(const c of manifest.cases)for(const run of c.runs){
    const selector=`[data-recorded-case="${c.id}"] [data-recording="${run.model_id}"]`;
    await h.click(selector);
    assert.equal(h.w.location.hash,`#replay/${c.id}/${run.model_id}/trajectory/1`);
    assert.equal(h.$('#replay-models [aria-pressed="true"]').dataset.modelRun,run.model_id);
    assert.equal(h.$('#replay-playback-status').textContent,'Playing');
    await h.click('#replay-close');
    assert.equal(h.w.document.activeElement,h.$(selector));
    assert.equal(h.timers.size,0);
  }
  assert.deepEqual(h.errors,[]);
});

test('the last event in every recording links to its own archived grading notes',async()=>{
  const h=await harness();
  try{
    for(const c of manifest.cases){
      await h.click('[data-open-replay='+c.id+']');
      for(const r of c.runs){
        await h.click('[data-model-run="'+r.model_id+'"]');
        await h.click('#replay-tab-trajectory');
        await h.change('#replay-scrubber',String(r.stats.events-1),'input');
        assert.equal(h.$('.replay-completion strong').textContent,r.score.toFixed(2)+' / 100');
        assert.ok(h.$('.replay-completion button').textContent.includes(String(r.failure_count)+' unmet'));
        await h.click('.replay-completion button');
        assert.equal(h.$('#replay-tab-results').getAttribute('aria-selected'),'true');
      }
      await h.click('#replay-close');
    }
    assert.deepEqual(h.errors,[]);
  }finally{h.close()}
});

// Translate the live report in place, preserving the dataset, controls and playback.
(() => {
  'use strict';
  const toggle = document.getElementById('language-toggle');
  const copy = window.PROFESSIONAL_ZH;
  if (!toggle || !copy) return;
  const zh = key => Object.hasOwn(copy, key) ? copy[key] : key;
  const domain = key => zh(key[0].toUpperCase() + key.slice(1));
  const measures = {score:'得分', pass:'通过率', delay:'耗时', cost:'成本'};
  const tour = {'Auto highlight':'自动高亮', 'Your selection':'已选模型', Paused:'已暂停'};

  // Format the live numbers from the charts, including accessible descriptions.
  const formats = [
    [/^(\d+) agents · (\d+) tasks · (.+)$/, (n,t,d) => n+' 个智能体 · '+t+' 道题 · '+zh(d)],
    [/^(.+) · (Higher|Lower) is better$/, (m,dir) => zh(m)+(dir==='Higher'?' · 越高越好':' · 越低越好')],
    [/^Sort by (.+)$/, m => '按'+zh(m)+'排序'],
    [/^Compare (.+) with another agent$/, m => '将 '+m+' 与其他智能体对比'],
    [/^(.+) results, (\w+) (\w+) (ascending|descending)\.$/, (s,d,m,o) => zh(s)+'结果，按'+zh(d)+measures[m]+(o==='ascending'?'升序':'降序')+'排列。'],
    [/^(\w+) (Professional Pass Rate|Outcome Score): (.+)$/, (d,m,v) => zh(d)+' · '+zh(m)+'，'+v],
    [/^(\w+) · (Outcome Score|Professional Pass Rate, percent|Minutes per task|USD per task)$/, (d,m) => zh(d)+' · '+zh(m)],
    [/^(\w+) · (\d+) tasks per agent\. The stronger result is highlighted\. Pass rate gaps are in percentage points\.$/, (d,n) => zh(d)+' · 每个智能体完成 '+n+' 道题。较优结果已突出显示，通过率差距以百分点计。'],
    [/^Gap (.+)$/, gap => '相差 '+gap.replace(' pp',' 个百分点').replace(' min',' 分钟')],
    [/^([\d.]+) min$/, n => n+' 分钟'],
    [/^of (\d+) (tasks|runs) passed$/, (n,t) => (t==='runs'?' 次通过，共 ':' 道通过，共 ')+n+(t==='runs'?' 次':' 道')],
    [/^(\d+) tasks per agent$/, n => '每个智能体 '+n+' 道题'],
    [/^(\d+) matched pairs$/, n => n+' 对比较'],
    [/^(\d+) tasks · (\w+)$/, (n,d) => n+' 道题 · '+zh(d)],
    [/^(\w+): execution time and Outcome Score; circle area represents cost$/, d => zh(d)+' · 单题耗时与结果得分，气泡面积表示成本'],
    [/^(.+)\. Outcome Score ([\d.]+); cost ([\d.]+) US dollars; execution time ([\d.]+) minutes; Professional Pass ([\d.]+) percent\.$/, (m,s,c,t,p) => m+'，得分 '+s+'，成本 '+c+' 美元，耗时 '+t+' 分钟，专业通过率 '+p+'%。'],
    [/^(.+) · ([\d.]+) pts (ahead of|behind) (.+)$/, (m,n,k,peer) => m+' · 比 '+peer+(k==='ahead of'?' 高 ':' 低 ')+n+' 分'],
    [/^(Paused|Your selection|Auto highlight) · (.+)$/, (s,n) => tour[s]+' · '+n],
    [/^(\d+) of (\d+) runs \((.+)\) went from fail to pass\. None went from pass to fail\.$/, (a,b,p) => b+' 次运行中有 '+a+' 次（'+p+'）从未通过变为通过。原先通过的仍全部通过。'],
    [/^(\w+) · (.+) · Unified ([\d.]+) → (\w+) ([\d.]+) \((.+) points\)$/, (d,m,u,k,v,g) => zh(d)+' · '+m+' · 独立完成 '+u+' → '+zh(k)+'辅助 '+v+'（'+g+' 分）'],
    [/^([^.]+\.) (.+) gained the most in (\w+), rising from ([\d.]+) to ([\d.]+)\.$/, (s,m,d,a,b) => zh(s)+domain(d)+'领域提升最大的是 '+m+'，从 '+a+' 分升至 '+b+' 分。'],
    [/^(\w+) · (\w+) leads with ([\d.]+%) of primary diagnoses$/, (d,k,p) => zh(d)+' · '+(k==='Close'?'核验与交付':zh(k))+'问题占比最高（'+p+'）'],

    // Replay interface only. Evidence, submissions and recorded messages stay verbatim.
    [/^(Finance|Legal|Healthcare) \/ (.+)$/, (d,id) => zh(d)+' / '+id],
    [/^(\w+) · Task (.+) · Unified$/, (d,id) => zh(d)+' · 任务 '+id+' · 独立完成'],
    [/^Replay (.+) on (.+), score (.+) out of 100$/, (m,t,v) => '回放 '+m+' 的「'+zh(t)+'」，得分 '+v+'，满分 100 分'],
    [/^Start (.+) replay$/, t => '开始回放「'+zh(t)+'」'],
    [/^(\d+) recorded runs$/, n => n+' 条运行记录'],
    [/^Scores (.+)$/, s => '得分 '+s],
    [/^Opening (.+)…$/, m => '正在打开 '+m+'…'],
    [/^(.+) loaded$/, m => '已加载 '+m],
    [/^Could not load recorded data \((\d+)\)\.$/, code => '无法加载回放数据（'+code+'）。'],
    [/^([\d,]+) recorded events · (.+)$/, (n,v) => n+' 条事件 · '+v],
    [/^([\d,]+) events$/, n => n+' 条事件'],
    [/^([\d,]+ \/ [\d,]+) events$/, n => '事件 '+n],
    [/^All sessions (.+)$/, n => '全部会话 '+n],
    [/^(main|(?:sub)?agent-\d+) · (system|user|assistant|tool)$/, (s,r) => zh(s)+' · '+zh(r)],
    [/^main (\([\d,]+\))$/, count => '主会话 '+count],
    [/^EVENT (.+)$/, v => '事件 '+v],
    [/^([\d,]+) characters · expand full text$/, n => n+' 字符 · 展开全文'],
    [/^Source: (.+)$/, s => '来源 · '+s],
    [/^(Tool call|Tool result) · (.+)$/, (s,f) => zh(s)+' · '+f],
    [/^(\d+) unmet \/ triggered criteria$/, n => n+' 项未达标或已触发'],
    [/^R(\d+) · (Unmet|Triggered) · Grading note$/, (id,s) => 'R'+id+' · '+zh(s)+' · 评分说明'],
    [/^Review grading · (\d+) unmet or triggered →$/, n => '查看评分 · '+n+' 项未达标或已触发 →'],
    [/^(.+) · rubric verdicts$/, m => m+' · 逐项评分'],
    [/^Unmet \/ triggered (.+)$/, n => '未达标或已触发 '+n],
    [/^All criteria (.+)$/, n => '全部评分项 '+n],
    [/^Weight (.+)$/, n => '权重 '+n],
    [/^The recorded Outcome Score is ([\d.]+)\. The trajectory remains available, including work performed before the run ended\.$/, n => '归档得分为 '+n+'，仍可查看本次运行结束前的执行轨迹。']
  ];

  function translate(raw) {
    const key = raw.trim().replace(/\s+/g,' ');
    if (!/[a-z]/i.test(key)) return raw;
    let result = zh(key);
    if (result===key) {
      for (const [pattern,format] of formats) {
        const match = key.match(pattern);
        if (match) { result = format(...match.slice(1)); break; }
      }
    }
    return result===key ? raw : raw.replace(raw.trim(), () => result);
  }

  const attributes = ['aria-label','title','alt','placeholder','data-name'];
  const skip = 'script, style, noscript, pre, code, [translate="no"], #workflow-canvas, #build-diagram, .kac-art *, .replay-event-preview, .replay-rubric summary > span, .replay-rubric p[lang]';
  const originals = new WeakMap();
  let chinese = false;

  // An updated chart may replace a text node or reuse a button with a new label.
  // Remember the latest English source per live node, never a stale HTML snapshot.
  function localize(node, attr) {
    const value = attr ? node.getAttribute(attr) : node.data;
    if (value == null) return;
    const saved = originals.get(node) || {};
    const pair = saved[attr];
    if (pair && chinese && value===pair.translation) return;
    let next = value;
    if (chinese) {
      next = translate(value);
      if (node.parentElement?.matches('.rankings thead .long-unit')) next = next.trim();
      if (next!==value) {
        saved[attr] = {source:value, translation:next};
        originals.set(node,saved);
      } else delete saved[attr];
    } else if (pair) {
      if (value===pair.translation) next = pair.source;
      delete saved[attr];
    }
    if (next!==value) {
      if (attr) node.setAttribute(attr,next);
      else node.data = next;
    }
  }

  function visit(node) {
    if (node.nodeType===Node.TEXT_NODE) {
      if (node.parentElement?.matches('.replay-block summary')) return;
      localize(node);
    } else if (node.nodeType===Node.ELEMENT_NODE && !node.matches(skip)) {
      for (const name of attributes) if (node.hasAttribute(name)) localize(node,name);
      if (node.matches('svg:not(#bubble-chart, #diagnosis-scenes)')) return;
      for (const child of node.childNodes) visit(child);
    }
  }

  // Only watch newly rendered content in Chinese. Ignore all animation styles.
  const observe = () => observer.observe(document.body, {
    subtree:true, childList:true, attributes:true, attributeFilter:attributes
  });
  const observer = new MutationObserver(records => {
    observer.disconnect();
    for (const {target,attributeName,addedNodes} of records) {
      if (!target.isConnected || target.closest(skip)) continue;
      if (attributeName) localize(target,attributeName);
      else for (const node of addedNodes) visit(node);
    }
    observe();
  });

  const storageKey = 'professionalbench.language';
  function setLanguage(lang) {
    observer.disconnect();
    chinese = lang==='zh';
    document.documentElement.lang = chinese ? 'zh-CN' : 'en';
    toggle.lang = chinese ? 'en' : 'zh-CN';
    toggle.setAttribute('aria-label', chinese ? 'Switch to English' : '切换到中文');
    toggle.querySelector('span').textContent = chinese ? 'EN' : '中文';
    if (chinese || !toggle.hidden) {
      localize(document.querySelector('meta[name="description"]'),'content');
      visit(document.body);
    }
    if (chinese) observe();
    toggle.hidden = false;
  }

  toggle.addEventListener('click', () => {
    const lang = chinese ? 'en' : 'zh';
    const chapters = [...document.querySelectorAll('main section[id], #scores, #briefs, #judgment, #failure-plot, #diagnosis-guide')];
    const anchor = chapters.filter(el => el.offsetHeight && el.getBoundingClientRect().top <= 112).at(-1);
    const before = anchor?.getBoundingClientRect().top;
    setLanguage(lang);
    if (anchor) {
      const delta = anchor.getBoundingClientRect().top - before;
      if (delta) window.scrollBy({top:delta,behavior:'instant'});
    }
    try { localStorage.setItem(storageKey, lang); } catch {}
    const url = new URL(location.href);
    url.searchParams.set('lang',lang);
    history.replaceState(history.state,'',url);
  });

  let initial = new URLSearchParams(location.search).get('lang');
  if (!['en','zh'].includes(initial)) {
    try { initial = localStorage.getItem(storageKey); } catch {}
  }
  setLanguage(initial);
})();

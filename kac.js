/* A single clock drives the robots, their tools and the two document transfers.
   Robot poses use a 340 × 180 viewBox. The overlay uses the grid's CSS pixels. */
(() => {
  'use strict';
  const grid = document.getElementById('kac-sequence');
  const cards = [...grid.querySelectorAll('[data-kac]')];
  const toolbar = document.querySelector('.kac-toolbar');
  const button = toolbar.querySelector('.kac-toggle');
  const status = toolbar.querySelector('.kac-status');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const transfers = [3.5,9.7];
  const flightTime = 2.7;
  const starts = [0,...transfers.map(start=>start+flightTime)];
  const duration = 18.8;
  const ink = '#143456';
  const descriptions = {
    know: 'The first robot rejects the original $1,200 record and passes the corrected $1,500 record to the second robot.',
    act: 'The second robot updates the entry to $1,500, recalculates the total as $1,700 and passes the revised return to the third robot.',
    close: 'The third robot checks the new entry against the corrected source and stamps the review as verified.'
  };
  const line = (d, color, weight) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${weight}"/>`;
  const text = (x,y,word,size=16,weight=610,color=ink,align='start') =>
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${align}">${word}</text>`;
  const check = (name,x,y) => `<g transform="translate(${x} ${y})">
    <circle r="10" fill="#e6f9f3" stroke="#95d9c9" stroke-width="1.2"/>
    <path data-part="${name}" pathLength="1" d="M-5 0l3.5 3.5 6.7-7.4" fill="none" stroke="#00826f" stroke-width="2.7" stroke-dasharray="1"/>
  </g>`;
  const glint = (x,y,size) => `<path transform="translate(${x} ${y}) scale(${size})" d="M0-10Q1-1 9 0Q1 1 0 10Q-1 1-9 0Q-1-1 0-10" fill="var(--shade)"/>`;

  function setting(id) {
    return `<defs>
      <linearGradient id="${id}-shell" x1=".25" x2=".6" y2="1">
        <stop stop-color="#fff"/><stop offset=".63" stop-color="#f4faff"/><stop offset="1" stop-color="#b8cfe6"/>
      </linearGradient>
      <linearGradient id="${id}-visor" x2=".45" y2=".95">
        <stop stop-color="#31567b"/><stop offset=".55" stop-color="#102e52"/><stop offset="1" stop-color="#081c3b"/>
      </linearGradient>
      <linearGradient id="${id}-trim" x1=".2" x2=".8" y2="1">
        <stop stop-color="var(--light)"/><stop offset=".6" stop-color="var(--shade)"/><stop offset="1" stop-color="var(--kac)"/>
      </linearGradient>
      <radialGradient id="${id}-shadow">
        <stop stop-color="currentColor" stop-opacity=".28"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="79" cy="95" r="71" fill="var(--light)" opacity=".16"/>
    <circle cx="79" cy="95" r="65" fill="none" stroke="#fff" stroke-width="1.5" opacity=".88"/>
    <ellipse data-part="shadow" cx="73" cy="166" rx="58" ry="9" fill="url(#${id}-shadow)"/>
    <g data-part="stars">${glint(21,43,.9)}${glint(132,28,.71)}${glint(14,110,.55)}</g>`;
  }

  function arm(side) {
    return `<g data-part="${side}-arm">
      <path fill="none" stroke="${ink}" stroke-width="17"/>
      <path fill="none" stroke="#dfedfa" stroke-width="12"/>
      <g><circle r="8.8" stroke="${ink}" stroke-width="2.1" fill="#fff"/><circle r="4.4" fill="var(--shade)"/></g>
    </g>`;
  }

  function robot(id) {
    const trim = `url(#${id}-trim)`, shell = `url(#${id}-shell)`;
    return `${arm('far')}
      <g data-part="torso" stroke="${ink}" stroke-width="2.4">
        <rect x="52" y="132" width="39" height="19" rx="9" fill="${trim}"/>
        <path d="M55 95Q38 102 42 121L46 137Q54 150 75 147Q96 146 100 129L103 113Q103 98 88 95Z" fill="${shell}"/>
        <path d="M50 116Q48 134 57 139" fill="none" stroke="#acc4de" stroke-width="2"/>
        <rect x="63" y="113" width="24" height="21" rx="7" fill="${trim}" stroke="none"/>
        <path transform="translate(67 116) scale(.052)" d="M82 304L4 252V129H79V191H155V129H230V67H305V252ZM155 129H79V67H155ZM230 67H155V5H230Z" stroke="none" fill="white"/>
      </g>
      ${arm('near')}
      <g data-part="head">
        <g data-part="antenna">
          ${line('M65 40L59 18',ink,3)}
          <circle data-part="signal" cx="59" cy="17" r="12" fill="var(--light)"/>
          <circle cx="59" cy="17" r="6.3" fill="${trim}" stroke="${ink}" stroke-width="2.25"/>
          <circle cx="57" cy="15" r="1.9" fill="white"/>
        </g>
        <rect x="111" y="56" width="15" height="27" rx="7.5" stroke="${ink}" stroke-width="2.5" fill="${trim}"/>
        <path d="M21 68C21 40 42 30 70 30C102 30 120 43 121 66Q123 93 100 101C83 108 49 107 34 97Q21 89 21 68Z"
          stroke="${ink}" stroke-width="2.6" fill="${shell}"/>
        ${line('M37 49Q45 38 64 37','#fff',5)}
        <path d="M36 69Q37 47 59 46L95 46Q115 47 116 68Q117 91 97 94L60 94Q35 93 36 69Z"
          fill="url(#${id}-visor)" stroke="#0c2444" stroke-width="2.1"/>
        ${line('M44 60Q49 51 62 51H88','#4c7395',2.4)}
        <g data-part="gaze">
          <g data-part="eyes">
            <rect x="58" y="60" width="8.5" height="15" rx="4.25" fill="#95fff5"/>
            <rect x="93" y="60" width="8" height="15" rx="4" fill="#95fff5"/>
          </g>
          <path data-part="smile" d="M73 79Q80 86 87 79" fill="none" stroke="#b0fff8" stroke-width="2.8"/>
        </g>
        <rect x="13" y="56" width="20" height="29" rx="9.5" fill="${trim}" stroke="${ink}" stroke-width="2.5"/>
        ${line('M19 64V75','#fff',2.4)}
      </g>`;
  }

  function hand(side,typing) {
    return `<g data-part="${side}-hand" stroke="${ink}" stroke-width="2.1">
      <rect x="-10" y="-10" width="22" height="20" rx="9" fill="#f9fcff"/>
      ${typing ? [-7,0,7].map(x=>`<rect x="${x-3.5}" y="0" width="7" height="13" rx="3.5" fill="#eaf6ff" stroke-width="1.6"/>`).join('')
        : line('M3 -5Q0 -3 1 0L6 2M-4 5L1 6','#7b9abc',1.8)}
    </g>`;
  }

  function records() {
    return '<g id="kac-evidence">'+[0,1].map(i=>`<g transform="translate(0 ${i?94:23})">
      <rect x="159" y="4" width="168" height="61" rx="11" fill="#d3e7eb"/>
      <rect x="159" width="168" height="61" rx="11" fill="white" stroke="#a7bcd3" stroke-width="1.6"/>
      <rect data-part="choice-${i}" x="159" width="168" height="61" rx="11"
        fill="${i?'#ebfff8':'#fff6f1'}" stroke="${i?'#10aa90':'#e28769'}" stroke-width="2.3"/>
      <path d="M169 16h15l8 8v22h-23z" stroke="#467996" stroke-width="1.7" fill="#fff"/>
      ${line('M184 16v9h8M174 31h12M174 36h10','#4989a4',1.65)}
      ${text(207,24,i?'Corrected':'Original',15.5,580,'#425d76')}
      ${text(207,47,i?'$1,500':'$1,200',20,715)}
      ${i ? check('chosen',307,31) : `<g data-part="reject">
        <circle cx="307" cy="31" r="10.4" fill="#ffebe1" stroke="#f4b7a6"/>
        ${line('M303 27l8 8m0-8-8 8','#c14b29',2.6)}
        ${line('M204 40h72','#ca5f39',2)}
      </g>`}
    </g>`).join('')+'</g>';
  }

  function magnifier() {
    return `<clipPath id="kac-lens"><circle r="22"/></clipPath>
    <g data-part="lens">
      ${line('M-16 15L-47 38',ink,13)}
      ${line('M-16 15L-47 38','var(--shade)',8)}
      <g clip-path="url(#kac-lens)">
        <circle r="22" fill="white"/>
        <use data-part="zoom" href="#kac-evidence"/>
      </g>
      <circle r="24.5" fill="#a5f9f8" fill-opacity=".24" stroke="${ink}" stroke-width="7"/>
      <circle r="24.5" fill="none" stroke="#53dcd2" stroke-width="3"/>
      ${line('M-16 -5Q-13 -14 -4 -16','#fff',4)}
      ${line('M14 9L10 13','#fff',2.6)}
    </g>`;
  }

  function taxReturn() {
    return `<g>
      <rect x="158" y="21" width="170" height="143" rx="13" fill="#cadcf3"/>
      <rect x="158" y="16" width="170" height="143" rx="13" fill="white" stroke="#89a7d1" stroke-width="1.8"/>
      <path d="M158 51V29Q158 16 171 16H315Q328 16 328 29V51Z" fill="#365eae"/>
      ${line('M173 28h15v12h-15zM173 32h15m-10 0v8','#eefaff',1.6)}
      ${text(197,40,'Tax return',17,650,'white')}
      <rect data-part="edit" x="166" y="56" width="154" height="31" rx="6" fill="#eef6ff" stroke="#5797f6" stroke-width="1.6"/>
      ${text(174,77,'Entry',16,550,'#455e7c')}
      <g data-part="entry">${text(311,78,'$1,200',18,690,ink,'end')}</g>
      ${text(174,107,'Other',16,550,'#455e7c')}
      ${text(311,107,'$200',18,610,ink,'end')}
      ${line('M171 118H315','#cddcee',1.5)}
      <rect data-part="sum" x="164" y="123" width="158" height="30" rx="7" fill="#d9ecff"/>
      ${text(174,144,'Total',17,650,'currentColor')}
      <g data-part="total">${text(311,145,'$1,400',19,750,'currentColor','end')}</g>
      <path data-part="cursor" d="M314 63v17" stroke-width="2.2" stroke="currentColor"/>
      <path data-part="delete" d="M251 71h62" stroke="#cf5831" stroke-width="2.4" pathLength="1" stroke-dasharray="1"/>
    </g>`;
  }

  function keyboard() {
    const key = i => {
      const x = i%9, y = Math.floor(i/9);
      return `<rect x="${25+x*13.7-y*2.4}" y="${136+y*8.3}" width="11.1" height="6.2" rx="2" fill="${i===17?'var(--light)':'#f2f8ff'}"/>`;
    };
    return `<path d="M21 136H146L151 160V164Q151 168 146 168H15Q10 168 11 162Z" fill="#99b9df" stroke="${ink}" stroke-width="2"/>
      <path d="M24 132H140Q144 132 145 136L150 156Q151 163 145 163H17Q11 163 13 157L19 137Q20 132 24 132Z" fill="#344f75" stroke="${ink}" stroke-width="2"/>
      ${Array.from({length:18},(_,i)=>key(i)).join('')}
      <rect x="46" y="153" width="68" height="6" rx="2" fill="#c3dbf9"/>
      ${[18,19,25,26].map(key).join('')}
      <g data-part="keys">${line('M50 121l-3-6m11 6 3-5M116 120l-1-6m8 7 4-5','var(--shade)',2.3)}</g>`;
  }

  function checklist() {
    return `<g>
      <rect x="155" y="18" width="173" height="148" rx="14" stroke="#644a95" stroke-width="1.8" fill="#c8b6ee"/>
      <rect x="161" y="24" width="161" height="136" rx="9" fill="white"/>
      <path d="M209 31V21Q209 16 215 16H231C233 4 251 4 253 16H268Q274 16 274 22V31Z"
        fill="url(#kac-close-trim)" stroke="#523b85" stroke-width="2"/>
      <circle cx="242" cy="17" r="3" fill="#fbfaff"/>
      ${[0,1].map(i=>`<g transform="translate(0 ${i*33})">
        ${check('match-'+i,178,55)}
        ${text(194,61,i?'Entry':'Source',15,560,'#495574')}
        <g data-part="pending-${i}">${line('M270 56h38','#d4cde6',3)}</g>
        <g data-part="amount-${i}">${text(312,61,'$1,500',17,700,ink,'end')}</g>
      </g>`).join('')}
      <g data-part="scan">
        <rect x="165" width="153" height="15" rx="4" fill="var(--light)" opacity=".38"/>
        ${line('M166 15H317','var(--shade)',2)}
      </g>
      ${line('M171 108H312','#d9d3ee',1.5)}
      <g transform="rotate(-4 243 133)">
        <g data-part="seal">
          <rect x="181" y="117" width="122" height="33" rx="5" fill="#f6f3ff" stroke="currentColor" stroke-width="2.4"/>
          ${line('M192 134l6 5 10-12','currentColor',3)}
          ${text(216,140,'Verified',19,730,'currentColor')}
        </g>
      </g>
    </g>`;
  }

  function stamp() {
    return `<g data-part="stamp" stroke="${ink}" stroke-width="2.1">
      <path d="M-7-15L-10-30Q-21-47 0-49Q21-47 10-30L7-15Z" fill="url(#kac-close-trim)"/>
      ${line('M-8-39q1-4 6-4','white',2.6)}
      <rect x="-25" y="-9" width="50" height="9" rx="3" fill="#423263"/>
      <path d="M-26-6V-12Q-26-19-18-19H18Q26-19 26-12V-6Z" fill="#d9c6ff"/>
    </g>`;
  }

  function illustration(kind) {
    const id = 'kac-'+kind;
    const documents = {know:records, act:taxReturn, close:checklist};
    const tools = {know:magnifier, act:keyboard, close:stamp};
    return `<svg class="kac-art" id="${id}" viewBox="0 0 340 180" role="img" aria-label="${descriptions[kind]}"
      stroke-linecap="round" stroke-linejoin="round">
      ${setting(id)}${documents[kind]()}${robot(id)}${tools[kind]()}
      ${hand('far',kind==='act')}${hand('near',kind==='act')}
      <g data-part="flash">${glint(131,47,.86)}${glint(119,35,.54)}${glint(137,64,.42)}</g>
    </svg>`;
  }

  const ease = (t,a,b) => {
    const f = Math.max(0, Math.min(1, (t-a)/(b-a)));
    return f*f*(3-2*f);
  };
  const pulse = (t,a,b) => Math.sin(Math.PI * ease(t,a,b));
  const move = (x,y) => `translate(${x} ${y})`;
  const mix = (from,to,u) => from+(to-from)*u;
  const opacity = (part,amount) => { part.style.opacity = amount; };
  const pose = (part,value) => part.setAttribute('transform',value);
  const draw = (part,amount) => part.setAttribute('stroke-dashoffset',1-amount);

  // Solve the elbow from the moving tool grip. The forearms fold outward.
  function reach(parts,side,x,y,angle,lift,lean=0) {
    const near = side==='near';
    const sx = (near?95:46)+lean, sy = 112+lift;
    const dx = x-sx, dy = y-sy, length = Math.hypot(dx,dy);
    const bend = Math.sqrt(Math.max(0, 27*27-length*length/4));
    const elbowX = (x+sx)/2-dy/length*bend, elbowY = (y+sy)/2+dx/length*bend;
    const [joint,cover,pin] = parts[side+'-arm'].children;
    const d = `M${sx} ${sy}L${elbowX} ${elbowY} ${x} ${y}`;
    joint.setAttribute('d',d);
    cover.setAttribute('d',d);
    pose(pin,move(elbowX,elbowY));
    pose(parts[side+'-hand'],move(x,y)+`rotate(${angle})`);
  }

  function inspect(p,t,rest,lift,{give,flick}) {
    const up = ease(t,.1,1), down = ease(t,1.85,2.84), back = 1-rest;
    const x = 148 + 25*(up-back) + 3*pulse(t,1,1.8) + 3*pulse(t,2.84,3.66) - 10*pulse(t,1.85,2.84);
    const y = 87 - 34*up + 69*down - 35*back + lift*.65;
    pose(p.lens,move(x,y)+`scale(${1-.35*give})`);
    opacity(p.lens,1-ease(give,0,.55));
    pose(p.zoom,'scale(1.3)'+move(-x,-y));
    const lean = 5*(up-back)+9*give;
    reach(p,'near',mix(x-40,166,give)+14*flick,mix(y+32,129,give)-21*flick,-14-16*give-17*flick,lift,lean);
    const original = ease(t,1.05,1.58)*rest;
    opacity(p['choice-0'],original);
    opacity(p.reject,original);
    opacity(p['choice-1'],ease(t,2.72,3.16)*rest);
    draw(p.chosen,ease(t,2.93,3.36)*rest);
    return {look:(y-88)/13,lean,done:3.36};
  }

  function edit(p,t,rest,lift,{give,take,flick}) {
    const type = ease(t,.36,.72)-ease(t,3.1,3.44);
    const tap = phase=>type*(1+Math.sin(16*t+phase))*.5;
    const far = tap(0), near = tap(Math.PI);
    const lean = 12*give-6*take;
    reach(p,'far',mix(50+type*10*Math.sin(6*t),4,take),mix(125+far*7+lift*.45,111,take),-12+106*take,lift,lean);
    reach(p,'near',mix(112+type*11*Math.cos(5*t),166,give)+14*flick,mix(125+near*7+lift*.45,129,give)-21*flick,9-110*give-17*flick,lift,lean);
    opacity(p.keys,type*(.34+Math.abs(far-near)*.65));
    opacity(p.edit,ease(t,.22,.62)-ease(t,2.54,2.94));
    opacity(p.cursor,(t>.53 && t<2.7 && t%.45<.3)?1:0);
    draw(p.delete,ease(t,.72,1.08));
    opacity(p.delete,1-ease(t,1.26,1.4));
    const digits = Math.floor(Math.max(0,(t-1.47)*6));
    const entry = t<1.38 || rest<.5 ? '$1,200' : '$1,500'.slice(0,digits);
    const total = t<3.06 || rest<.5 ? '$1,400' : '$1,700';
    if (p.entry.textContent!==entry) p.entry.firstElementChild.textContent = entry;
    if (p.total.textContent!==total) p.total.firstElementChild.textContent = total;
    opacity(p.entry,1-pulse(t,1.14,1.62)-pulse(rest,0,1));
    opacity(p.total,1-pulse(t,2.82,3.3)-pulse(rest,0,1));
    opacity(p.sum,ease(t,2.83,3.37)*rest);
    return {look:3*type+.65*near,lean,done:3.36};
  }

  function verify(p,t,rest,lift) {
    // The source and revised return arrive together. Check them in order.
    for (const i of [0,1]) {
      const start = i ? .18 : 0;
      const received = ease(t,start,start+.32)*rest;
      opacity(p['pending-'+i],1-received);
      opacity(p['amount-'+i],received);
    }
    const scan = ease(t,.45,2.08);
    opacity(p.scan,ease(t,.35,.58)-ease(t,1.9,2.2));
    pose(p.scan,move(0,20+66*scan));
    draw(p['match-0'],ease(t,.74,1.1)*rest);
    draw(p['match-1'],ease(t,1.62,2.05)*rest);
    // Lift the stamp, press the paper, then lift away from the impression.
    const extend = ease(t,2.18,2.97) - ease(t,3.5,4.16);
    const press = ease(t,2.97,3.21) - ease(t,3.33,3.61);
    const x = 135+62*extend;
    const y = 148 - 27*extend + 23*press + lift*(1-extend);
    const angle = -12+8*extend;
    pose(p.stamp,move(x,y)+`rotate(${angle})`);
    const lean = 10*extend;
    reach(p,'near',x-20+3*extend,y-24,angle,lift,lean);
    opacity(p.seal,ease(t,3.17,3.27)*rest);
    return {look:-1+2*scan+1.8*extend,lean,done:3.83};
  }

  const actions = {know:inspect,act:edit,close:verify};
  function paintRobot({parts:p,kind,index},seconds) {
    const t = seconds-starts[index];
    const rest = 1-ease(seconds,duration-.65,duration);
    const phase = seconds*2*Math.PI/duration;
    const lift = 2.45*Math.sin(phase*5+index*1.8);
    const send = seconds-(transfers[index]??duration);
    const give = ease(send,0,.47)-ease(send,.87,1.53);
    const flick = pulse(send,.47,1);
    const take = index===0 ? 0 : ease(t,-1.91,-1.1)-ease(t,-.78,-.23);
    const {look,lean=0,done} = actions[kind](p,t,rest,lift,{give,take,flick});
    const nod = pulse(t,done,done+.53)+.72*pulse(t,-1.14,-.69);
    if (kind!=='act') reach(p,'far',mix(43+lean*.6,4,take),mix(137+lift,111,take),-24+54*take,lift,lean);
    pose(p.torso,move(lean,lift));
    // Both robots follow the paper in flight. The recipient dips on catching it.
    const turn = mix(look*1.85, -7, take)-give*3+nod*3;
    pose(p.head,move(lean*1.3-4*take,lift+nod*3)+`rotate(${turn} 69 92)`);
    pose(p.antenna,`rotate(${lift*1.65+nod*9+give*7-take*8} 65 40)`);
    pose(p.gaze,move(3-nod*2-10*take+3*give,look-2.5*give-take));
    const blink = pulse((seconds+index*.7)%3.14,1.32,1.55);
    pose(p.eyes,`translate(0 67) scale(1 ${1-.9*blink}) translate(0 -67)`);
    pose(p.smile,`translate(80 79) scale(${1+.28*nod} ${1-.38*pulse(t,.3,3.1)}) translate(-80 -79)`);
    opacity(p.flash,pulse(t,done-.15,done+1.12));
    opacity(p.stars,.43+.21*Math.sin(phase*6+index));
    opacity(p.signal,.23+.12*Math.sin(phase*8+index)+.43*nod);
    opacity(p.shadow,.79+lift*.065);
  }

  // The revised return carries a copy of the green source sheet behind it.
  function packet(revised) {
    const color = revised?'#315eb9':'#087f71';
    return `<g data-file="${revised?'return':'source'}" fill="white" stroke-linejoin="round" stroke-linecap="round" opacity="0">
      <g fill="${color}">${Array.from({length:9},(_,i)=>`<circle r="${1+i*.36}" opacity="${.08+i*.064}"/>`).join('')}</g>
      <g class="kac-paper">
        ${revised ? '<rect x="-31" y="-34" width="53" height="65" rx="5" transform="rotate(-10)" fill="#d2fff0" stroke="#0b9e8d" stroke-width="2"/>' : ''}
        <path d="M-20 -32H11L26 -17V27Q26 33 20 33H-20Q-26 33-26 27V-26Q-26-32-20-32Z" stroke="${color}" stroke-width="2.5"/>
        <path d="M11 -32V-17H26Z" fill="${color}" fill-opacity=".22" stroke="${color}" stroke-width="2"/>
        ${line('M-17 -20H2M-17 -12H4',color,2.8)}
        ${revised ? `<rect x="-16" y="-5" width="32" height="21" fill="#edf4ff" stroke="${color}" stroke-width="1.8"/>
          ${line('M-16 2H16M-16 9H16M-3 -5V16',color,1.4)}` : text(0,6,'$1,500',13,730,color,'middle')}
        ${line('M-16 22H5',color,2.5)}
        <circle cx="19" cy="24" r="12" fill="#0f9e82" stroke="#fff" stroke-width="2"/>
        ${line('M13.5 24l4 4 7-8','white',2.7)}
      </g>
    </g>`;
  }
  const scenes = cards.map((card,index)=>{
    const kind = card.dataset.kac;
    card.insertAdjacentHTML('afterbegin',illustration(kind));
    const art = card.querySelector('.kac-art');
    const parts = Object.fromEntries([...art.querySelectorAll('[data-part]')].map(el=>[el.dataset.part,el]));
    return {kind,index,art,parts};
  });
  grid.insertAdjacentHTML('beforeend',`<svg class="kac-handoff" aria-hidden="true">${packet(false)}${packet(true)}</svg>`);
  const overlay = grid.querySelector('.kac-handoff');
  const packets = [...overlay.children];
  toolbar.hidden = false;

  // Read layout only on resize. Animated positions stay relative to the art
  // even when the three columns reflow into a vertical sequence.
  let stations;
  function measure() {
    const bounds = overlay.getBoundingClientRect();
    stations = scenes.map(({art})=>{
      const box = art.getBoundingClientRect();
      const scale = box.width/340;
      return {
        scale,
        point:(x,y)=>[box.left-bounds.left+x*scale,box.top-bounds.top+y*scale]
      };
    });
  }

  function passFile(index,seconds) {
    const group = packets[index], t = seconds-transfers[index];
    if (t<0 || t>=flightTime) {
      opacity(group,0);
      return;
    }
    const source = stations[index], target = stations[index+1];
    const scale = source.scale;
    const origin = source.point(241,index?88:124);
    const from = source.point(196,96), to = target.point(-7,81);
    const dock = target.point(197,index?69:71);
    const stacked = to[1]>from[1]+60*scale;
    // Lift from the record, arc across to the open hand, then slide under
    // the recipient's face and settle on the field it needs to work on.
    function position(at) {
      const lift = ease(at,0,.47), flight = ease(at,.47,1.62), file = ease(at,1.9,flightTime);
      // In a column, cross the gap first and descend beside the next robot.
      const along = stacked ? 1-(1-flight)**2 : flight;
      const arc = stacked ? 0 : 77*Math.sin(flight*Math.PI);
      const x = mix(mix(mix(origin[0],from[0],lift),to[0],along),dock[0],file);
      const y = mix(mix(mix(origin[1],from[1],lift),to[1],flight),dock[1],file);
      return [x,y+scale*(Math.sin(file*Math.PI)*62-arc)];
    }
    const [x,y] = position(t);
    const lift = ease(t,0,.47), file = ease(t,1.9,flightTime);
    const angle = -9*lift + 22*pulse(t,.47,1.72)+9*file;
    const size = scale*(.52+.48*lift-.14*ease(t,1.25,1.62)-.59*file);
    opacity(group,ease(t,0,.2)-ease(t,2.43,flightTime));
    pose(group.lastElementChild,move(x,y)+`rotate(${angle}) scale(${size})`);
    const trail = group.firstElementChild;
    opacity(trail,pulse(t,.47,1.62)+pulse(t,1.9,flightTime));
    [...trail.children].forEach((dot,i)=>{
      pose(dot,move(...position(t-(10-i)*.034))+`scale(${scale})`);
    });
  }

  const cues = [
    [0, 'Know', 'Comparing records',0],
    [transfers[0], 'Know → Act', 'Corrected record',0],
    [starts[1], 'Act', 'Updating the return',1],
    [transfers[1], 'Act → Close', 'Revised tax return',1],
    [starts[2], 'Close', 'Checking the figures',2],
    [starts[2]+3.3, 'Close', 'Return verified',2]
  ];
  let currentCue;
  function paint(seconds) {
    for (const scene of scenes) paintRobot(scene,seconds);
    transfers.forEach((_,i)=>passFile(i,seconds));
    const cue = cues.findLast(([at])=>seconds>=at);
    if (currentCue===cue) return;
    currentCue = cue;
    status.querySelector('strong').textContent = cue[1];
    status.querySelector('span').textContent = cue[2];
    status.style.setProperty('--accent',['#087b71','#295bbb','#7150aa'][cue[3]]);
  }

  let frame, previous, seconds, running;
  let visible = !('IntersectionObserver' in window);
  function setRunning(value) {
    running = value;
    const verb = running?'Pause':'Play';
    button.setAttribute('aria-label',verb+' workflow animation');
    button.querySelector('span').textContent = verb;
    button.querySelector('path').setAttribute('d',running?'M5 4h5v16H5zM14 4h5v16h-5z':'M7 3l14 9-14 9z');
    schedule();
  }
  function tick(now) {
    frame = undefined;
    if (previous!==undefined) seconds+=Math.min(.1,(now-previous)/1000);
    previous = now;
    if (motion.matches && seconds>=duration-1) {
      seconds = duration-1;
      setRunning(false);
    }
    seconds %= duration;
    paint(seconds);
    schedule();
  }
  function schedule() {
    if (document.hidden || !visible || !running) {
      if (frame!==undefined) cancelAnimationFrame(frame);
      previous = frame = undefined;
    } else if (frame===undefined) frame = requestAnimationFrame(tick);
  }
  function reset() {
    seconds = motion.matches ? duration-1 : 0;
    paint(seconds);
    setRunning(!motion.matches);
  }
  button.addEventListener('click',()=>{
    if (!running && motion.matches && seconds>=duration-1) seconds = 0;
    setRunning(!running);
  });
  measure();
  reset();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry])=>{
      visible = entry.isIntersecting && entry.intersectionRatio>=.2;
      schedule();
    },{threshold:.2}).observe(grid);
  }
  function resize() {
    measure();
    paint(seconds);
  }
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(resize);
    observer.observe(grid);
    for (const {art} of scenes) observer.observe(art);
  } else window.addEventListener('resize',resize);
  motion.addEventListener('change',reset);
  document.addEventListener('visibilitychange',schedule);
})();

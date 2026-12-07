/* More scenes: the 42 C projects, the web practice sites, and the newer AI work.
   Uses C, svg(), dust() and rng() from art.js. */
const mono = (x,y,t,o={}) => `<text x="${x}" y="${y}" font-family="var(--f-mono)" font-size="${o.s||13}" fill="${o.c||C.w}"${o.a?` text-anchor="${o.a}"`:''}${o.w?` font-weight="${o.w}"`:''}${o.cls?` class="${o.cls}"`:''}${o.st?` style="${o.st}"`:''}>${t}</text>`;
const sans = (x,y,t,o={}) => `<text x="${x}" y="${y}" font-family="var(--f-body)" font-size="${o.s||13}" fill="${o.c||C.w}"${o.a?` text-anchor="${o.a}"`:''} font-weight="${o.w||600}"${o.cls?` class="${o.cls}"`:''}${o.st?` style="${o.st}"`:''}>${t}</text>`;
const win = (x,y,w,h,title,body='',o={}) => `<g transform="translate(${x} ${y})">
    <rect width="${w}" height="${h}" rx="12" fill="${o.bg||C.s2}" stroke="${C.s4}" stroke-width="2"/>
    <path d="M0 12 a12 12 0 0 1 12 -12 h${w-24} a12 12 0 0 1 12 12 v18 h-${w} z" fill="${C.s3}"/>
    <circle cx="16" cy="15" r="4" fill="${C.a}"/><circle cx="30" cy="15" r="4" fill="${C.t}"/><circle cx="44" cy="15" r="4" fill="${C.g}"/>
    ${o.url!==false?`<rect x="60" y="7" width="${Math.min(w-76, 260)}" height="16" rx="8" fill="${C.s1}"/>${mono(72,19,title,{s:10,c:C.g})}`:mono(w/2,19,title,{s:11,c:C.g,a:'middle'})}
    <g transform="translate(0 30)">${body}</g>
  </g>`;

/* ---------- Libft: a library of functions ---------- */
ART.libft = () => {
  const fns = ['ft_strlen','ft_memcpy','ft_split','ft_atoi','ft_strjoin','ft_itoa','ft_calloc','ft_substr','ft_strtrim','ft_memset','ft_strchr','ft_bzero','ft_lstnew','ft_lstadd_back','ft_lstmap','ft_lstclear'];
  const cats = i => i<12 ? (i%3===0? C.a : i%3===1? C.t : C.g) : C.t;
  let tiles = '';
  fns.forEach((f,i)=>{ const c = i%4, r = Math.floor(i/4), x = 222 + c*100, y = 64 + r*82;
    tiles += `<g class="pop" style="animation-delay:${(i*.06).toFixed(2)}s"><rect x="${x}" y="${y}" width="92" height="70" rx="10" fill="${C.s2}" stroke="${i===2?C.a:C.s4}" stroke-width="${i===2?2.5:1.5}"/>
      <rect x="${x}" y="${y}" width="5" height="70" rx="2" fill="${cats(i)}"/>
      ${mono(x+12,y+28,f.replace('ft_',''),{s:12.5,w:700})}${mono(x+12,y+48,'ft_',{s:10,c:C.g})}
      ${i>=12?mono(x+80,y+60,'t_list',{s:9,c:C.t,a:'end'}):''}</g>`; });
  const body = `
  <!-- header file -->
  <g transform="translate(36 64)">
    <path d="M0 0 h120 l30 30 v270 h-150 z" fill="${C.w}"/><path d="M120 0 v30 h30" fill="${C.g}"/>
    ${mono(16,58,'libft.h',{s:16,c:C.k,w:700})}
    ${[0,1,2,3,4,5,6,7,8].map(i=>`<rect x="16" y="${82+i*22}" width="${[110,90,118,70,104,96,84,112,60][i]}" height="8" rx="4" fill="${i%3===0?C.a:'#c9ced2'}"/>`).join('')}
  </g>
  ${tiles}
  <path d="M188 210 H214" stroke="${C.a}" stroke-width="3" stroke-dasharray="4 6" class="flow"/>
  ${sans(222,408,'string, memory and list functions, rebuilt from scratch',{s:12.5,c:C.g,w:500})}
  `;
  return svg('lf','Libft: a header file next to a grid of the C functions it holds, like strlen, memcpy and split', body);
};

/* ---------- ft_printf: a format string split into conversions ---------- */
ART.printf = () => {
  const parts = [['ft_printf("',C.w],['%s',C.a],[' scored ',C.w],['%d',C.t],['%%',C.g],[' in ',C.w],['%x',C.a],['\\n", ...)',C.w]];
  let x = 48, segs = ''; const mid = {};
  parts.forEach(([t,c])=>{ const w = t.length*9.6; segs += `<text x="${x}" y="98" font-family="var(--f-mono)" font-size="16" fill="${c}" font-weight="${c===C.w?400:700}">${t.replace(/</g,'&lt;')}</text>`; if(t[0]==='%') mid[t] = x + w/2; x += w; });
  const conv = [['%s','string','"zech"',C.a],['%d','int','100',C.t],['%%','percent','%',C.g],['%x','hex','2a',C.a]].map(c=>[...c, mid[c[0]]]);
  const body = `
  ${win(28,40,584,110,'main.c','',{url:false,bg:'#08090a'})}
  ${segs}
  ${conv.map(([k,label,val,c,cx],i)=>`
    <path d="M${cx} 108 C ${cx} 170, ${110+i*140} 160, ${110+i*140} 200" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="4 6" class="flow"/>
    <g transform="translate(${50+i*140} 200)">
      <rect width="120" height="92" rx="12" fill="${C.s2}" stroke="${c}" stroke-width="2"/>
      ${mono(60,32,k,{s:20,c,a:'middle',w:700})}${sans(60,56,label,{s:12,c:C.g,a:'middle'})}${mono(60,78,val,{s:14,a:'middle'})}
    </g>`).join('')}
  <path d="M320 300 V322" stroke="${C.g}" stroke-width="2"/>
  ${win(120,326,400,84,'stdout','',{url:false,bg:'#08090a'})}
  ${mono(140,390,'zech scored 100% in 2a',{s:17,c:C.t,cls:'line-in',st:'animation-delay:.6s'})}
  <rect x="368" y="376" width="9" height="17" fill="${C.t}" class="caret"/>
  `;
  return svg('pf','ft_printf: a format string whose conversions %s, %d, %% and %x each turn into text in the output', body);
};

/* ---------- get_next_line: a buffer walking through a file ---------- */
ART.gnl = () => {
  // a real run with BUFFER_SIZE 8: read() fills the buffer, the stash grows until it holds a \n, then one line comes out
  const lines = ['We buy things','we don\'t need,','with money','we don\'t have,','to impress people','we don\'t like.'];
  const text = lines.join('\n'), BS = 8, CW = 7.2, LY = 72, LH = 46;
  const esc = t => t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/'/g,'&#39;');
  const show = t => esc(t.replace(/\n/g,'\\n'));
  // char index -> [col, row]
  const at = []; { let r=0,c=0; for(const ch of text){ at.push([c,r]); if(ch==='\n'){ r++; c=0; } else c++; } }
  const ev = []; let pos = 0, stash = '', li = 0;
  while(li < lines.length){
    while(!stash.includes('\n') && pos <= text.length){
      const chunk = text.slice(pos, pos+BS); ev.push({k:'read', from:pos, chunk}); pos += BS; stash += chunk; ev[ev.length-1].stash = stash;
      if(!chunk.length) break;
    }
    const cut = stash.includes('\n') ? stash.indexOf('\n')+1 : stash.length;
    stash = stash.slice(cut); ev.push({k:'line', i:li++, stash});
  }
  const D = .85, HE = 2.4, T = ev.length*D + HE, kt = t => (t/T).toFixed(4);
  const vis = (from, to=T) => `<animate attributeName="opacity" dur="${T}s" repeatCount="indefinite" calcMode="discrete" values="0;1;0" keyTimes="0;${kt(from)};${kt(Math.min(to,T-.001))}"/>`;
  let hl = '', buf = '', st = '', out = '';
  ev.forEach((e,j) => {
    const t0 = j*D, t1 = (j+1)*D;
    if(e.k==='read'){
      // highlight the bytes this read() took from the file (a chunk can cross a line break)
      const seg = {};
      for(let c=e.from;c<e.from+e.chunk.length;c++){ const [col,row] = at[c]; const w = text[c]==='\n'? 2 : 1;
        if(!seg[row]) seg[row] = [col, col+w]; else seg[row][1] = col+w; }
      hl += `<g opacity="0">${Object.entries(seg).map(([row,[c0,c1]])=>`<rect x="${14+c0*CW}" y="${LY+row*LH-15}" width="${(c1-c0)*CW+8}" height="21" rx="5" fill="${C.t}" fill-opacity=".2" stroke="${C.t}" stroke-width="2"/>`).join('')}${vis(t0,t1)}</g>`;
      buf += `<g opacity="0">${[...Array(BS)].map((_,i)=>{ const ch = e.chunk[i];
          return `<rect x="${16+i*31}" y="38" width="27" height="30" rx="4" fill="${ch===undefined? C.s3 : ch==='\n'? C.a : C.t}" fill-opacity="${ch===undefined?1:.9}"/>`+
            (ch===undefined? '' : mono(16+i*31+13.5, 58, ch==='\n'?'\\n': ch===' '?'·':esc(ch), {s:12,c:C.k,a:'middle',w:700}));
        }).join('')}${mono(274,83,`returns ${e.chunk.length}${e.chunk.length?'':'  (end of file)'}`,{s:11,c:e.chunk.length?C.g:C.a,a:'end'})}${vis(t0,t1)}</g>`;
    }
    st += `<g opacity="0">${mono(16,46,`"${show(e.stash)}"`,{s:12})}${vis(t0,t1)}</g>`;
    if(e.k==='line') out += `<g opacity="0">${mono(16,50+e.i*21,`${e.i+1}  ${esc(lines[e.i])}`,{s:12,c:e.i===lines.length-1?C.t:C.w})}${vis(t0)}</g>`;
  });
  const body = `
  <g transform="translate(36 46)">
    <path d="M0 0 h230 l30 30 v320 h-260 z" fill="${C.s2}" stroke="${C.s4}" stroke-width="2"/><path d="M230 0 v30 h30" fill="${C.s3}"/>
    ${mono(18,30,'quote.txt',{s:12,c:C.g})}
    ${hl}
    ${lines.map((l,i)=>`${mono(18,LY+i*LH,esc(l),{s:12})}${i<lines.length-1?mono(18+l.length*CW+2,LY+i*LH,'\\n',{s:12,c:C.a,w:700}):''}`).join('')}
  </g>
  <g transform="translate(318 46)">
    <rect width="290" height="92" rx="12" fill="${C.s2}" stroke="${C.s4}" stroke-width="2"/>
    ${sans(16,24,'read(fd, buf, BUFFER_SIZE = 8)',{s:12.5,c:C.g})}
    ${[...Array(BS)].map((_,i)=>`<rect x="${16+i*31}" y="38" width="27" height="30" rx="4" fill="${C.s3}"/>`).join('')}
    ${buf}
  </g>
  <g transform="translate(318 152)">
    <rect width="290" height="60" rx="12" fill="${C.s2}" stroke="${C.a}" stroke-width="2"/>
    ${sans(16,24,'static char *stash',{s:12.5,c:C.a})}${st}
  </g>
  <g transform="translate(318 226)">
    <rect width="290" height="170" rx="12" fill="#08090a" stroke="${C.s4}" stroke-width="2"/>
    ${sans(16,26,'get_next_line(fd)',{s:12.5,c:C.g})}
    ${out}
  </g>
  `;
  return svg('gl','get_next_line: a buffer of 8 bytes reads through a quote file, the stash fills until it holds a newline, and the function returns one line at a time', body);
};

/* ---------- push_swap: two stacks and the moves between them ---------- */
ART.pushswap = () => {
  // a real run: 6 numbers, the shortest sequence of operations (found by search), ending with a sorted and b empty
  const START = [4,2,6,3,5,1];            // top of stack a first
  const OPS = ['sa','pb','sa','pb','ss','pa','rra','pa','ra'];
  const step = (op, a, b) => { a=[...a]; b=[...b];
    const sw = x => { if(x.length>1) [x[0],x[1]] = [x[1],x[0]]; }, r = x => { if(x.length) x.push(x.shift()); }, rr = x => { if(x.length) x.unshift(x.pop()); };
    if(op==='sa'||op==='ss') sw(a); if(op==='sb'||op==='ss') sw(b);
    if(op==='pa'&&b.length) a.unshift(b.shift()); if(op==='pb'&&a.length) b.unshift(a.shift());
    if(op==='ra'||op==='rr') r(a); if(op==='rb'||op==='rr') r(b);
    if(op==='rra'||op==='rrr') rr(a); if(op==='rrb'||op==='rrr') rr(b);
    return [a,b]; };
  const states = [[START,[]]];
  OPS.forEach(op => states.push(step(op, ...states[states.length-1])));
  const n = OPS.length, H0 = 1, D = 1.1, G = .45, HE = 2.6, T = H0 + n*D + HE;
  const BOT = 300, GAP = 32, XA = 46, XB = 416;
  const where = (v, [a,b]) => { const ia = a.indexOf(v); return ia >= 0 ? [XA, BOT - (a.length-1-ia)*GAP] : [XB, BOT - (b.length-1-b.indexOf(v))*GAP]; };
  const kt = t => (t/T).toFixed(4);
  let bars = '';
  for(const v of START){
    const vals = [], keys = [];
    const p0 = where(v, states[0]); vals.push(p0); keys.push(0);
    for(let s=1;s<=n;s++){ vals.push(where(v, states[s-1]), where(v, states[s])); keys.push(H0 + (s-1)*D, H0 + (s-1)*D + G); }
    vals.push(vals[vals.length-1]); keys.push(T);
    bars += `<g><animateTransform attributeName="transform" type="translate" dur="${T}s" repeatCount="indefinite"
        values="${vals.map(([x,y])=>`${x} ${y}`).join(';')}" keyTimes="${keys.map(kt).join(';')}"/>
      <rect width="${36+v*24}" height="26" rx="6" fill="${v<=2?C.t:v<=4?C.a:C.w}"/>${mono(12,18,v,{s:13,c:C.k,w:700})}</g>`;
  }
  const show = (from, to) => `<animate attributeName="opacity" dur="${T}s" repeatCount="indefinite" calcMode="discrete" values="0;1;0" keyTimes="0;${kt(from)};${kt(to)}"/>`;
  let cur = '', cnt = '', tape = '';
  OPS.forEach((op,s) => {
    const t0 = H0 + s*D, t1 = t0 + D;
    cur += `<g opacity="0">${mono(320,176,op,{s:22,c:C.k,a:'middle',w:800})}${show(t0, t1)}</g>`;
    const x = 54 + s*60;
    tape += `<rect x="${x}" y="376" width="52" height="26" rx="13" fill="${C.s3}"><animate attributeName="fill" dur="${T}s" repeatCount="indefinite" calcMode="discrete" values="${C.s3};${C.a};${C.d}" keyTimes="0;${kt(t0)};${kt(t1)}"/></rect>
      <text x="${x+26}" y="393.5" text-anchor="middle" font-family="var(--f-mono)" font-size="12" font-weight="700" fill="${C.g}"><animate attributeName="fill" dur="${T}s" repeatCount="indefinite" calcMode="discrete" values="${C.g};${C.k};${C.w}" keyTimes="0;${kt(t0)};${kt(t1)}"/>${op}</text>`;
  });
  for(let c=0;c<=n;c++){
    const from = c===0 ? 0 : H0 + (c-1)*D + G, to = c===n ? T : H0 + c*D + G;
    cnt += `<g opacity="${c===0?1:0}">${mono(320,226,`${c} ${c===1?'op':'ops'}`,{s:14,c:C.a,a:'middle',w:700})}${c===0
      ? `<animate attributeName="opacity" dur="${T}s" repeatCount="indefinite" calcMode="discrete" values="1;0" keyTimes="0;${kt(to)}"/>` : show(from, to)}</g>`;
  }
  const body = `
  ${sans(135,56,'stack a',{s:14,c:C.g,a:'middle'})}${sans(505,56,'stack b',{s:14,c:C.g,a:'middle'})}
  <rect x="30" y="68" width="210" height="272" rx="14" fill="${C.s2}" stroke="${C.s4}" stroke-width="2"/>
  <rect x="400" y="68" width="210" height="272" rx="14" fill="${C.s2}" stroke="${C.s4}" stroke-width="2"/>
  <line x1="44" y1="333" x2="226" y2="333" stroke="${C.s4}" stroke-width="2"/><line x1="414" y1="333" x2="596" y2="333" stroke="${C.s4}" stroke-width="2"/>
  <rect x="276" y="150" width="88" height="40" rx="20" fill="${C.a}" opacity="0"><animate attributeName="opacity" dur="${T}s" repeatCount="indefinite" calcMode="discrete" values="0;1;0" keyTimes="0;${kt(H0)};${kt(H0+n*D)}"/></rect>
  ${cur}
  <g opacity="0">${sans(320,176,'a is sorted',{s:15,c:C.t,a:'middle',w:700})}${show(H0+n*D, T)}</g>
  ${cnt}
  ${tape}
  <g>${bars}<animate attributeName="opacity" dur="${T}s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;${kt(.3)};${kt(T-.3)};1"/></g>
  ${sans(54,428,'fewest moves wins',{s:12,c:C.g})}
  `;
  return svg('ps','push_swap: six numbers sorted with two stacks, one operation at a time: sa, pb, sa, pb, ss, pa, rra, pa, ra. Stack a ends sorted and stack b empty.', body);
};

/* ---------- minitalk: a message sent bit by bit with signals ---------- */
ART.minitalk = () => {
  const msg = 'Hi zech', C1 = 2.6, hold = 3, T = msg.length*C1 + hold;
  const bin = ch => ch.charCodeAt(0).toString(2).padStart(8,'0');
  const show = ch => ch === ' ' ? 'space' : `'${ch}'`;
  const kt = t => (Math.min(t,T-.001)/T).toFixed(4);
  const disc = (from,to) => `<animate attributeName="opacity" dur="${T}s" repeatCount="indefinite" calcMode="discrete" values="0;1;0" keyTimes="0;${kt(from)};${kt(to)}"/>`;
  const gap = .24, fly = .8;
  let flying = '', client = '', server = '', cap = '';
  [...msg].forEach((ch,k) => {
    const t0 = k*C1, bits = bin(ch), end = k+1 < msg.length ? (k+1)*C1 : T;
    bits.split('').forEach((b,i) => {
      const s0 = t0 + i*gap, s1 = s0 + fly;
      flying += `<g opacity="0"><circle r="11" fill="${b==='1'?C.a:C.t}"/>${mono(0,4.5,b,{s:12,c:C.k,a:'middle',w:700})}
        <animateMotion dur="${T}s" repeatCount="indefinite" path="M240 156 H400" calcMode="linear" keyPoints="0;0;1;1" keyTimes="0;${kt(s0)};${kt(s1)};1"/>${disc(s0,s1)}</g>`;
    });
    // client: which character is going out, its bits lighting up as they leave
    client += `<g opacity="0">${mono(48,204,show(ch),{s:13,c:C.w,w:700})}
      ${bits.split('').map((b,i)=>`<g>${mono(96+i*14,204,b,{s:13,c:C.s4})}<g opacity="0">${mono(96+i*14,204,b,{s:13,c:b==='1'?C.a:C.t,w:700})}${disc(t0+i*gap,end)}</g></g>`).join('')}${disc(t0,end)}</g>`;
    // server: the message grows once all 8 bits of the character are in
    const done = t0 + 7*gap + fly, next = k+1 < msg.length ? (k+1)*C1 + 7*gap + fly : T;
    server += `<g opacity="0">${mono(428,182,msg.slice(0,k+1),{s:22,c:C.t,w:700})}${disc(done, k+1 < msg.length ? next : T)}</g>`;
    cap += `<g opacity="0">${sans(320,392,`${show(ch)} is ${bits}: 8 signals for one character`,{s:13,c:C.g,a:'middle'})}${disc(t0,end)}</g>`;
  });
  const body = `
  ${win(30,70,200,170,'client','',{url:false})}
  ${mono(48,136,'./client 4242',{s:13,c:C.a})}${mono(48,164,'"Hi zech"',{s:15,w:700})}
  ${client}
  ${win(410,70,200,170,'server','',{url:false})}
  ${mono(428,136,'PID 4242',{s:13,c:C.g})}
  ${server}
  <g opacity="0">${mono(428,214,'message received',{s:12,c:C.a})}${disc(msg.length*C1 - C1 + 7*gap + fly, T)}</g>
  <path d="M232 156 H408" stroke="${C.s4}" stroke-width="10" stroke-linecap="round"/>
  ${flying}
  <g transform="translate(150 290)">
    <rect width="150" height="58" rx="12" fill="${C.s2}" stroke="${C.a}" stroke-width="2"/>${mono(75,26,'SIGUSR1',{s:14,c:C.a,a:'middle',w:700})}${sans(75,46,'means 1',{s:12,c:C.g,a:'middle'})}
  </g>
  <g transform="translate(340 290)">
    <rect width="150" height="58" rx="12" fill="${C.s2}" stroke="${C.t}" stroke-width="2"/>${mono(75,26,'SIGUSR2',{s:14,c:C.t,a:'middle',w:700})}${sans(75,46,'means 0',{s:12,c:C.g,a:'middle'})}
  </g>
  ${cap}
  `;
  return svg('mt','minitalk: a client sends the message Hi zech to a server one character at a time, each bit one UNIX signal, and the server prints it', body);
};

/* ---------- Philosophers: a round table; each turn two philosophers take both forks and eat ---------- */
ART.philo = () => {
  const n = 5, cx = 320, cy = 204, R = 142, D = 2.2, T = n*D;
  const col = {eating:C.a, thinking:C.t, sleeping:C.g};
  // turn k: philosophers k and k+2 eat; whoever ate last turn sleeps; the rest think (waiting for forks)
  const eats = (p,k) => p===k%n || p===(k+2)%n;
  const st = (p,k) => eats(p,k) ? 'eating' : eats(p,(k+n-1)%n) ? 'sleeping' : 'thinking';
  const disc = vals => `dur="${T}s" repeatCount="indefinite" calcMode="discrete" keyTimes="${vals.map((_,k)=>(k/n).toFixed(3)).join(';')}" values="${vals.join(';')}"`;
  const pos = (i,r) => { const a = -Math.PI/2 + i*2*Math.PI/n; return [cx + Math.cos(a)*r, cy + Math.sin(a)*r, a]; };
  let ph = '', forks = '', plates = '';
  for(let i=0;i<n;i++){
    const [x,y] = pos(i,R), [px,py] = pos(i,74);
    const states = [...Array(n)].map((_,k)=>st(i,k)), cols = states.map(s=>col[s]);
    plates += `<circle cx="${px}" cy="${py}" r="21" fill="${C.s1}" stroke="${C.g}" stroke-opacity=".4" stroke-width="2"/>
      <circle cx="${px}" cy="${py}" r="11" fill="${C.d}"><animate attributeName="fill" ${disc(states.map(s=>s==='eating'?C.a:C.d))}/></circle>`;
    const lab = (s) => `<g opacity="0">${sans(0, y<cy? -42 : 50, `${i+1} is ${s}`,{s:12,c:col[s],a:'middle'})}<animate attributeName="opacity" ${disc(states.map(v=>v===s?1:0))}/></g>`;
    ph += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
      <circle r="30" fill="${C.s2}" stroke-width="3" stroke="${cols[0]}"><animate attributeName="stroke" ${disc(cols)}/></circle>
      <circle cy="-4" r="11" fill="${cols[0]}"><animate attributeName="fill" ${disc(cols)}/></circle>
      <path d="M-16 20 Q-15 6 0 6 Q15 6 16 20" fill="${cols[0]}"><animate attributeName="fill" ${disc(cols)}/></path>
      ${lab('eating')}${lab('thinking')}${lab('sleeping')}
      <g opacity="0">${mono(34,-6,'z',{s:13,c:C.g,w:700})}${mono(43,-17,'z',{s:10,c:C.g,w:700})}<animate attributeName="opacity" ${disc(states.map(v=>v==='sleeping'?1:0))}/></g>
    </g>`;
  }
  // fork j lies between philosopher j and j+1; it slides toward whoever is eating with it
  for(let j=0;j<n;j++){
    const fa = -Math.PI/2 + (j+.5)*2*Math.PI/n, fx = cx + Math.cos(fa)*78, fy = cy + Math.sin(fa)*78;
    const off = [...Array(n)].map((_,k)=>{
      const owner = eats(j,k) ? j : eats((j+1)%n,k) ? (j+1)%n : -1;
      if(owner<0) return [0,0];
      const [px,py] = pos(owner,74);
      return [(px-fx)*.55, (py-fy)*.55];
    });
    const vals = [], kt = [];
    for(let k=0;k<n;k++){ const pr = off[(k+n-1)%n], cu = off[k];
      vals.push(`${pr[0].toFixed(1)} ${pr[1].toFixed(1)}`, `${cu[0].toFixed(1)} ${cu[1].toFixed(1)}`);
      kt.push((k*D/T).toFixed(4), ((k*D+.45)/T).toFixed(4)); }
    vals.push(vals[0]); kt.push('1');
    forks += `<g><animateTransform attributeName="transform" type="translate" dur="${T}s" repeatCount="indefinite" values="${vals.join(';')}" keyTimes="${kt.join(';')}"/>
      <g transform="translate(${fx.toFixed(1)} ${fy.toFixed(1)}) rotate(${(fa*180/Math.PI+90).toFixed(1)})"><rect x="-2.5" y="-14" width="5" height="30" rx="2.5" fill="${C.w}"/><path d="M-5 -14 v-9 M0 -14 v-9 M5 -14 v-9" stroke="${C.w}" stroke-width="2"/></g></g>`;
  }
  const body = `
  <circle cx="${cx}" cy="${cy}" r="108" fill="${C.d}" fill-opacity=".45" stroke="${C.s4}" stroke-width="3"/>
  ${plates}
  <circle cx="${cx}" cy="${cy}" r="25" fill="${C.s3}"/>${mono(cx,cy+4,'mutex',{s:11,c:C.g,a:'middle'})}
  ${forks}
  ${ph}
  <g transform="translate(32 414)">${[['eating',C.a],['thinking',C.t],['sleeping',C.g]].map(([k,c],i)=>`<circle cx="${i*110+8}" cy="0" r="6" fill="${c}"/>${sans(i*110+20,5,k,{s:12.5,c:C.g})}`).join('')}</g>
  ${mono(608,419,'no one starves',{s:12.5,c:C.t,a:'end'})}
  `;
  return svg('ph','Philosophers: five philosophers around a round table; each turn two of them pick up both forks and eat, the ones who just ate sleep, and the others think while they wait for forks', body);
};

/* ---------- C++ modules: a small class diagram ---------- */
ART.cpp = () => {
  const cls = (x,y,w,name,fields,methods,c) => `<g transform="translate(${x} ${y})">
    <rect width="${w}" height="${44+ (fields.length+methods.length)*20 + 12}" rx="10" fill="${C.s2}" stroke="${c}" stroke-width="2"/>
    <path d="M0 10 a10 10 0 0 1 10 -10 h${w-20} a10 10 0 0 1 10 10 v24 h-${w} z" fill="${c}" fill-opacity=".9"/>
    ${mono(w/2,23,name,{s:14,c:C.k,a:'middle',w:700})}
    ${fields.map((f,i)=>mono(12,56+i*20,f,{s:11.5,c:C.g})).join('')}
    <line x1="0" y1="${44+fields.length*20}" x2="${w}" y2="${44+fields.length*20}" stroke="${C.s4}"/>
    ${methods.map((m,i)=>mono(12,62+(fields.length+i)*20,m,{s:11.5})).join('')}
  </g>`;
  const body = `
  ${cls(230,30,180,'Animal',['# std::string type'],['+ virtual makeSound()','+ getType()'],C.w)}
  ${cls(60,220,170,'Dog',['- Brain* brain'],['+ makeSound()'],C.a)}
  ${cls(410,220,170,'Cat',['- Brain* brain'],['+ makeSound()'],C.t)}
  <path d="M145 220 V190 H495 V220 M320 190 V160" fill="none" stroke="${C.g}" stroke-width="2"/>
  <path d="M310 172 L320 156 L330 172 Z" fill="${C.s1}" stroke="${C.g}" stroke-width="2"/>
  <g transform="translate(250 330)">
    <rect width="140" height="70" rx="10" fill="${C.s2}" stroke="${C.s4}" stroke-width="2" stroke-dasharray="5 5"/>
    ${mono(70,28,'template&lt;T&gt;',{s:13,c:C.a,a:'middle',w:700})}${mono(70,50,'Array&lt;T&gt;',{s:13,a:'middle'})}
  </g>
  ${mono(40,412,'try { } catch (std::exception&amp; e)',{s:12.5,c:C.g})}
  ${sans(600,412,'C++98, modules 00 to 09',{s:12.5,c:C.t,a:'end'})}
  `;
  return svg('cp','C++ modules: a class diagram where Dog and Cat inherit from Animal, with a template and exceptions', body);
};

/* ---------- exam trainer: levels, a timer and a passed check ---------- */
ART.exams = () => {
  const levels = [['level 0','first_word, fizzbuzz'],['level 1','ft_strcpy, rev_print'],['level 2','ft_atoi_base, union'],['level 3','ft_itoa, rostring']];
  const body = `
  <g transform="translate(40 50)">
    ${levels.map(([l,ex],i)=>`<g transform="translate(0 ${i*78})" class="row-in" style="animation-delay:${.3+i*.4}s">
      <rect width="330" height="64" rx="12" fill="${C.s2}" stroke="${i<3?C.t:C.s4}" stroke-width="2"/>
      <circle cx="32" cy="32" r="14" fill="${i<3?C.t:C.s3}"/>${i<3?`<path d="M25 32 l5 5 l9 -10" fill="none" stroke="${C.k}" stroke-width="3" stroke-linecap="round"/>`:mono(32,37,'…',{s:13,a:'middle'})}
      ${sans(60,28,l,{s:15})}${mono(60,48,ex,{s:11.5,c:C.g})}
    </g>`).join('')}
  </g>
  <g transform="translate(486 150)">
    <circle r="92" fill="${C.s2}" stroke="${C.s4}" stroke-width="3"/>
    <circle r="78" fill="none" stroke="${C.s3}" stroke-width="10"/>
    <circle r="78" fill="none" stroke="${C.a}" stroke-width="10" stroke-linecap="round" stroke-dasharray="490" stroke-dashoffset="150" transform="rotate(-90)"/>
    ${mono(0,8,'2:41:07',{s:24,a:'middle',w:700})}${sans(0,32,'time left',{s:12,c:C.g,a:'middle'})}
  </g>
  ${win(390,290,220,110,'grademe','',{url:false,bg:'#08090a'})}
  ${mono(406,352,'$ grademe',{s:12.5,c:C.a})}${mono(406,378,'PASSED',{s:16,c:C.t,w:700,cls:'line-in',st:'animation-delay:2s'})}
  `;
  return svg('ex','Exam trainer: four exam levels, three checked, a countdown timer and a terminal that says PASSED', body);
};

/* ---------- Parcheesi 3D AI ---------- */
ART.parchisi = () => {
  // reuse the board drawn for ft_transcendence, bigger
  let b = ART.transcendence().split('<!--b-->')[1].split('<!--/b-->')[0];
  b = b.replace('translate(470 338) scale(1 .5)', 'translate(320 250) scale(1.45 .72)');
  const chip = `<g class="bob"><g transform="translate(520 80)">
      <rect x="-40" y="-40" width="80" height="80" rx="14" fill="${C.s2}" stroke="${C.t}" stroke-width="2.5"/>
      <rect x="-22" y="-22" width="44" height="44" rx="6" fill="${C.d}"/>${mono(0,6,'AI',{s:16,c:C.t,a:'middle',w:700})}
      ${[-24,-8,8,24].map(v=>`<path d="M${v} -40 v-10 M${v} 40 v10 M-40 ${v} h-10 M40 ${v} h10" stroke="${C.t}" stroke-width="3"/>`).join('')}
    </g></g>`;
  const body = `
  ${dust(77,40,[0,0,640,160])}
  ${b}
  <g class="bob-s"><g transform="translate(250 200)"><ellipse cy="14" rx="12" ry="5" fill="${C.k}" opacity=".5"/><path d="M-10 13 Q-8 -2 -4 -5 Q-10 -12 0 -19 Q10 -12 4 -5 Q8 -2 10 13 Z" fill="${C.a}" stroke="${C.k}"/><circle cy="-22" r="7" fill="${C.a}" stroke="${C.k}"/></g></g>
  <g transform="translate(390 300)"><ellipse cy="14" rx="12" ry="5" fill="${C.k}" opacity=".5"/><path d="M-10 13 Q-8 -2 -4 -5 Q-10 -12 0 -19 Q10 -12 4 -5 Q8 -2 10 13 Z" fill="${C.t}" stroke="${C.k}"/><circle cy="-22" r="7" fill="${C.t}" stroke="${C.k}"/></g>
  ${chip}
  <path d="M480 96 C 420 120, 400 230, 398 270" fill="none" stroke="${C.t}" stroke-width="2" stroke-dasharray="4 6" class="flow"/>
  ${sans(40,60,'your turn',{s:15,c:C.a})}${sans(40,80,'roll a 5 to leave home',{s:12.5,c:C.g,w:500})}
  `;
  return svg('pc','Parcheesi 3D with AI: a board seen in perspective with pawns, and a computer chip that plays against you', body);
};

/* ---------- Darija WhatsApp assistant: drafts a reply, a person approves ---------- */
ART.darija = () => {
  const bubble = (x,y,w,lines,c,tc,right) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${18+lines.length*18}" rx="12" fill="${c}"/>
      ${lines.map((l,i)=>sans(12,22+i*18,l,{s:12.5,c:tc,w:500})).join('')}</g>`;
  const body = `
  <!-- phone -->
  <g transform="translate(40 26)">
    <rect width="232" height="392" rx="30" fill="${C.s3}" stroke="${C.s4}" stroke-width="3"/>
    <rect x="10" y="10" width="212" height="372" rx="22" fill="#0a1110"/>
    <rect x="86" y="18" width="60" height="8" rx="4" fill="${C.s3}"/>
    <rect x="10" y="34" width="212" height="42" fill="${C.d}"/>
    <circle cx="34" cy="55" r="12" fill="${C.w}" fill-opacity=".85"/>${sans(54,52,'Client',{s:13})}${sans(54,67,'online',{s:10.5,c:C.t,w:500})}
    ${bubble(20,90,170,['salam, chhal taman','dial had zerbia 2x3?'],C.s3,C.w)}
    ${bubble(42,152,170,['Salam! 2x3 = 6 m²','b 250 dh/m² = 1500 dh.','Tawsil l Casa mjani.'],C.t,C.k)}
    <g transform="translate(42 152)"><rect x="118" y="-10" width="52" height="18" rx="9" fill="${C.a}"/>${sans(144,3,'draft',{s:10.5,c:C.k,a:'middle',w:800})}</g>
    <g transform="translate(20 236)" class="row-in" style="animation-delay:1.4s"><rect width="192" height="40" rx="12" fill="${C.s2}" stroke="${C.s4}"/>
      <rect x="8" y="8" width="84" height="24" rx="8" fill="${C.a}"/>${sans(50,24,'Approve',{s:12,c:C.k,a:'middle',w:800})}
      <rect x="100" y="8" width="84" height="24" rx="8" fill="${C.s3}"/>${sans(142,24,'Edit',{s:12,a:'middle'})}</g>
    <rect x="20" y="336" width="192" height="32" rx="16" fill="${C.s2}"/>${sans(36,357,'Type a message',{s:11.5,c:C.g,w:500})}
  </g>
  <!-- tools -->
  <g transform="translate(310 40)">
    <rect width="300" height="120" rx="14" fill="${C.s2}" stroke="${C.s4}" stroke-width="2"/>
    ${sans(18,30,'price calculator tool',{s:13,c:C.a})}
    ${mono(18,60,'price = per_m2 × length × width',{s:12.5})}
    ${mono(18,86,'250 × 2 × 3 = 1500 dh',{s:13,c:C.t,w:700})}
    ${sans(18,108,'the model never guesses a price',{s:11.5,c:C.g,w:500})}
  </g>
  <g transform="translate(310 178)">
    <rect width="300" height="120" rx="14" fill="${C.s2}" stroke="${C.s4}" stroke-width="2"/>
    ${sans(18,30,'approval rate',{s:13,c:C.g})}
    ${[.62,.7,.68,.78,.81,.86,.9].map((v,i)=>`<rect x="${20+i*38}" y="${104-v*64}" width="24" height="${v*64}" rx="5" fill="${i===6?C.a:C.t}" fill-opacity="${i===6?1:.7}" class="grow-y" style="animation-delay:${i*.08}s"/>`).join('')}
  </g>
  <g transform="translate(310 316)">
    <rect width="300" height="88" rx="14" fill="${C.s2}" stroke="${C.s4}" stroke-width="2"/>
    ${sans(18,30,'languages',{s:13,c:C.g})}
    ${[['Darija',C.a],['Français',C.t],['العربية',C.w]].map(([l,c],i)=>`<rect x="${18+i*92}" y="44" width="82" height="28" rx="14" fill="none" stroke="${c}" stroke-width="2"/>${sans(59+i*92,63,l,{s:12.5,c,a:'middle'})}`).join('')}
  </g>
  `;
  return svg('dj','Darija WhatsApp assistant: a phone chat where a customer asks a price in Darija, the AI drafts a reply for approval, with a price tool and approval stats', body);
};

/* ---------- web practice sites: browser mockups ---------- */
ART.site = (kind) => {
  const L = {
    teacozy: { url:'zech-chi.github.io/Tea-Cozy-Web-Dev', body: `
      <rect x="0" y="0" width="560" height="44" fill="${C.k}"/>${sans(18,28,'Tea Cozy',{s:15,c:C.a})}${[0,1,2].map(i=>`<rect x="${340+i*70}" y="18" width="52" height="8" rx="4" fill="${C.g}"/>`).join('')}
      <rect x="0" y="44" width="560" height="120" fill="${C.d}"/><circle cx="280" cy="104" r="34" fill="${C.a}" fill-opacity=".9"/><path d="M262 96 h36 v14 a18 18 0 0 1 -36 0 z M298 100 a8 8 0 0 1 0 14" fill="${C.k}" stroke="${C.k}" stroke-width="3"/>
      ${sans(280,150,'Our Mission',{s:13,a:'middle'})}
      ${[0,1,2,3,4].map(i=>`<rect x="${16+i*108}" y="182" width="96" height="70" rx="6" fill="${[C.a,C.t,C.w,C.d,C.g][i]}" fill-opacity=".8"/>`).join('')}
      ${[0,1,2,3,4].map(i=>`<rect x="${16+i*108}" y="260" width="70" height="7" rx="3" fill="${C.s4}"/>`).join('')}` },
    excursion: { url:'zech-chi.github.io/Excursion-Web-Dev', body: `
      <rect x="0" y="0" width="560" height="190" fill="#16302f"/><circle cx="440" cy="50" r="22" fill="${C.a}"/>
      <path d="M0 190 L120 80 L190 140 L280 50 L400 160 L460 110 L560 190 Z" fill="${C.d}"/><path d="M280 50 L250 78 L268 74 L282 86 L296 72 L310 76 Z" fill="${C.w}"/>
      ${sans(30,46,'EXCURSION',{s:18})}${sans(30,68,'Find your next adventure',{s:12.5,c:C.mute||C.g,w:500})}
      ${[0,1,2].map(i=>`<rect x="${20+i*180}" y="206" width="160" height="64" rx="8" fill="${C.s3}"/><rect x="${32+i*180}" y="220" width="90" height="8" rx="4" fill="${C.w}"/><rect x="${32+i*180}" y="238" width="120" height="6" rx="3" fill="${C.g}"/><rect x="${32+i*180}" y="252" width="70" height="6" rx="3" fill="${C.g}"/>`).join('')}` },
    colmar: { url:'zech-chi.github.io/ColmarAcademy-Web-Dev', body: `
      <rect x="0" y="0" width="560" height="40" fill="${C.w}"/>${sans(18,26,'COLMAR ACADEMY',{s:13,c:C.k,w:800})}
      <rect x="0" y="40" width="560" height="110" fill="${C.t}" fill-opacity=".85"/>${sans(30,90,'Learning that fits your life',{s:20,c:C.k,w:800})}<rect x="30" y="106" width="110" height="26" rx="13" fill="${C.k}"/>${sans(85,123,'Enroll',{s:12,a:'middle'})}
      ${[0,1,2].map(i=>`<g transform="translate(${20+i*180} 168)"><rect width="160" height="102" rx="8" fill="${C.s3}"/><circle cx="26" cy="28" r="14" fill="${[C.a,C.t,C.w][i]}"/><rect x="48" y="20" width="90" height="8" rx="4" fill="${C.w}"/><rect x="14" y="56" width="130" height="6" rx="3" fill="${C.g}"/><rect x="14" y="70" width="110" height="6" rx="3" fill="${C.g}"/><rect x="14" y="84" width="80" height="6" rx="3" fill="${C.g}"/></g>`).join('')}` },
    login: { url:'zech-chi.github.io/Login-page-1-Web-Dev', body: `
      <defs><linearGradient id="lg-g" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${C.d}"/><stop offset="1" stop-color="#0d1a1a"/></linearGradient></defs>
      <rect x="0" y="0" width="560" height="280" fill="url(#lg-g)"/>
      <circle cx="90" cy="70" r="60" fill="${C.t}" fill-opacity=".15"/><circle cx="480" cy="230" r="80" fill="${C.a}" fill-opacity=".12"/>
      <rect x="170" y="30" width="220" height="226" rx="16" fill="${C.w}" fill-opacity=".06" stroke="${C.w}" stroke-opacity=".25"/>
      ${sans(280,68,'Login',{s:20,a:'middle'})}
      <rect x="196" y="88" width="168" height="34" rx="17" fill="none" stroke="${C.w}" stroke-opacity=".5"/>${sans(214,110,'Email',{s:12,c:C.g,w:500})}
      <rect x="196" y="134" width="168" height="34" rx="17" fill="none" stroke="${C.w}" stroke-opacity=".5"/>${sans(214,156,'Password',{s:12,c:C.g,w:500})}
      <rect x="196" y="184" width="168" height="34" rx="17" fill="${C.w}"/>${sans(280,206,'Log in',{s:13,c:C.k,a:'middle',w:800})}
      ${sans(280,240,'Forgot password?',{s:11,c:C.g,a:'middle',w:500})}` },
  }[kind];
  const body = `${win(40,40,560,330,L.url,`<g clip-path="url(#ws-${kind})">${L.body}</g>`)}
    <defs><clipPath id="ws-${kind}"><rect x="0" y="0" width="560" height="300" rx="0"/></clipPath></defs>
    ${sans(40,410,'built from a design spec, then hosted on GitHub Pages',{s:12.5,c:C.g,w:500})}`;
  return svg('wb-'+kind, `A browser showing the ${kind} practice website`, body);
};
ART.teacozy = () => ART.site('teacozy');
ART.excursion = () => ART.site('excursion');
ART.colmar = () => ART.site('colmar');
ART.login = () => ART.site('login');

/* ---------- freeCodeCamp: a stack of small sites ---------- */
ART.fcc = () => {
  const pages = [['Survey form',C.t],['Tribute page',C.a],['Technical docs',C.w],['Landing page',C.d]];
  const body = pages.map(([t,c],i)=>{
    const x = 60 + i*60, y = 40 + i*52;
    return `<g class="${i===3?'bob':''}">${win(x,y,330,210,'freecodecamp / '+t.toLowerCase().replace(' ','-'),
      `<rect x="16" y="16" width="${130}" height="12" rx="6" fill="${c}"/><rect x="16" y="40" width="296" height="8" rx="4" fill="${C.s4}"/><rect x="16" y="56" width="250" height="8" rx="4" fill="${C.s4}"/>
       <rect x="16" y="80" width="140" height="80" rx="8" fill="${c}" fill-opacity=".25" stroke="${c}"/><rect x="170" y="80" width="140" height="34" rx="8" fill="${C.s3}"/><rect x="170" y="126" width="140" height="34" rx="8" fill="${C.s3}"/>
       ${sans(16,176,t,{s:13,c})}`)}</g>`;
  }).join('') + sans(600,410,'responsive web design certification projects',{s:12.5,c:C.g,a:'end',w:500});
  return svg('fc','freeCodeCamp projects: four small websites stacked like cards: a survey form, a tribute page, technical docs and a landing page', body);
};

/* ---------- learning JavaScript / TypeScript: an editor ---------- */
ART.learn = (lang) => {
  const ts = lang === 'ts';
  const code = ts ? [
    ['k','type '],['w','User = { '],['t','name'],['w',': '],['a','string'],['w','; '],['t','age'],['w','?: '],['a','number'],['w',' };'],['n',''],
    ['k','function '],['t','greet'],['w','(u: '],['a','User'],['w','): '],['a','string'],['w',' {'],['n',''],
    ['w','  '],['k','return '],['s','`Hi ${u.name}`'],['w',';'],['n',''],['w','}']]
  : [['k','const '],['t','nums'],['w',' = [3, 1, 2];'],['n',''],
     ['k','const '],['t','sorted'],['w',' = nums.'],['a','sort'],['w','((a, b) => a - b);'],['n',''],
     ['t','console'],['w','.'],['a','log'],['w','(sorted.'],['a','map'],['w','(n => n * 2));'],['n',''],
     ['g','// [2, 4, 6]']];
  const col = {k:C.a, w:C.w, t:C.t, a:'#ffd166', s:C.t, g:C.g};
  let lines = [[]]; code.forEach(([k,t])=>{ if(k==='n') lines.push([]); else lines[lines.length-1].push([k,t]); });
  const files = ts ? ['01-types.ts','02-interfaces.ts','03-generics.ts','04-classes.ts','05-narrowing.ts'] : ['01-variables.js','02-arrays.js','03-functions.js','04-objects.js','05-async.js'];
  const body = `
  <rect x="30" y="34" width="580" height="372" rx="14" fill="#08090a" stroke="${C.s4}" stroke-width="2"/>
  <rect x="30" y="34" width="170" height="372" rx="14" fill="${C.s2}"/><rect x="186" y="34" width="14" height="372" fill="${C.s2}"/>
  ${sans(48,66,ts?'learn-typescript':'learn-javascript',{s:13,c:C.g})}
  ${files.map((f,i)=>`<rect x="40" y="${82+i*32}" width="150" height="26" rx="6" fill="${i===(ts?0:1)?C.s3:'none'}"/>${mono(52,100+i*32,f,{s:11.5,c:i===(ts?0:1)?C.w:C.g})}`).join('')}
  <rect x="200" y="34" width="410" height="34" fill="${C.s1}"/>${mono(220,56,files[ts?0:1],{s:12,c:C.w})}
  <rect x="200" y="66" width="140" height="2" fill="${ts?C.t:C.a}"/>
  ${lines.map((ln,i)=>{ let x = 250; return `${mono(220,104+i*26,i+1,{s:12,c:C.s4})}` + ln.map(([k,t])=>{ const o = `<text x="${x}" y="${104+i*26}" font-family="var(--f-mono)" font-size="13" fill="${col[k]}">${t.replace(/</g,'&lt;')}</text>`; x += t.length*7.85; return o; }).join(''); }).join('')}
  <rect x="200" y="330" width="410" height="76" fill="${C.s1}"/>
  ${mono(220,358,ts?'$ npx tsc 01-types.ts':'$ node 02-arrays.js',{s:12.5,c:C.a})}
  ${mono(220,384,ts?'compiled, 0 errors':'[ 2, 4, 6 ]',{s:12.5,c:C.t,cls:'line-in',st:'animation-delay:1.2s'})}
  <g transform="translate(570 368)"><rect x="-26" y="-20" width="52" height="40" rx="8" fill="${ts?C.t:C.a}"/>${mono(0,7,ts?'TS':'JS',{s:18,c:C.k,a:'middle',w:700})}</g>
  `;
  return svg('le-'+lang, ts?'Learning TypeScript: an editor with typed code and a list of lesson files':'Learning JavaScript: an editor with array code and its output', body);
};
ART.learnjs = () => ART.learn('js');
ART.learnts = () => ART.learn('ts');

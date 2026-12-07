/* Illustrations, one scene per project. Plain SVG strings, animated with CSS and SMIL.
   Palette: amber, teal, deep teal, plus black, white and grays. */
const C = {a:'#FFB600', t:'#22B9B9', d:'#2A4747', k:'#0b0c0d', s1:'#131517', s2:'#1b1e21', s3:'#2a2f33', s4:'#3a4146', g:'#8d949a', w:'#eef1f3'};

// small seeded random, so the drawings look the same on every visit
function rng(seed){ let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }

const svg = (id, label, body, defs='') => `<svg class="scene" viewBox="0 0 640 440" role="img" aria-label="${label}" data-art="${id}">
<defs>
  <radialGradient id="${id}-glow" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="${C.d}" stop-opacity=".55"/><stop offset="1" stop-color="${C.k}" stop-opacity="0"/></radialGradient>
  ${defs}
</defs>
<rect width="640" height="440" fill="${C.s1}"/>
<rect width="640" height="440" fill="url(#${id}-glow)"/>
${body}
</svg>`;

// a tiny star field drawn behind some scenes
function dust(seed, n, box=[0,0,640,440]){
  const r = rng(seed); let o = '';
  for(let i=0;i<n;i++){
    const x = box[0] + r()*box[2], y = box[1] + r()*box[3], s = r()*1.3 + .3;
    o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${s.toFixed(2)}" fill="${C.w}" opacity="${(.15 + r()*.5).toFixed(2)}"${r()>.7?` class="tw" style="animation-delay:-${(r()*4).toFixed(2)}s"`:''}/>`;
  }
  return o;
}

const ART = {};

/* ---------- ft_transcendence: a Pong screen, a Parcheesi board, chat and a video call ---------- */
ART.transcendence = () => {
  // Parcheesi board, drawn flat then laid down in perspective
  let track = '';
  for(let i=0;i<7;i++){
    // arm cells: 3 columns x 7 rows on each of the four arms
    for(let c=0;c<3;c++){
      const hl = (c===1 && i>0);
      track += `<rect x="${-24 + c*16}" y="${-136 + i*16}" width="16" height="16" fill="${hl? C.a : C.s2}" fill-opacity="${hl?.85:1}" stroke="${C.s4}" stroke-width="1"/>`;
    }
  }
  const arm = r => `<g transform="rotate(${r})">${track}</g>`;
  const home = (x,y,col) => `<rect x="${x}" y="${y}" width="88" height="88" rx="6" fill="${col}" fill-opacity=".9"/>
      <circle cx="${x+26}" cy="${y+26}" r="10" fill="${C.k}" fill-opacity=".35"/><circle cx="${x+62}" cy="${y+26}" r="10" fill="${C.k}" fill-opacity=".35"/>
      <circle cx="${x+26}" cy="${y+62}" r="10" fill="${C.k}" fill-opacity=".35"/><circle cx="${x+62}" cy="${y+62}" r="10" fill="${C.k}" fill-opacity=".35"/>`;
  const board = `<g transform="translate(470 338) scale(1 .5) rotate(45)">
      <rect x="-142" y="-142" width="284" height="284" rx="14" fill="${C.s3}" stroke="${C.g}" stroke-opacity=".5" stroke-width="2"/>
      ${home(-136,-136,C.a)}${home(48,-136,C.t)}${home(-136,48,C.d)}${home(48,48,C.w)}
      ${arm(0)}${arm(90)}${arm(180)}${arm(270)}
      <polygon points="-24,-24 24,-24 0,0" fill="${C.t}"/><polygon points="24,-24 24,24 0,0" fill="${C.w}"/>
      <polygon points="24,24 -24,24 0,0" fill="${C.d}"/><polygon points="-24,24 -24,-24 0,0" fill="${C.a}"/>
    </g>`;
  const pawn = (x,y,col) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="10" rx="9" ry="4" fill="${C.k}" opacity=".5"/>
      <path d="M-7 9 Q-6 -2 -3 -4 Q-7 -9 0 -14 Q7 -9 3 -4 Q6 -2 7 9 Z" fill="${col}" stroke="${C.k}" stroke-width="1.2"/><circle cx="0" cy="-16" r="5" fill="${col}" stroke="${C.k}" stroke-width="1.2"/></g>`;
  const die = (x,y,s) => `<g transform="translate(${x} ${y})">
      <polygon points="0,${-s} ${s},${-s/2} 0,0 ${-s},${-s/2}" fill="${C.w}"/>
      <polygon points="${-s},${-s/2} 0,0 0,${s} ${-s},${s/2}" fill="#c9ced2"/>
      <polygon points="0,0 ${s},${-s/2} ${s},${s/2} 0,${s}" fill="#aeb4b9"/>
      <circle cx="0" cy="${-s/2}" r="2.4" fill="${C.k}"/>
      <circle cx="${-s/2}" cy="${s*.05}" r="2" fill="${C.k}"/><circle cx="${-s/2}" cy="${s*.45}" r="2" fill="${C.k}"/>
      <circle cx="${s*.35}" cy="${-s*.05}" r="2" fill="${C.k}"/><circle cx="${s*.5}" cy="${s*.2}" r="2" fill="${C.k}"/><circle cx="${s*.65}" cy="${s*.45}" r="2" fill="${C.k}"/>
    </g>`;
  const body = `
  ${dust(3, 40, [0,0,640,200])}
  <!-- monitor -->
  <path d="M230 292 L270 292 L282 330 L218 330 Z" fill="${C.s3}"/>
  <rect x="180" y="328" width="140" height="10" rx="5" fill="${C.s4}"/>
  <rect x="40" y="36" width="420" height="262" rx="16" fill="${C.s2}" stroke="${C.s4}" stroke-width="3"/>
  <rect x="58" y="54" width="384" height="222" rx="6" fill="#06100f"/>
  <rect x="58" y="54" width="384" height="222" rx="6" fill="url(#tr-scan)" opacity=".5"/>
  <line x1="250" y1="62" x2="250" y2="268" stroke="${C.w}" stroke-opacity=".35" stroke-width="3" stroke-dasharray="8 10"/>
  <text x="200" y="100" fill="${C.w}" fill-opacity=".8" font-family="var(--f-mono)" font-size="34" text-anchor="middle">3</text>
  <text x="300" y="100" fill="${C.w}" fill-opacity=".8" font-family="var(--f-mono)" font-size="34" text-anchor="middle">2</text>
  <g class="tr-pl"><rect x="78" y="140" width="10" height="56" rx="3" fill="${C.t}"/></g>
  <g class="tr-pr"><rect x="412" y="140" width="10" height="56" rx="3" fill="${C.a}"/></g>
  <g class="tr-ball"><rect x="94" y="160" width="12" height="12" rx="2" fill="${C.w}"/></g>
  <circle cx="250" cy="288" r="3" fill="${C.t}"/>
  <!-- video call -->
  <g class="bob" style="animation-delay:-1s">
    <rect x="478" y="40" width="134" height="100" rx="12" fill="${C.s2}" stroke="${C.s4}" stroke-width="2"/>
    <rect x="486" y="48" width="118" height="70" rx="7" fill="${C.d}"/>
    <circle cx="545" cy="76" r="14" fill="${C.w}" fill-opacity=".9"/>
    <path d="M517 118 Q520 94 545 94 Q570 94 573 118 Z" fill="${C.w}" fill-opacity=".9"/>
    <rect x="566" y="54" width="32" height="28" rx="5" fill="${C.s1}" stroke="${C.t}" stroke-width="1.5"/>
    <circle cx="582" cy="64" r="5" fill="${C.t}"/><path d="M572 82 Q574 72 582 72 Q590 72 592 82 Z" fill="${C.t}"/>
    <circle cx="500" cy="129" r="4" fill="${C.a}" class="blink"/>
    <text x="510" y="133" fill="${C.g}" font-size="11" font-family="var(--f-body)">on call</text>
  </g>
  <!-- chat -->
  <g class="bob" style="animation-delay:-2.4s">
    <path d="M486 160 h118 a10 10 0 0 1 10 10 v30 a10 10 0 0 1 -10 10 h-86 l-14 12 l2 -12 h-20 a10 10 0 0 1 -10 -10 v-30 a10 10 0 0 1 10 -10 z" fill="${C.t}"/>
    <text x="545" y="191" fill="${C.k}" font-size="15" font-weight="700" text-anchor="middle" font-family="var(--f-body)">gg, rematch?</text>
  </g>
  <!-- 2FA badge -->
  <g transform="translate(70 330)">
    <rect x="0" y="0" width="96" height="62" rx="10" fill="${C.s2}" stroke="${C.s4}" stroke-width="2"/>
    <path d="M18 26 v-6 a10 10 0 0 1 20 0 v6" fill="none" stroke="${C.a}" stroke-width="3"/>
    <rect x="13" y="25" width="30" height="24" rx="4" fill="${C.a}"/>
    <circle cx="28" cy="35" r="3" fill="${C.k}"/><rect x="27" y="36" width="2" height="7" fill="${C.k}"/>
    <text x="52" y="32" fill="${C.w}" font-size="13" font-weight="700" font-family="var(--f-mono)">2FA</text>
    <text x="52" y="48" fill="${C.t}" font-size="12" font-family="var(--f-mono)" class="code-tick">482 913</text>
  </g>
  <!--b-->${board}<!--/b-->
  ${pawn(430,318,C.a)}${pawn(512,350,C.t)}${pawn(470,372,C.w)}
  ${die(360,388,16)}${die(392,404,14)}
  `;
  return svg('tr', 'ft_transcendence: a Pong game on screen, a Parcheesi board, a chat bubble and a video call', body,
    `<pattern id="tr-scan" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="${C.t}" fill-opacity=".12"/></pattern>`);
};

/* ---------- Webserv: browsers send requests, the server answers ---------- */
ART.webserv = () => {
  const browser = (x,y,url,col) => `<g transform="translate(${x} ${y})">
      <rect width="150" height="92" rx="10" fill="${C.s2}" stroke="${C.s4}" stroke-width="2"/>
      <circle cx="14" cy="14" r="3.5" fill="${C.a}"/><circle cx="26" cy="14" r="3.5" fill="${C.t}"/><circle cx="38" cy="14" r="3.5" fill="${C.g}"/>
      <rect x="50" y="8" width="90" height="12" rx="6" fill="${C.s1}"/>
      <text x="56" y="17.5" fill="${C.g}" font-size="8.5" font-family="var(--f-mono)">${url}</text>
      <rect x="10" y="30" width="60" height="50" rx="4" fill="${col}" fill-opacity=".85"/>
      <rect x="78" y="32" width="60" height="6" rx="3" fill="${C.s4}"/><rect x="78" y="46" width="48" height="6" rx="3" fill="${C.s4}"/>
      <rect x="78" y="60" width="56" height="6" rx="3" fill="${C.s4}"/><rect x="78" y="72" width="30" height="6" rx="3" fill="${C.s4}"/>
    </g>`;
  const paths = [
    'M176 96 C 290 80, 330 150, 432 150',
    'M176 216 C 280 216, 330 216, 432 216',
    'M176 336 C 290 352, 330 282, 432 282'];
  const env = (i, verb, col, delay) => `<g>
      <g><rect x="-20" y="-13" width="40" height="26" rx="3" fill="${C.w}"/><path d="M-20 -13 L0 3 L20 -13" fill="none" stroke="${C.g}" stroke-width="1.6"/>
      <rect x="-22" y="16" width="44" height="15" rx="7.5" fill="${col}"/><text x="0" y="27" text-anchor="middle" font-size="10" font-weight="800" fill="${C.k}" font-family="var(--f-mono)">${verb}</text></g>
      <animateMotion dur="4.5s" begin="${delay}s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;.45;1" calcMode="linear" path="${paths[i]}"/>
    </g>`;
  const resp = (i, delay) => `<g>
      <rect x="-26" y="-10" width="52" height="20" rx="10" fill="${C.t}"/><text x="0" y="4" text-anchor="middle" font-size="10" font-weight="800" fill="${C.k}" font-family="var(--f-mono)">200 OK</text>
      <animateMotion dur="4.5s" begin="${delay}s" repeatCount="indefinite" keyPoints="1;1;0;0" keyTimes="0;.5;.92;1" calcMode="linear" path="${paths[i]}"/>
    </g>`;
  // kqueue: ready socket events line up, the event loop takes the first one each turn (FIFO)
  const EV = [['ACCEPT','fd 3',C.d],['READ','fd 5 GET',C.t],['READ','fd 6 POST',C.t],
              ['WRITE','fd 5 200',C.a],['READ','fd 7 DELETE',C.t],['WRITE','fd 6 201',C.a]];
  const S = 38, BOT = 352, n = EV.length, D = 1.2, P = .75;
  let chips = '';
  for(let k=0;k<n+8;k++){
    const [verb, info, col] = EV[k % n], y = BOT - k*S;
    chips += `<g transform="translate(456 ${y})">
      <rect width="132" height="30" rx="6" fill="${C.s1}" stroke="${C.s4}" stroke-width="1.2"/>
      <rect x="5" y="6" width="46" height="18" rx="4" fill="${col}"/>
      <text x="28" y="18.5" text-anchor="middle" font-size="9" font-weight="800" fill="${col===C.d? C.w : C.k}" font-family="var(--f-mono)">${verb}</text>
      <text x="58" y="19" font-size="10" fill="${C.w}" font-family="var(--f-mono)">${info}</text>
    </g>`;
  }
  const vals = [], kt = [];
  for(let i=0;i<n;i++){ vals.push(`0 ${i*S}`, `0 ${i*S}`); kt.push((i*D)/(n*D), (i*D+P)/(n*D)); }
  vals.push(`0 ${n*S}`); kt.push(1);
  const rack = `
  <text x="456" y="100" fill="${C.w}" font-size="12" font-weight="700" font-family="var(--f-mono)">kqueue</text>
  <text x="588" y="100" text-anchor="end" fill="${C.t}" font-size="10" font-weight="700" font-family="var(--f-mono)">FIFO</text>
  <path d="M522 108 v10" stroke="${C.g}" stroke-width="1.5" marker-end="url(#ws-arr)"/>
  <rect x="450" y="106" width="144" height="236" rx="8" fill="${C.k}" fill-opacity=".35" stroke="${C.s3}" stroke-dasharray="3 4"/>
  <g clip-path="url(#ws-q)">
    <g>${chips}<animateTransform attributeName="transform" type="translate" dur="${n*D}s" repeatCount="indefinite"
       values="${vals.join(';')}" keyTimes="${kt.map(t=>t.toFixed(4)).join(';')}"/></g>
  </g>
  <rect x="450" y="346" width="144" height="42" rx="8" fill="none" stroke="${C.a}" stroke-width="2"/>
  <text x="522" y="401" text-anchor="middle" fill="${C.a}" font-size="9.5" font-weight="700" font-family="var(--f-mono)">event loop handles it</text>
  `;
  const body = `
  <path d="${paths[0]}" fill="none" stroke="${C.s4}" stroke-width="2" stroke-dasharray="4 8"/>
  <path d="${paths[1]}" fill="none" stroke="${C.s4}" stroke-width="2" stroke-dasharray="4 8"/>
  <path d="${paths[2]}" fill="none" stroke="${C.s4}" stroke-width="2" stroke-dasharray="4 8"/>
  ${browser(26,50,'localhost:8080/',C.d)}
  ${browser(26,170,'/upload',C.a)}
  ${browser(26,290,'/cgi-bin/hi.py',C.t)}
  <!-- server tower -->
  <rect x="432" y="40" width="180" height="370" rx="14" fill="${C.s2}" stroke="${C.s4}" stroke-width="3"/>
  <rect x="446" y="54" width="152" height="26" rx="6" fill="${C.d}"/>
  <text x="522" y="72" text-anchor="middle" fill="${C.w}" font-size="13" font-weight="700" font-family="var(--f-mono)">webserv</text>
  ${rack}
  <ellipse cx="522" cy="420" rx="110" ry="8" fill="${C.k}" opacity=".6"/>
  ${env(0,'GET',C.a,0)}${env(1,'POST',C.a,-1.5)}${env(2,'DELETE',C.a,-3)}
  ${resp(0,0)}${resp(1,-1.5)}${resp(2,-3)}
  `;
  return svg('ws', 'Webserv: three browsers send GET, POST and DELETE requests; inside the server, kqueue lines up ready socket events and the event loop handles the first one each turn', body,
    `<clipPath id="ws-q"><rect x="450" y="110" width="144" height="276"/></clipPath>
     <marker id="ws-arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="${C.g}"/></marker>`);
};

/* ---------- Inception: a ship carrying one container per service ---------- */
ART.inception = () => {
  const box = (x,y,w,label,col,lock) => {
    let ribs=''; for(let i=10;i<w-6;i+=9) ribs += `<line x1="${x+i}" y1="${y+6}" x2="${x+i}" y2="${y+46}" stroke="${C.k}" stroke-opacity=".25" stroke-width="2"/>`;
    return `<g><rect x="${x}" y="${y}" width="${w}" height="52" rx="3" fill="${col}"/>${ribs}
      <rect x="${x}" y="${y}" width="${w}" height="52" rx="3" fill="none" stroke="${C.k}" stroke-opacity=".5" stroke-width="2"/>
      <rect x="${x+w/2-38}" y="${y+16}" width="76" height="20" rx="3" fill="${C.k}" fill-opacity=".75"/>
      <text x="${x+w/2}" y="${y+30.5}" text-anchor="middle" fill="${C.w}" font-size="12" font-weight="700" font-family="var(--f-mono)">${label}</text>
      ${lock? `<g transform="translate(${x+w-22} ${y+10})"><path d="M3 8 v-3 a5 5 0 0 1 10 0 v3" fill="none" stroke="${C.k}" stroke-width="2.2"/><rect x="0" y="7" width="16" height="12" rx="2" fill="${C.k}"/></g>`:''}
    </g>`;
  };
  const wave = (y, col, op, cls) => `<g class="${cls}"><path d="M-80 ${y} ${Array.from({length:15},(_,i)=>`q 30 -12 60 0 t 60 0`).join(' ')} V440 H-80 Z" fill="${col}" fill-opacity="${op}"/></g>`;
  const body = `
  ${dust(11, 70, [0,0,640,250])}
  <circle cx="540" cy="80" r="34" fill="${C.w}" fill-opacity=".92"/>
  <circle cx="528" cy="72" r="7" fill="${C.g}" fill-opacity=".35"/><circle cx="552" cy="92" r="5" fill="${C.g}" fill-opacity=".35"/><circle cx="548" cy="66" r="3" fill="${C.g}" fill-opacity=".35"/>
  ${wave(330, C.d, .55, 'wave2')}
  <g transform="translate(-70 -62) scale(1.22)"><g class="ship">
    <!-- containers -->
    ${box(120,150,128,'mariadb',C.d,false)}${box(252,150,128,'redis',C.t,false)}
    ${box(120,202,128,'nginx',C.a,true)}${box(252,202,128,'wordpress',C.w,false)}${box(384,202,92,'ftp',C.g,false)}
    <!-- bridge -->
    <rect x="404" y="140" width="66" height="62" rx="4" fill="${C.s3}" stroke="${C.s4}" stroke-width="2"/>
    <rect x="412" y="150" width="14" height="12" rx="2" fill="${C.a}" class="blink"/><rect x="430" y="150" width="14" height="12" rx="2" fill="${C.a}" fill-opacity=".7"/><rect x="448" y="150" width="14" height="12" rx="2" fill="${C.a}" fill-opacity=".4"/>
    <rect x="428" y="118" width="10" height="22" fill="${C.s4}"/><rect x="424" y="112" width="18" height="6" rx="2" fill="${C.t}"/>
    <g class="smoke"><circle cx="433" cy="100" r="7" fill="${C.g}" fill-opacity=".35"/><circle cx="446" cy="86" r="9" fill="${C.g}" fill-opacity=".25"/><circle cx="462" cy="70" r="11" fill="${C.g}" fill-opacity=".15"/></g>
    <!-- hull -->
    <path d="M70 254 H560 L520 330 H112 Z" fill="${C.s2}" stroke="${C.s4}" stroke-width="3"/>
    <path d="M84 276 H552" stroke="${C.t}" stroke-width="5"/>
    <text x="150" y="312" fill="${C.w}" fill-opacity=".85" font-size="18" font-weight="700" font-family="var(--f-mono)" letter-spacing="2">INCEPTION</text>
    <circle cx="470" cy="300" r="6" fill="none" stroke="${C.g}" stroke-width="2"/><circle cx="494" cy="300" r="6" fill="none" stroke="${C.g}" stroke-width="2"/>
    <!-- volume barrels -->
    <g transform="translate(86 214)"><rect width="26" height="40" rx="4" fill="${C.a}" fill-opacity=".85"/><line x1="0" y1="12" x2="26" y2="12" stroke="${C.k}" stroke-opacity=".4" stroke-width="2"/><line x1="0" y1="28" x2="26" y2="28" stroke="${C.k}" stroke-opacity=".4" stroke-width="2"/></g>
  </g></g>
  ${wave(342, C.d, .9, 'wave1')}
  ${wave(372, '#16302f', 1, 'wave3')}
  <text x="40" y="420" fill="${C.t}" font-size="13" font-family="var(--f-mono)">docker compose up</text>
  <rect x="190" y="410" width="8" height="13" fill="${C.t}" class="caret"/>
  `;
  return svg('in', 'Inception: a ship at night carrying containers labelled nginx, wordpress, mariadb, redis and ftp', body);
};

/* ---------- minishell: a terminal above real pipes between processes ---------- */
ART.minishell = () => {
  const cmd = 'cat notes.txt | grep todo | wc -l > count';
  const tank = (x,label,sub) => `<g transform="translate(${x} 268)">
      <rect x="-48" y="0" width="96" height="74" rx="12" fill="${C.s2}" stroke="${C.s4}" stroke-width="3"/>
      <rect x="-40" y="40" width="80" height="26" rx="6" fill="${C.t}" fill-opacity=".25"/>
      <rect x="-40" y="40" width="80" height="26" rx="6" fill="${C.t}" fill-opacity=".35" class="slosh"/>
      <text x="0" y="28" text-anchor="middle" fill="${C.w}" font-size="16" font-weight="700" font-family="var(--f-mono)">${label}</text>
      <text x="0" y="96" text-anchor="middle" fill="${C.g}" font-size="11" font-family="var(--f-mono)">${sub}</text>
    </g>`;
  const pipe = d => `<path d="${d}" fill="none" stroke="${C.s4}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d}" fill="none" stroke="${C.s3}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d}" fill="none" stroke="${C.t}" stroke-width="4" stroke-linecap="round" stroke-dasharray="6 14" class="flow"/>`;
  const body = `
  <!-- terminal -->
  <rect x="36" y="28" width="568" height="170" rx="14" fill="#08090a" stroke="${C.s4}" stroke-width="2.5"/>
  <rect x="36" y="28" width="568" height="30" rx="14" fill="${C.s2}"/><rect x="36" y="44" width="568" height="14" fill="${C.s2}"/>
  <circle cx="58" cy="43" r="5" fill="${C.a}"/><circle cx="76" cy="43" r="5" fill="${C.t}"/><circle cx="94" cy="43" r="5" fill="${C.g}"/>
  <text x="320" y="48" text-anchor="middle" fill="${C.g}" font-size="12" font-family="var(--f-mono)">minishell</text>
  <text x="56" y="92" font-size="15" font-family="var(--f-mono)" fill="${C.a}">minishell$ <tspan fill="${C.g}">export TODO=yes</tspan></text>
  <text x="56" y="120" font-size="15" font-family="var(--f-mono)" fill="${C.a}">minishell$</text>
  <text x="155" y="120" font-size="15" font-family="var(--f-mono)" fill="${C.w}" clip-path="url(#ms-type)">${cmd}</text>
  <text x="56" y="148" font-size="15" font-family="var(--f-mono)" fill="${C.a}" class="after-type">minishell$ <tspan fill="${C.w}">cat count</tspan></text>
  <text x="56" y="176" font-size="15" font-family="var(--f-mono)" fill="${C.t}" class="after-type2">3</text>
  <!-- ctrl-c key -->
  <g transform="translate(540 136)">
    <rect width="46" height="40" rx="7" fill="${C.s3}"/><rect x="0" y="0" width="46" height="34" rx="7" fill="${C.s4}"/>
    <text x="23" y="23" text-anchor="middle" fill="${C.w}" font-size="13" font-weight="700" font-family="var(--f-mono)">^C</text>
  </g>
  <!-- the pipes -->
  ${pipe('M110 198 V 268')}
  ${pipe('M158 305 H 272')}
  ${pipe('M368 305 H 434')}
  ${pipe('M530 305 H 556')}
  ${tank(110,'cat','fork + execve')}
  ${tank(320,'grep','fork + execve')}
  ${tank(482,'wc','fork + execve')}
  <!-- the file -->
  <g transform="translate(560 276)"><path d="M0 0 h30 l12 12 v46 h-42 z" fill="${C.w}"/><path d="M30 0 v12 h12" fill="${C.g}"/>
    <text x="21" y="40" text-anchor="middle" fill="${C.k}" font-size="10" font-weight="700" font-family="var(--f-mono)">count</text></g>
  <text x="215" y="296" text-anchor="middle" fill="${C.a}" font-size="13" font-weight="700" font-family="var(--f-mono)">|</text>
  <text x="401" y="296" text-anchor="middle" fill="${C.a}" font-size="13" font-weight="700" font-family="var(--f-mono)">|</text>
  <text x="540" y="296" fill="${C.a}" font-size="13" font-weight="700" font-family="var(--f-mono)">&gt;</text>
  `;
  return svg('ms', 'minishell: a terminal running cat, grep and wc, drawn below as three tanks joined by pipes that flow into a file', body,
    `<clipPath id="ms-type"><rect class="typer" x="150" y="104" width="400" height="24"/></clipPath>`);
};

/* ---------- NFL stats: a field, a thrown ball, the model's result ---------- */
ART.nfl = () => {
  // field in perspective: top edge narrower than bottom
  const T = {y:150, l:150, r:490}, B = {y:420, l:-20, r:660};
  const at = (u, v) => { // u: 0..1 across, v: 0..1 down
    const y = T.y + (B.y - T.y) * v, l = T.l + (B.l - T.l) * v, r = T.r + (B.r - T.r) * v;
    return [l + (r - l) * u, y];
  };
  let lines = '';
  for(let i=0;i<=10;i++){
    const u = i/10, [x1,y1] = at(u,0), [x2,y2] = at(u,1);
    lines += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.w}" stroke-opacity="${i%5===0?.7:.3}" stroke-width="${i%5===0?2.5:1.5}"/>`;
  }
  for(let v=.08; v<1; v+=.12){ const [a1,b1] = at(0.03,v), [a2,b2] = at(.97,v); lines += `<line x1="${a1}" y1="${b1}" x2="${a2}" y2="${b2}" stroke="${C.w}" stroke-opacity=".08"/>`; }
  const nums = [10,20,30,40,50,40,30,20,10].map((n,i)=>{ const [x,y] = at((i+1)/10, .78); return `<text x="${x}" y="${y}" text-anchor="middle" fill="${C.w}" fill-opacity=".45" font-size="15" font-weight="700" font-family="var(--f-body)">${n}</text>`; }).join('');
  const [q1x,q1y] = at(.18,.55), [q2x,q2y] = at(.82,.35);
  const arc = `M${q1x} ${q1y} Q ${(q1x+q2x)/2} 40 ${q2x} ${q2y}`;
  const bars = [['turnovers',1,C.a],['',.55,C.t],['',.42,C.t],['',.3,C.g]];
  const body = `
  ${dust(17, 30, [0,0,640,140])}
  <path d="M${T.l} ${T.y} L${T.r} ${T.y} L${B.r} ${B.y} L${B.l} ${B.y} Z" fill="${C.d}"/>
  <path d="M${T.l} ${T.y} L${T.l+34} ${T.y} L${B.l+70} ${B.y} L${B.l} ${B.y} Z" fill="#1f3a3a"/>
  <path d="M${T.r-34} ${T.y} L${T.r} ${T.y} L${B.r} ${B.y} L${B.r-70} ${B.y} Z" fill="#1f3a3a"/>
  ${lines}${nums}
  <!-- goal posts -->
  <g stroke="${C.a}" stroke-width="4" fill="none" stroke-linecap="round"><path d="M320 150 V120 M296 120 H344 M296 120 V78 M344 120 V78"/></g>
  <path d="${arc}" fill="none" stroke="${C.w}" stroke-opacity=".5" stroke-width="2" stroke-dasharray="3 9"/>
  <ellipse cx="${q1x}" cy="${q1y+6}" rx="18" ry="5" fill="${C.k}" opacity=".5"/>
  <g>
    <g><ellipse rx="17" ry="10" fill="${C.a}"/><path d="M-6 0 H6 M-4 -3 V3 M0 -3 V3 M4 -3 V3" stroke="${C.k}" stroke-width="1.6"/><path d="M-17 0 Q-13 -6 -9 -8 M17 0 Q13 6 9 8" stroke="${C.k}" stroke-opacity=".5" stroke-width="1.4" fill="none"/></g>
    <animateMotion dur="3.6s" repeatCount="indefinite" rotate="auto" path="${arc}" keyPoints="0;1;1" keyTimes="0;.8;1" calcMode="linear"/>
  </g>
  <!-- scoreboard -->
  <g transform="translate(36 30)">
    <rect width="190" height="92" rx="12" fill="${C.s2}" stroke="${C.s4}" stroke-width="2"/>
    <text x="16" y="28" fill="${C.g}" font-size="12" font-family="var(--f-body)">season 2021, who wins?</text>
    <text x="16" y="74" fill="${C.a}" font-size="44" font-weight="800" font-family="var(--f-mono)">88.8%</text>
  </g>
  <g transform="translate(436 26)">
    <rect width="168" height="112" rx="12" fill="${C.s2}" stroke="${C.s4}" stroke-width="2"/>
    <text x="14" y="26" fill="${C.g}" font-size="12" font-family="var(--f-body)">what matters most</text>
    <text x="14" y="50" fill="${C.a}" font-size="13" font-weight="700" font-family="var(--f-body)">turnovers</text>
    ${bars.map((b,i)=>`<rect x="14" y="${58+i*12}" width="140" height="6" rx="3" fill="${C.s3}"/>
      <rect x="14" y="${58+i*12}" width="${140*b[1]}" height="6" rx="3" fill="${b[2]}" class="grow" style="animation-delay:${i*.15}s"/>`).join('')}
  </g>
  `;
  return svg('nf', 'NFL stats: a football thrown across a field, a scoreboard showing 88.8% accuracy, and bars where turnovers weigh most', body);
};

/* ---------- NL2SQL: a question goes in, SQL comes out, the database answers ---------- */
ART.nl2sql = () => {
  const sql = ['SELECT c.name, COUNT(*)', 'FROM customers c', 'JOIN orders o ON o.cid = c.id', "WHERE o.day >= '2026-05-01'", 'GROUP BY c.name;'];
  const body = `
  ${dust(23, 30)}
  <!-- question -->
  <g class="bob">
    <path d="M30 40 h250 a14 14 0 0 1 14 14 v44 a14 14 0 0 1 -14 14 h-200 l-22 18 l4 -18 h-32 a14 14 0 0 1 -14 -14 v-44 a14 14 0 0 1 14 -14 z" fill="${C.w}"/>
    <text x="44" y="70" fill="${C.k}" font-size="16" font-weight="700" font-family="var(--f-body)">Who ordered the most</text>
    <text x="44" y="92" fill="${C.k}" font-size="16" font-weight="700" font-family="var(--f-body)">since May?</text>
  </g>
  <!-- agent -->
  <g transform="translate(96 214)">
    <line x1="0" y1="-52" x2="0" y2="-38" stroke="${C.g}" stroke-width="3"/><circle cx="0" cy="-56" r="6" fill="${C.a}" class="blink"/>
    <rect x="-46" y="-38" width="92" height="72" rx="20" fill="${C.s3}" stroke="${C.g}" stroke-width="2"/>
    <rect x="-34" y="-24" width="68" height="34" rx="12" fill="#0a1414"/>
    <g class="eyes"><circle cx="-14" cy="-7" r="6" fill="${C.t}"/><circle cx="14" cy="-7" r="6" fill="${C.t}"/></g>
    <rect x="-14" y="18" width="28" height="5" rx="2.5" fill="${C.g}"/>
    <rect x="-30" y="38" width="60" height="40" rx="12" fill="${C.s3}" stroke="${C.g}" stroke-width="2"/>
    <circle cx="0" cy="58" r="7" fill="${C.a}"/>
  </g>
  <path d="M96 134 V150" stroke="${C.g}" stroke-width="2" stroke-dasharray="3 5"/>
  <path d="M150 214 C 190 214, 190 170, 222 170" fill="none" stroke="${C.a}" stroke-width="2.5" stroke-dasharray="5 7" class="flow"/>
  <!-- sql card -->
  <g transform="translate(222 120)">
    <rect width="392" height="150" rx="12" fill="#08090a" stroke="${C.s4}" stroke-width="2"/>
    <text x="16" y="24" fill="${C.g}" font-size="11" font-family="var(--f-mono)">query.sql</text>
    ${sql.map((l,i)=>`<text x="16" y="${52+i*21}" font-size="13.5" font-family="var(--f-mono)" fill="${C.w}" class="line-in" style="animation-delay:${.3+i*.35}s">${l.replace(/^(SELECT|FROM|JOIN|WHERE|GROUP BY)/, `<tspan fill="${C.a}">$1</tspan>`).replace(/ (ON|COUNT)/,' <tspan fill="'+C.t+'">$1</tspan>')}</text>`).join('')}
  </g>
  <!-- database -->
  <g transform="translate(300 300)">
    ${[0,1,2].map(i=>`<path d="M0 ${i*30} v26 a54 14 0 0 0 108 0 v-26" fill="${i===1?C.d:C.s3}" stroke="${C.g}" stroke-opacity=".6" stroke-width="2"/>`).join('')}
    <ellipse cx="54" cy="0" rx="54" ry="14" fill="${C.s4}" stroke="${C.g}" stroke-opacity=".6" stroke-width="2"/>
    <circle cx="90" cy="44" r="3" fill="${C.a}" class="blink"/><circle cx="90" cy="74" r="3" fill="${C.t}" class="blink" style="animation-delay:-.6s"/>
  </g>
  <path d="M418 270 V300 Q418 316 404 320" fill="none" stroke="${C.a}" stroke-width="2.5" stroke-dasharray="5 7" class="flow"/>
  <!-- self-correction loop -->
  <path d="M296 350 C 200 380, 120 360, 100 302" fill="none" stroke="${C.t}" stroke-width="2" stroke-dasharray="4 6"/>
  <path d="M94 312 L100 300 L108 311" fill="none" stroke="${C.t}" stroke-width="2"/>
  <text x="150" y="392" fill="${C.t}" font-size="12.5" font-family="var(--f-body)" font-weight="600">on error: read it, fix the query, retry</text>
  <!-- result -->
  <g transform="translate(450 300)">
    <rect width="164" height="112" rx="10" fill="${C.s2}" stroke="${C.s4}" stroke-width="2"/>
    <text x="12" y="22" fill="${C.g}" font-size="11" font-family="var(--f-mono)">name</text><text x="150" y="22" text-anchor="end" fill="${C.g}" font-size="11" font-family="var(--f-mono)">orders</text>
    ${[['Salma',14],['Youssef',11],['Imane',9]].map((r,i)=>`<rect x="6" y="${32+i*25}" width="152" height="21" rx="4" fill="${i===0?C.a:C.s3}" fill-opacity="${i===0?.9:1}" class="row-in" style="animation-delay:${2.2+i*.2}s"/>
      <text x="12" y="${47+i*25}" fill="${i===0?C.k:C.w}" font-size="12" font-family="var(--f-mono)" class="row-in" style="animation-delay:${2.2+i*.2}s">${r[0]}</text>
      <text x="150" y="${47+i*25}" text-anchor="end" fill="${i===0?C.k:C.w}" font-size="12" font-family="var(--f-mono)" class="row-in" style="animation-delay:${2.2+i*.2}s">${r[1]}</text>`).join('')}
  </g>
  `;
  return svg('nl', 'NL2SQL: a plain question goes to an agent, which writes SQL, runs it on the database and returns a table', body);
};

/* ---------- ML lab: a scatter plot with a learned boundary, and a decision tree ---------- */
ART.ml = () => {
  const r = rng(42); let pts = '';
  const gauss = () => (r()+r()+r()-1.5);
  for(let i=0;i<46;i++){
    const a = i%2===0;
    const cx = a ? 120 + gauss()*90 : 270 + gauss()*90, cy = a ? 300 + gauss()*80 : 160 + gauss()*80;
    if(cx<54||cx>370||cy<60||cy>380) continue;
    pts += a ? `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="6" fill="${C.a}" class="pop" style="animation-delay:${(i*.03).toFixed(2)}s"/>`
             : `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5.5" fill="none" stroke="${C.t}" stroke-width="2.5" class="pop" style="animation-delay:${(i*.03).toFixed(2)}s"/>`;
  }
  const node = (x,y,t,col=C.s3) => `<g transform="translate(${x} ${y})"><rect x="-44" y="-15" width="88" height="30" rx="15" fill="${col}" stroke="${C.g}" stroke-opacity=".5" stroke-width="1.5"/><text y="4.5" text-anchor="middle" fill="${C.w}" font-size="11.5" font-family="var(--f-mono)">${t}</text></g>`;
  const leaf = (x,y,col,fill) => `<rect x="${x-13}" y="${y-13}" width="26" height="26" rx="6" fill="${fill?col:'none'}" stroke="${col}" stroke-width="2.5"/>`;
  const body = `
  <!-- plot -->
  <rect x="40" y="40" width="340" height="356" rx="12" fill="${C.s2}" stroke="${C.s4}" stroke-width="2"/>
  ${[1,2,3,4,5].map(i=>`<line x1="${40+i*57}" y1="52" x2="${40+i*57}" y2="384" stroke="${C.s3}"/><line x1="52" y1="${40+i*59}" x2="368" y2="${40+i*59}" stroke="${C.s3}"/>`).join('')}
  <path d="M60 110 C 150 140, 170 250, 360 330 L360 384 L52 384 L52 110 Z" fill="${C.a}" fill-opacity=".06"/>
  ${pts}
  <path d="M60 110 C 150 140, 170 250, 360 330" fill="none" stroke="${C.w}" stroke-width="3" stroke-linecap="round" class="draw" pathLength="1"/>
  <text x="56" y="420" fill="${C.g}" font-size="12" font-family="var(--f-body)">feature 1</text>
  <text x="26" y="380" fill="${C.g}" font-size="12" font-family="var(--f-body)" transform="rotate(-90 26 380)">feature 2</text>
  <!-- tree -->
  <g stroke="${C.g}" stroke-opacity=".6" stroke-width="2" fill="none">
    <path d="M510 92 L456 166 M510 92 L566 166 M456 182 L424 252 M456 182 L490 252 M566 182 L600 252 M566 182 L540 252 M490 268 L470 330 M490 268 L512 330"/>
  </g>
  ${node(510,80,'x1 &lt; 4.2',C.d)}${node(456,172,'x2 &lt; 1.7')}${node(566,172,'x1 &lt; 7.9')}${node(490,258,'x2 &lt; 3.1')}
  ${leaf(424,262,C.a,true)}${leaf(600,262,C.t,false)}${leaf(540,262,C.t,false)}${leaf(470,342,C.a,true)}${leaf(512,342,C.t,false)}
  <text x="420" y="400" fill="${C.t}" font-size="13" font-family="var(--f-body)" font-weight="600">train, then test on unseen data</text>
  `;
  return svg('ml', 'Machine learning lab: amber and teal points split by a curved decision boundary, next to a small decision tree', body);
};

/* ---------- so_long: a pixel map with coins, a hero and the exit ---------- */
ART.solong = () => {
  const map = [
    '1111111111111111',
    '1000000010000001',
    '10C1110010111C01',
    '1000010000100001',
    '1011010111101101',
    '1P0000000C0000E1',
    '1011110110111101',
    '1000000C10000001',
    '1111111111111111'];
  const S = 36, ox = 32, oy = 74;
  let tiles = '';
  map.forEach((row,y)=>[...row].forEach((ch,x)=>{
    const X = ox + x*S, Y = oy + y*S;
    if(ch==='1') tiles += `<g><rect x="${X}" y="${Y}" width="${S}" height="${S}" fill="${C.s3}"/>
      <path d="M${X} ${Y+12} H${X+S} M${X} ${Y+24} H${X+S} M${X+12} ${Y} V${Y+12} M${X+28} ${Y+12} V${Y+24} M${X+12} ${Y+24} V${Y+S}" stroke="${C.s1}" stroke-width="2"/>
      <rect x="${X}" y="${Y}" width="${S}" height="3" fill="${C.s4}"/></g>`;
    else tiles += `<rect x="${X}" y="${Y}" width="${S}" height="${S}" fill="${(x+y)%2?'#121416':'#15181a'}"/>`;
  }));
  const coin = (cx,cy,i) => `<g class="coin coin${i}"><g class="bob-s"><circle cx="${cx}" cy="${cy}" r="9" fill="${C.a}"/><circle cx="${cx}" cy="${cy}" r="5.5" fill="none" stroke="#c98f00" stroke-width="2"/><rect x="${cx-4}" y="${cy-6}" width="2.5" height="5" fill="${C.w}" opacity=".8"/></g></g>`;
  const cpos = []; let exit = '';
  map.forEach((row,y)=>[...row].forEach((ch,x)=>{
    if(ch==='C') cpos.push([ox+x*S+S/2, oy+y*S+S/2]);
    if(ch==='E') exit = `<g transform="translate(${ox+x*S} ${oy+y*S})"><rect x="4" y="2" width="28" height="32" fill="${C.d}"/><rect x="8" y="6" width="20" height="28" fill="${C.t}" class="exit-glow"/><rect x="22" y="18" width="3" height="3" fill="${C.k}"/></g>`;
  }));
  // pixel hero, 8x8 grid scaled 3.5
  const hero = ['..aaaa..','.aaaaaa.','.awkkwa.','.aaaaaa.','..tttt..','.tttttt.','..t..t..','.kk..kk.'];
  const col = {a:C.a, w:C.w, k:C.k, t:C.t};
  let h = ''; hero.forEach((r,y)=>[...r].forEach((c,x)=>{ if(c!=='.') h += `<rect x="${x*3.5}" y="${y*3.5}" width="3.6" height="3.6" fill="${col[c]}"/>`; }));
  // the walk: waypoints in tiles, one move per tile, coins vanish when reached
  const way = [[1,5],[1,3],[2,3],[2,2],[2,3],[1,3],[1,5],[6,5],[6,7],[7,7],[6,7],[6,5],[11,5],[11,3],[13,3],[13,2],[13,3],[14,3],[14,5]];
  const steps = [way[0]];
  for(let i=1;i<way.length;i++){ let [x,y] = steps[steps.length-1]; const [tx,ty] = way[i];
    while(x!==tx||y!==ty){ x += Math.sign(tx-x); y += Math.sign(ty-y); steps.push([x,y]); } }
  const N = steps.length - 1, hold = 6, total = N + hold, dur = total * .32;
  let kf = '@keyframes sl-walk{' + steps.map(([x,y],i)=>`${(i/total*100).toFixed(2)}%{transform:translate(${(x-1)*S}px,${(y-5)*S}px)}`).join('') + `100%{transform:translate(${(steps[N][0]-1)*S}px,${(steps[N][1]-5)*S}px)}}`;
  const coinAt = [[2,2],[13,2],[9,5],[7,7]].map(([cx,cy])=>steps.findIndex(([x,y])=>x===cx&&y===cy));
  coinAt.forEach((k,i)=>{ const p = (k/total*100).toFixed(2); kf += `@keyframes sl-c${i}{0%,${p}%{opacity:1;transform:none}${(+p+1.5).toFixed(2)}%,99%{opacity:0;transform:translateY(-14px)}100%{opacity:1}}`; });
  kf += `.hero-walk{animation:sl-walk ${dur}s steps(1,end) infinite}` + coinAt.map((k,i)=>`.coin${i}{animation:sl-c${i} ${dur}s linear infinite}`).join('');
  // the enemy: every time it moves it runs BFS from itself to the hero and takes the first step of the shortest path
  const free = (x,y) => map[y] && map[y][x] && map[y][x] !== '1';
  const bfs = (from, to) => {
    const key = (x,y) => y*100+x, prev = new Map([[key(...from), null]]), q = [from], seen = [];
    while(q.length){ const [x,y] = q.shift(); seen.push([x,y]);
      if(x===to[0] && y===to[1]) break;
      for(const [dx,dy] of [[0,-1],[1,0],[0,1],[-1,0]]){ const nx=x+dx, ny=y+dy;
        if(free(nx,ny) && !prev.has(key(nx,ny))){ prev.set(key(nx,ny), [x,y]); q.push([nx,ny]); } } }
    const path = []; let c = to; while(c){ path.unshift(c); c = prev.get(key(...c)); }
    return {path, seen};
  };
  const EVERY = 2;                       // the enemy moves once for every two hero moves
  let en = [12,1]; const enemy = [], plans = [];
  for(let i=0;i<=N;i++){
    if(i>0 && i%EVERY===0){ const r = bfs(en, steps[i]); plans.push({i, from:en, ...r}); if(r.path.length>2) en = r.path[1]; }
    enemy.push(en);
  }
  const caught = steps.some((p,i)=>p[0]===enemy[i][0] && p[1]===enemy[i][1]);
  const tick = dur/total, kt = t => (t/dur).toFixed(4);
  const disc = (from,to) => `<animate attributeName="opacity" dur="${dur}s" repeatCount="indefinite" calcMode="discrete" values="0;1;0" keyTimes="0;${kt(from)};${kt(Math.min(to,dur-.001))}"/>`;
  const cx = x => ox + x*S + S/2, cy = y => oy + y*S + S/2;
  let plan = '';
  plans.forEach((p,k) => {
    const to = k+1 < plans.length ? plans[k+1].i*tick : N*tick;
    const flood = p.seen.map(([x,y])=>`M${ox+x*S+3} ${oy+y*S+3}h${S-6}v${S-6}h-${S-6}z`).join('');
    plan += `<g opacity="0"><path d="${flood}" fill="${C.t}" fill-opacity=".10"/>
      <polyline points="${(p.path.length>2?p.path.slice(1):p.path).map(([x,y])=>`${cx(x)},${cy(y)}`).join(' ')}" fill="none" stroke="${C.a}" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>
      ${mono(608,52,`BFS: ${Math.max(1,p.path.length-2)} tiles to you`,{s:15,c:C.t,a:'end'})}${disc(p.i*tick, to)}</g>`;
  });
  // ghost-like pixel enemy, 8x8
  const gh = ['..wwww..','.wwwwww.','wwwwwwww','wkkwwkkw','wktwwktw','wwwwwwww','wwwwwwww','w.ww.ww.'];
  const gcol = {w:C.w, k:C.k, t:C.t};
  let g = ''; gh.forEach((r,y)=>[...r].forEach((c,x)=>{ if(c!=='.') g += `<rect x="${x*3.5}" y="${y*3.5}" width="3.6" height="3.6" fill="${gcol[c]}"/>`; }));
  const ev = [], ek = [];
  enemy.forEach((p,i)=>{ ev.push(`${ox+p[0]*S+4} ${oy+p[1]*S+4}`); ek.push(kt(i*tick)); });
  const body = `
  <style>${kf}</style>
  <text x="32" y="52" fill="${C.w}" font-size="15" font-family="var(--f-mono)">moves:</text>
  ${steps.map((_,i)=>`<text x="94" y="52" fill="${C.a}" font-size="15" font-family="var(--f-mono)" opacity="0">${i}${disc(i*tick, i===N?dur:(i+1)*tick)}</text>`).join('')}
  <g opacity="1">${mono(608,52,'collect all, then exit',{s:15,c:C.g,a:'end'})}<animate attributeName="opacity" dur="${dur}s" repeatCount="indefinite" calcMode="discrete" values="1;0" keyTimes="0;${kt(plans[0].i*tick)}"/></g>
  <g opacity="0">${mono(608,52,'made it out',{s:15,c:C.a,a:'end'})}${disc(N*tick, dur)}</g>
  ${tiles}
  ${plan}
  ${cpos.map((p,i)=>coin(p[0],p[1],i)).join('')}
  ${exit}
  <g><animateTransform attributeName="transform" type="translate" dur="${dur}s" repeatCount="indefinite" calcMode="discrete" values="${ev.join(';')}" keyTimes="${ek.join(';')}"/>
    <ellipse cx="14" cy="30" rx="11" ry="3" fill="${C.k}" opacity=".5"/><g class="bob-s">${g}</g></g>
  <g class="hero-walk"><g transform="translate(${ox+S+4} ${oy+5*S+4})">${h}</g></g>
  ${sans(32,428,'Every move, the enemy runs BFS: the shortest-path idea from my problem solving.',{s:13,c:C.g})}
  `;
  if(caught) console.warn('so_long scene: enemy catches the hero');
  return svg('sl', 'so_long: a pixel hero collects coins and reaches the exit while a ghost enemy chases it; each move the enemy runs BFS over the map and follows the shortest path, shown as a dotted line', body);
};

/* ---------- Darkly: a magnifier finds the weakness in a login form ---------- */
ART.darkly = () => {
  const page = (rev) => `
    <rect x="70" y="60" width="380" height="300" rx="14" fill="${rev?'#0a1414':C.s2}" stroke="${C.s4}" stroke-width="2.5"/>
    <rect x="70" y="60" width="380" height="34" rx="14" fill="${rev?C.d:C.s3}"/><rect x="70" y="80" width="380" height="14" fill="${rev?C.d:C.s3}"/>
    <circle cx="92" cy="77" r="5" fill="${C.a}"/><circle cx="110" cy="77" r="5" fill="${C.t}"/><circle cx="128" cy="77" r="5" fill="${C.g}"/>
    <text x="260" y="140" text-anchor="middle" fill="${C.w}" font-size="22" font-weight="800" font-family="var(--f-body)">Sign in</text>
    <rect x="140" y="166" width="240" height="40" rx="8" fill="${rev?'#06100f':C.s1}" stroke="${rev?C.t:C.s4}" stroke-width="2"/>
    <rect x="140" y="222" width="240" height="40" rx="8" fill="${rev?'#06100f':C.s1}" stroke="${rev?C.t:C.s4}" stroke-width="2"/>
    ${rev ? `<text x="152" y="191" fill="${C.a}" font-size="14" font-family="var(--f-mono)">admin' OR 1=1 --</text>
             <text x="152" y="247" fill="${C.t}" font-size="14" font-family="var(--f-mono)">type="hidden" value=..</text>
             <path d="M120 300 l30 -14 l14 18 l26 -22 l18 10" fill="none" stroke="${C.a}" stroke-width="2.5"/>`
          : `<text x="152" y="191" fill="${C.g}" font-size="14" font-family="var(--f-body)">username</text>
             <text x="152" y="247" fill="${C.g}" font-size="14" font-family="var(--f-body)">password</text>`}
    <rect x="140" y="282" width="240" height="40" rx="8" fill="${C.a}"/>
    <text x="260" y="307" text-anchor="middle" fill="${C.k}" font-size="15" font-weight="800" font-family="var(--f-body)">${rev?'logged in as admin':'Log in'}</text>`;
  const path = 'M210 190 C 330 150, 370 260, 260 290 C 160 320, 120 230, 210 190';
  const body = `
  ${page(false)}
  <g clip-path="url(#dk-lens)">${page(true)}</g>
  <g>
    <circle r="70" fill="none" stroke="${C.w}" stroke-width="10"/>
    <circle r="70" fill="none" stroke="${C.k}" stroke-opacity=".3" stroke-width="2"/>
    <path d="M-40 -40 A56 56 0 0 1 -6 -56" fill="none" stroke="${C.w}" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/>
    <rect x="46" y="44" width="22" height="78" rx="9" fill="${C.a}" transform="rotate(-45 57 83)"/>
    <animateMotion dur="7s" repeatCount="indefinite" path="${path}"/>
  </g>
  <!-- terminal -->
  <g transform="translate(400 250)">
    <rect width="220" height="150" rx="12" fill="#08090a" stroke="${C.s4}" stroke-width="2"/>
    <text x="14" y="30" fill="${C.a}" font-size="12" font-family="var(--f-mono)">$ ./exploit.sh</text>
    <text x="14" y="54" fill="${C.g}" font-size="12" font-family="var(--f-mono)">POST /login ... 200</text>
    <text x="14" y="78" fill="${C.g}" font-size="12" font-family="var(--f-mono)">checking cookie ...</text>
    <text x="14" y="102" fill="${C.t}" font-size="12" font-family="var(--f-mono)">flag found</text>
    <text x="14" y="128" fill="${C.w}" font-size="12" font-family="var(--f-mono)">fix: escape input</text>
  </g>
  <!-- flag -->
  <g transform="translate(540 60)"><rect x="0" y="0" width="4" height="150" fill="${C.g}"/><path d="M4 4 h58 l-14 20 l14 20 h-58 z" fill="${C.a}" class="flag"/></g>
  `;
  return svg('dk', 'Darkly: a magnifying glass moves over a login form and reveals an injection; a terminal says flag found', body,
    `<clipPath id="dk-lens"><circle r="66"><animateMotion dur="7s" repeatCount="indefinite" path="${path}"/></circle></clipPath>`);
};

/* ---------- ChatRoom: one message, broadcast to everyone ---------- */
ART.chatroom = () => {
  const cx = 320, cy = 222, R = 160, n = 6;
  const people = Array.from({length:n},(_,i)=>{ const a = -Math.PI/2 + i*2*Math.PI/n; return [cx + Math.cos(a)*R*1.25, cy + Math.sin(a)*R]; });
  const cols = [C.a, C.t, C.w, C.d, C.t, C.a];
  const person = ([x,y],i) => `<g transform="translate(${x} ${y})">
      <circle r="30" fill="${C.s2}" stroke="${cols[i]}" stroke-width="3"/>
      <circle cy="-6" r="9" fill="${cols[i]===C.d?C.t:cols[i]}"/><path d="M-15 18 Q-14 4 0 4 Q14 4 15 18" fill="${cols[i]===C.d?C.t:cols[i]}"/>
    </g>`;
  const dur = 4;
  const msg = (from, to, begin, fill) => `<g><rect x="-16" y="-10" width="32" height="20" rx="8" fill="${fill}"/><circle cx="-7" cy="0" r="2" fill="${C.k}"/><circle cx="0" cy="0" r="2" fill="${C.k}"/><circle cx="7" cy="0" r="2" fill="${C.k}"/>
      <animateMotion dur="${dur}s" repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;${begin};${begin+.3};1" calcMode="linear" path="M${from[0]} ${from[1]} L${to[0]} ${to[1]}"/>
      <animate attributeName="opacity" dur="${dur}s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;${begin-.01};${begin};${begin+.3};${begin+.31};1"/>
    </g>`;
  let out = msg(people[0], [cx,cy], .05, C.a);
  people.slice(1).forEach(p => out += msg([cx,cy], p, .4, C.t));
  const body = `
  ${dust(31, 50)}
  ${people.map(p=>`<line x1="${cx}" y1="${cy}" x2="${p[0]}" y2="${p[1]}" stroke="${C.s4}" stroke-width="2" stroke-dasharray="3 6"/>`).join('')}
  <circle cx="${cx}" cy="${cy}" r="62" fill="${C.d}" fill-opacity=".35" class="pulse"/>
  <circle cx="${cx}" cy="${cy}" r="48" fill="${C.s2}" stroke="${C.t}" stroke-width="3"/>
  <text x="${cx}" y="${cy-4}" text-anchor="middle" fill="${C.w}" font-size="15" font-weight="700" font-family="var(--f-body)">room</text>
  <text x="${cx}" y="${cy+16}" text-anchor="middle" fill="${C.t}" font-size="11" font-family="var(--f-mono)">ws://</text>
  ${people.map(person).join('')}
  <g transform="translate(${people[0][0]+40} ${people[0][1]-26})">
    <rect width="104" height="30" rx="12" fill="${C.a}"/><text x="52" y="20" text-anchor="middle" fill="${C.k}" font-size="13" font-weight="700" font-family="var(--f-body)">hey everyone!</text>
  </g>
  ${out}
  `;
  return svg('ch', 'ChatRoom: six people around a room; one message goes to the room and out to everyone', body);
};

/* ---------- Taylor Swift lyrics: a record, half day, half night ---------- */
ART.taylor = () => {
  const words = [['sunshine',C.a,120,0],['golden',C.a,170,1.3],['daylight',C.a,90,2.6],['morning',C.a,150,3.9],
                 ['midnight',C.t,470,.6],['stars',C.t,540,1.9],['moonlight',C.t,500,3.2],['dark',C.t,560,4.5]];
  let grooves = ''; for(let r=58;r<150;r+=7) grooves += `<circle r="${r}" fill="none" stroke="${C.w}" stroke-opacity="${r%14?'.05':'.09'}"/>`;
  const body = `
  <rect x="320" width="320" height="440" fill="#08100f"/>
  ${dust(41, 40, [330,0,310,440])}
  <circle cx="90" cy="70" r="26" fill="${C.a}" fill-opacity=".9"/>
  ${[0,1,2,3,4,5,6,7].map(i=>`<line x1="90" y1="32" x2="90" y2="22" stroke="${C.a}" stroke-width="3" stroke-linecap="round" transform="rotate(${i*45} 90 70)"/>`).join('')}
  <path d="M560 46 a26 26 0 1 0 20 44 a22 22 0 1 1 -20 -44 z" fill="${C.w}" fill-opacity=".9"/>
  ${words.map(w=>`<text x="${w[2]}" y="400" fill="${w[1]}" font-size="18" font-family="var(--f-display)" font-style="italic" text-anchor="middle" class="drift" style="animation-delay:-${w[3]}s">${w[0]}</text>`).join('')}
  <!-- record -->
  <ellipse cx="320" cy="390" rx="150" ry="12" fill="${C.k}" opacity=".6"/>
  <g transform="translate(320 220)">
    <g class="spin-slow">
      <circle r="156" fill="#0c0d0e" stroke="${C.s3}" stroke-width="2"/>
      ${grooves}
      <path d="M-120 -96 A154 154 0 0 1 -40 -148" fill="none" stroke="${C.w}" stroke-opacity=".12" stroke-width="10" stroke-linecap="round"/>
      <path d="M0 -54 A54 54 0 0 0 0 54 Z" fill="${C.a}"/>
      <path d="M0 -54 A54 54 0 0 1 0 54 Z" fill="${C.d}"/>
      <circle cx="-26" cy="0" r="12" fill="none" stroke="${C.k}" stroke-width="3"/>
      <path d="M24 -14 a14 14 0 1 0 8 24 a11 11 0 1 1 -8 -24 z" fill="${C.w}"/>
      <circle r="5" fill="${C.k}"/>
    </g>
  </g>
  <!-- tone arm -->
  <g transform="translate(520 80)">
    <circle r="16" fill="${C.s3}" stroke="${C.g}" stroke-width="2"/><circle r="5" fill="${C.g}"/>
    <path d="M0 0 L-20 150 L-40 178" fill="none" stroke="${C.g}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="-52" y="170" width="22" height="14" rx="3" fill="${C.w}" transform="rotate(30 -41 177)"/>
  </g>
  <text x="160" y="112" text-anchor="middle" fill="${C.a}" font-size="15" font-family="var(--f-body)" font-weight="700">day</text>
  <text x="480" y="112" text-anchor="middle" fill="${C.t}" font-size="15" font-family="var(--f-body)" font-weight="700">night</text>
  `;
  return svg('ts', 'Taylor Swift lyrics: a spinning record split into day and night, with words like sunshine and midnight drifting up', body);
};

/* ---------- Experience: an agent with its tools ---------- */
ART.oracle = () => {
  const tools = [
    ['inspect schema', `<circle cx="-3" cy="-3" r="9" fill="none" stroke="${C.k}" stroke-width="3.5"/><path d="M4 4 L11 11" stroke="${C.k}" stroke-width="4" stroke-linecap="round"/>`, C.t],
    ['run query', `<path d="M-6 -10 L10 0 L-6 10 Z" fill="${C.k}"/>`, C.a],
    ['fix the error', `<path d="M-9 9 L4 -4 M2 -10 a7 7 0 1 0 8 8 l-4 -1 l-2 -2 z" fill="none" stroke="${C.k}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`, C.w]];
  const body = `
  ${dust(57, 50)}
  <ellipse cx="320" cy="220" rx="210" ry="130" fill="none" stroke="${C.s4}" stroke-width="2" stroke-dasharray="4 8"/>
  <g transform="translate(320 220)">
    <circle r="96" fill="${C.d}" fill-opacity=".3" class="pulse"/>
    <line x1="0" y1="-74" x2="0" y2="-58" stroke="${C.g}" stroke-width="4"/><circle cx="0" cy="-80" r="8" fill="${C.a}" class="blink"/>
    <rect x="-62" y="-58" width="124" height="96" rx="26" fill="${C.s3}" stroke="${C.g}" stroke-width="2.5"/>
    <rect x="-46" y="-40" width="92" height="46" rx="16" fill="#0a1414"/>
    <g class="eyes"><circle cx="-18" cy="-17" r="8" fill="${C.t}"/><circle cx="18" cy="-17" r="8" fill="${C.t}"/></g>
    <rect x="-20" y="18" width="40" height="6" rx="3" fill="${C.g}"/>
    <rect x="-40" y="46" width="80" height="50" rx="16" fill="${C.s3}" stroke="${C.g}" stroke-width="2.5"/>
    <text x="0" y="78" text-anchor="middle" fill="${C.a}" font-size="13" font-weight="700" font-family="var(--f-mono)">SQL</text>
  </g>
  ${tools.map((t,i)=>`<g>
      <g><circle r="26" fill="${t[2]}"/>${t[1]}
        <text y="46" text-anchor="middle" fill="${C.w}" font-size="13" font-family="var(--f-body)" font-weight="700">${t[0]}</text></g>
      <animateMotion dur="12s" begin="-${i*4}s" repeatCount="indefinite" path="M110 220 A210 130 0 1 1 530 220 A210 130 0 1 1 110 220"/>
    </g>`).join('')}
  <g transform="translate(40 380)">
    <rect width="92" height="34" rx="17" fill="${C.s2}" stroke="${C.t}" stroke-width="2"/><text x="46" y="22" text-anchor="middle" fill="${C.t}" font-size="13" font-weight="700" font-family="var(--f-mono)">BIRD</text>
    <rect x="102" width="100" height="34" rx="17" fill="${C.s2}" stroke="${C.a}" stroke-width="2"/><text x="152" y="22" text-anchor="middle" fill="${C.a}" font-size="13" font-weight="700" font-family="var(--f-mono)">Spider</text>
  </g>
  `;
  return svg('or', 'An AI agent with three tools orbiting it: inspect schema, run query, fix the error', body);
};

/* ---------- Experience: a chalkboard ---------- */
ART.teaching = () => {
  const body = `
  <rect x="30" y="30" width="580" height="330" rx="10" fill="#4a3a2a"/>
  <rect x="44" y="44" width="552" height="302" rx="4" fill="#1b2b2a"/>
  <rect x="44" y="44" width="552" height="302" rx="4" fill="url(#te-dust)"/>
  <g font-family="var(--f-hand)" font-weight="700" fill="${C.w}" fill-opacity=".9">
    <text x="74" y="104" font-size="38" class="chalk" style="animation-delay:.1s">F = m · a</text>
    <text x="74" y="164" font-size="32" class="chalk" style="animation-delay:.5s">sin²x + cos²x = 1</text>
    <text x="74" y="222" font-size="32" class="chalk" style="animation-delay:.9s">v = d / t</text>
    <text x="74" y="290" font-size="30" fill="${C.a}" class="chalk" style="animation-delay:1.3s">x = (−b ± √Δ) / 2a</text>
  </g>
  <!-- unit circle -->
  <g transform="translate(470 120)" stroke="${C.w}" stroke-opacity=".8" fill="none" stroke-width="2.5">
    <circle r="56"/><path d="M-70 0 H70 M0 -70 V70"/>
    <path d="M0 0 L40 -39" stroke="${C.t}" stroke-width="3"/><path d="M40 -39 V0" stroke="${C.a}" stroke-dasharray="4 4"/>
    <path d="M14 0 A14 14 0 0 0 10 -10" stroke="${C.t}"/>
  </g>
  <!-- pendulum -->
  <g transform="translate(470 210)">
    <line x1="-40" y1="0" x2="40" y2="0" stroke="${C.w}" stroke-opacity=".8" stroke-width="3"/>
    <g class="swing"><line x1="0" y1="0" x2="0" y2="100" stroke="${C.w}" stroke-opacity=".8" stroke-width="2"/><circle cy="110" r="12" fill="${C.a}"/></g>
  </g>
  <!-- tray, chalk, eraser -->
  <rect x="30" y="358" width="580" height="16" rx="4" fill="#5a4733"/>
  <rect x="130" y="348" width="38" height="9" rx="3" fill="${C.w}"/><rect x="180" y="350" width="26" height="8" rx="3" fill="${C.a}"/>
  <rect x="460" y="340" width="70" height="18" rx="4" fill="${C.s4}"/><rect x="460" y="352" width="70" height="6" rx="2" fill="${C.g}"/>
  `;
  return svg('te', 'A chalkboard with physics and maths equations, a unit circle and a swinging pendulum', body,
    `<pattern id="te-dust" width="90" height="60" patternUnits="userSpaceOnUse"><path d="M10 50 q30 -6 60 -2" stroke="${C.w}" stroke-opacity=".04" stroke-width="10" fill="none"/></pattern>`);
};

/* ---------- cub3D: a real tiny raycaster on a canvas ---------- */
function cub3d(canvas){
  const M = [
    '111111111111',
    '100000000001',
    '101000000101',
    '100000000001',
    '100002200001',
    '100002200001',
    '100000000001',
    '101000000101',
    '100000000001',
    '111111111111'];
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  let t = 0, raf = 0, running = false, last = 0;
  function cell(x,y){ const r = M[Math.floor(y)]; return r ? r[Math.floor(x)] : '1'; }
  function frame(now){
    if(!running) return;
    const dt = Math.min(50, now - (last || now)); last = now; t += dt / 1000;
    const cx = 6, cy = 5, R = 2.6, ang = t * .35;
    const px = cx + Math.cos(ang) * R, py = cy + Math.sin(ang) * R * .85;
    const dir = ang + Math.PI/2 + Math.sin(t*.7) * .35;
    const fov = Math.PI / 3, bob = Math.sin(t*6) * 3;
    // sky and floor
    const g = ctx.createLinearGradient(0,0,0,H/2); g.addColorStop(0,'#05090a'); g.addColorStop(1,'#16302f');
    ctx.fillStyle = g; ctx.fillRect(0,0,W,H/2 + bob);
    const f = ctx.createLinearGradient(0,H/2,0,H); f.addColorStop(0,'#141618'); f.addColorStop(1,'#2a2f33');
    ctx.fillStyle = f; ctx.fillRect(0,H/2 + bob,W,H/2);
    const cols = W / 2, rays = [];
    for(let i=0;i<cols;i++){
      const a = dir - fov/2 + fov * i / cols;
      const dx = Math.cos(a), dy = Math.sin(a);
      // DDA
      let mx = Math.floor(px), my = Math.floor(py);
      const ddx = Math.abs(1/dx), ddy = Math.abs(1/dy);
      let sx, sy, sdx, sdy, side = 0, hit = '0';
      if(dx<0){ sx=-1; sdx=(px-mx)*ddx; } else { sx=1; sdx=(mx+1-px)*ddx; }
      if(dy<0){ sy=-1; sdy=(py-my)*ddy; } else { sy=1; sdy=(my+1-py)*ddy; }
      for(let k=0;k<64;k++){
        if(sdx<sdy){ sdx+=ddx; mx+=sx; side=0; } else { sdy+=ddy; my+=sy; side=1; }
        hit = cell(mx,my); if(hit!=='0') break;
      }
      const dist = side===0 ? sdx-ddx : sdy-ddy;
      const perp = dist * Math.cos(a - dir);
      const h = Math.min(H*3, H / perp * .9);
      const wx = side===0 ? py + dist*dy : px + dist*dx; const tex = wx - Math.floor(wx);
      const shade = Math.max(.25, 1 - perp/9);
      let base = hit==='2' ? [255,182,0] : side ? [34,185,185] : [42,71,71];
      if(hit!=='2' && (Math.floor(tex*8)%4===0)) base = base.map(v=>v*.8);
      ctx.fillStyle = `rgb(${base.map(v=>Math.round(v*shade)).join(',')})`;
      const y0 = H/2 - h/2 + bob;
      ctx.fillRect(i*2, y0, 2, h);
      // mortar lines on regular walls
      if(hit!=='2'){ ctx.fillStyle = `rgba(0,0,0,${.25*shade})`; for(let b=1;b<4;b++) ctx.fillRect(i*2, y0 + h*b/4, 2, Math.max(1,h/90)); }
      if(i % 6 === 0) rays.push([px + dx*dist, py + dy*dist]);
    }
    // crosshair
    ctx.strokeStyle = 'rgba(238,241,243,.7)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(W/2-8,H/2+bob); ctx.lineTo(W/2+8,H/2+bob); ctx.moveTo(W/2,H/2-8+bob); ctx.lineTo(W/2,H/2+8+bob); ctx.stroke();
    // minimap
    const s = 24, ox = 28, oy = 28;
    ctx.fillStyle = 'rgba(11,12,13,.85)'; ctx.fillRect(ox-12, oy-12, M[0].length*s+24, M.length*s+24);
    M.forEach((r,y)=>[...r].forEach((c,x)=>{ if(c!=='0'){ ctx.fillStyle = c==='2' ? '#FFB600' : '#3a4146'; ctx.fillRect(ox+x*s, oy+y*s, s-1, s-1); } }));
    ctx.strokeStyle = 'rgba(255,182,0,.4)'; ctx.lineWidth = 2;
    ctx.beginPath(); rays.forEach(([x,y])=>{ ctx.moveTo(ox+px*s, oy+py*s); ctx.lineTo(ox+x*s, oy+y*s); }); ctx.stroke();
    ctx.fillStyle = '#22B9B9'; ctx.beginPath(); ctx.arc(ox+px*s, oy+py*s, 8, 0, 7); ctx.fill();
    // fps-ish label
    ctx.fillStyle = 'rgba(238,241,243,.8)'; ctx.font = '600 26px "JetBrains Mono", monospace'; ctx.textAlign = 'right';
    ctx.fillText("raycasting, live in your browser", W-32, H-32); ctx.textAlign = 'left';
    raf = requestAnimationFrame(frame);
  }
  return {
    start(){ if(running) return; running = true; last = 0; raf = requestAnimationFrame(frame); },
    stop(){ running = false; cancelAnimationFrame(raf); },
    still(){ running = true; frame(performance.now()); running = false; }
  };
}

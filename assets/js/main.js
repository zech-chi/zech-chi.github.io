{
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const icon = id => `<svg class="ico" aria-hidden="true"><use href="#${id}"/></svg>`;
const GH = 'https://github.com/zech-chi/';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
window.esc = esc;

/* ---------------- selected projects ---------------- */
const CATS = {systems:'Systems and C', graphics:'Graphics and games', web:'Web', ai:'AI and data', ops:'DevOps and security'};
const PROJECTS = [
  {name:'ft_transcendence', art:'transcendence', cat:'web', lang:'TypeScript', repo:'ft_trancendance_42_network', team:true,
   short:'Game Zone: online Pong and 3D Parcheesi with chat, video calls and 2FA.',
   desc:'With my team I built Game Zone, a site where people play Pong and 3D Parcheesi together. You can chat, call your friends with audio or video, sign in with 2FA, and see your games on a dashboard.',
   points:['Real-time games and chat over Socket.IO','Audio and video calls with WebRTC','Two-factor sign-in and a stats dashboard','Everything runs in Docker'],
   tech:['Next.js','Fastify','Socket.IO','WebRTC','SQLite','Docker']},
  {name:'Webserv', art:'webserv', cat:'systems', lang:'C++', repo:'1337-Webserv-42', team:true,
   short:'An HTTP/1.1 server written from zero in C++, with CGI and uploads.',
   desc:'I wrote a web server from zero in C++. It handles many clients at once with non-blocking sockets and a kqueue event loop, serves GET, POST and DELETE, uploads, CGI scripts, sessions and error pages, all set up from a config file.',
   points:['Non-blocking sockets and a kqueue event loop','Several server blocks, ports and virtual hosts','CGI with a five-second timeout','Uploads, redirects, custom error pages and body limits'],
   tech:['C++','sockets','kqueue','HTTP/1.1','CGI']},
  {name:'NL2SQL', art:'nl2sql', cat:'ai', lang:'Python', link:'#experience',
   short:'Ask a question in plain words, get the answer from the database.',
   desc:'You ask a question in plain words and get the answer from the database, no SQL needed. This is what I worked on during my Oracle internship: a Text-to-SQL pipeline, then an agent that inspects the schema, runs queries and fixes its own errors.',
   points:['Python Text-to-SQL pipeline from scratch','LangGraph agent with tool calling','Evaluated on the BIRD and Spider benchmarks'],
   tech:['Python','LangGraph','Text-to-SQL']},
  {name:'Darija WhatsApp assistant', art:'darija', cat:'ai', lang:'JavaScript', repo:'darija-whatsapp-assistant',
   short:'AI drafts WhatsApp replies for a rug shop, in Darija, French or Arabic.',
   desc:'An assistant for a shop that sells rugs and furniture on WhatsApp. It reads each customer message and drafts a reply in the same language, Darija, French or Arabic. A person approves or edits every draft before it is sent, and prices always come from a calculator tool, never from the model.',
   points:['WhatsApp Cloud API webhook and send endpoint','LLM drafts with product context, human approval first','Deterministic price tool: price per m² × size','Dashboard: inbox, drafts, approval rate, cost per chat'],
   tech:['JavaScript','WhatsApp Cloud API','Claude API','LLM tools']},
  {name:'cub3D', art:'cub3d', cat:'graphics', lang:'C', repo:'1337-cub3d-42', team:true,
   short:'A first-person 3D game made from a 2D map with raycasting.',
   desc:'We turned a flat 2D map into a first-person 3D game. Every frame casts 1,200 rays to find the walls. I also added a minimap, jumping, head movement and music. The picture here is a small raycaster running live in your browser.',
   points:['DDA raycasting, textured walls','Minimap, jumping and head movement','Music and sounds on separate threads'],
   tech:['C','MLX42','raycasting','pthreads']},
  {name:'minishell', art:'minishell', cat:'systems', lang:'C', repo:'1337-Minishell-42', team:true,
   short:'My own small bash: pipes, redirections, heredocs and signals.',
   desc:'My own small bash. It reads a command line, splits it into tokens, expands variables, then runs it with pipes, redirections and heredocs. Ctrl-C works like in the real one.',
   points:['Lexer, parser and variable expansion','fork, execve, pipe and dup2','Heredocs and signal handling'],
   tech:['C','fork / execve','pipes','signals']},
  {name:'Inception', art:'inception', cat:'ops', lang:'Shell', repo:'1337-inception-42',
   short:'A WordPress stack where every service runs in its own container.',
   desc:'I set up a WordPress site where each part runs in its own container: NGINX with TLS in front, WordPress, the database, a Redis cache and an FTP server. The data survives restarts.',
   points:['NGINX as the only entry, TLS only','MariaDB and WordPress on a private network','Named volumes so data survives restarts','Redis cache and FTP as bonus services'],
   tech:['Docker Compose','NGINX','MariaDB','WordPress','Redis']},
  {name:'NFL game stats', art:'nfl', cat:'ai', lang:'Python', repo:'Analyze-NFL-Stats-with-Python',
   short:'Which stats go with winning? A model with 88.8% accuracy.',
   desc:'I wanted to know which stats go with winning in the NFL. I used the 2021 season, trained a logistic regression model, and reached 88.8% accuracy. Turnovers mattered most.',
   points:['Cleaned and explored the 2021 season data','Logistic regression with scikit-learn','88.8% accuracy, turnovers weigh the most'],
   tech:['pandas','NumPy','scikit-learn','Matplotlib']},
  {name:'Philosophers', art:'philo', cat:'systems', lang:'C', repo:'1337-Philosophers-42',
   short:'The dining philosophers problem with threads and mutexes.',
   desc:'The dining philosophers problem. Each philosopher is a thread, each fork is a mutex. They eat, sleep and think, and the program makes sure nobody starves and no data race happens.',
   points:['One thread per philosopher, one mutex per fork','Death check with precise timing','No deadlocks, no data races'],
   tech:['C','pthreads','mutexes']},
  {name:'Darkly', art:'darkly', cat:'ops', lang:'Shell', repo:'1337-Darkly-42',
   short:'Breaking into a training website on purpose, then explaining the fix.',
   desc:'I broke into a training website on purpose. For each weakness I found, I wrote a script that shows it and explained how to fix it.',
   points:['SQL injection, hidden fields, cookies and more','A script for each finding','A fix for each weakness'],
   tech:['Bash','HTTP','web security']},
  {name:'ChatRoom', art:'chatroom', cat:'web', lang:'JavaScript', repo:'ChatRoom-WebSocket',
   short:'A live chat room over WebSockets.',
   desc:'A small live chat. When someone sends a message, the server broadcasts it and everyone in the room sees it right away.',
   points:['WebSocket server in Node.js','Broadcast to every client in the room'],
   tech:['Node.js','WebSocket']},
  {name:'push_swap', art:'pushswap', cat:'systems', lang:'C', repo:'1337-Push_swap-42',
   short:'Sort numbers with two stacks in as few moves as possible.',
   desc:'Sort a list of numbers using two stacks and a small set of moves like swap, push and rotate. The goal is the fewest moves possible.',
   points:['Only sa, sb, pa, pb, ra, rb, rra, rrb and friends','Different strategies for small and large inputs'],
   tech:['C','algorithms']},
  {name:'minitalk', art:'minitalk', cat:'systems', lang:'C', repo:'1337-Minitalk-42',
   short:'Two programs that talk using only UNIX signals.',
   desc:'A client sends a message to a server using only two UNIX signals. Each character goes bit by bit: SIGUSR1 for a 1, SIGUSR2 for a 0.',
   points:['Bits encoded as SIGUSR1 and SIGUSR2','Server rebuilds each character'],
   tech:['C','signals']},
  {name:'so_long', art:'solong', cat:'graphics', lang:'C', repo:'1337-so-Long-42',
   short:'My first 2D game: grab every coin and reach the exit before the enemy catches you.',
   desc:'My first game at 1337. You collect every item on the map, then reach the exit in as few moves as you can. In the bonus I added an enemy that follows you anywhere on the map: every time it moves, it runs BFS to find the shortest path to you and takes the first step. I learned BFS from problem solving on Codeforces and LeetCode, and this was the first time I used it in something I built.',
   points:['Enemy that chases you with BFS, recomputed on every move','BFS taken straight from my problem-solving practice','Map parsing and validation, including a check that the map can be finished','Sprites, animation and a move counter'],
   tech:['C','MiniLibX','BFS']},
  {name:'C++ modules', art:'cpp', cat:'systems', lang:'C++', repo:'1337-Cpp-42',
   short:'The 42 C++ modules: classes, inheritance, templates and the STL.',
   desc:'The ten 42 C++ modules, one exercise at a time: classes, operator overloading, inheritance, polymorphism, abstract classes, exceptions, casts, templates and the STL.',
   points:['Orthodox canonical form','Polymorphism and abstract classes','Templates and STL containers'],
   tech:['C++98','OOP','templates','STL']},
  {name:'get_next_line', art:'gnl', cat:'systems', lang:'C', repo:'1337-Get-Next-Line-42',
   short:'Read a file one line at a time, whatever the buffer size.',
   desc:'A function that returns the next line of a file each time you call it, whatever BUFFER_SIZE is, keeping what is left in a static buffer between calls.',
   points:['Works with any buffer size','Static stash between calls, no leaks'],
   tech:['C','read()','memory']},
  {name:'ft_printf', art:'printf', cat:'systems', lang:'C', repo:'1337-ft_printf-42',
   short:'printf, rewritten in C with variadic arguments.',
   desc:'My own printf in C. It walks the format string and handles the %c, %s, %p, %d, %i, %u, %x, %X and %% conversions with variadic arguments.',
   points:['Variadic arguments with va_list','Nine conversions'],
   tech:['C','stdarg']},
  {name:'Libft', art:'libft', cat:'systems', lang:'C', repo:'1337-Libft-42',
   short:'My own C library, used in every later C project.',
   desc:'My own C standard library: string, memory and conversion functions plus a linked list, rebuilt from scratch. I used it in every C project after.',
   points:['Rewrites of libc functions','Extra helpers like split, itoa and strjoin','Linked list functions'],
   tech:['C','Makefile']},
  {name:'Taylor Swift lyrics', art:'taylor', cat:'ai', lang:'Python', repo:'Analyze-Taylor-Swift-Lyrics-with-Python',
   short:'Does she write more about day or about night?',
   desc:'I went through all of Taylor Swift’s lyrics to check one question: does she write more about day or about night?',
   points:['Text cleaning and word counts','Day words against night words'],
   tech:['Python','pandas','NLP']},
  {name:'freeCodeCamp projects', art:'fcc', cat:'web', lang:'HTML / CSS', repo:'freecodecamp-web-projects',
   short:'Projects from the responsive web design course.',
   desc:'The projects I built for freeCodeCamp’s responsive web design course.',
   points:['Forms, pages and layouts'], tech:['HTML','CSS']},
];
PROJECTS.forEach(p => p.id = slug(p.name));

/* counts in the hero */
document.getElementById('n-projects').textContent = PROJECTS.length;
const langCount = {};
PROJECTS.forEach(p => { const l = p.lang.includes('HTML') || p.lang==='CSS' ? 'HTML / CSS' : p.lang; langCount[l] = (langCount[l]||0) + 1; });
const LCOL = {'C':'#FFB600','C++':'#ffd166','Python':'#22B9B9','TypeScript':'#2A4747','JavaScript':'#7fd6d6','HTML / CSS':'#eef1f3','Shell':'#8d949a'};
const langs = Object.entries(langCount).sort((a,b)=>b[1]-a[1]);
document.getElementById('langbar').innerHTML = langs.map(([l,n])=>`<span style="flex:${n};background:${LCOL[l]||'#8d949a'}" title="${esc(l)}: ${n}"></span>`).join('');
document.getElementById('langkey').innerHTML = langs.map(([l,n])=>`<li><i style="background:${LCOL[l]||'#8d949a'}"></i>${esc(l)} <b>${n}</b></li>`).join('');

/* ---------------- grid, filters ---------------- */
const links = p => `${p.repo?`<a class="lnk" href="${GH}${esc(p.repo)}" target="_blank" rel="noopener">Source ${icon('i-out')}</a>`:''}
  ${p.live?`<a class="lnk" href="${esc(p.live)}" target="_blank" rel="noopener">Live site ${icon('i-out')}</a>`:''}
  ${p.link?`<a class="lnk" href="${p.link}" data-close>At Oracle ${icon('i-right')}</a>`:''}`;
const grid = document.getElementById('grid');
grid.innerHTML = PROJECTS.map((p,i)=>`
  <article class="card" data-cat="${p.cat}" id="p-${p.id}">
    <button class="cover" type="button" data-open="${i}" aria-label="Open ${esc(p.name)}"><div class="art" data-art="${p.art}"></div></button>
    <div class="card-body">
      <p class="meta"><span>${esc(CATS[p.cat])}</span><span>${esc(p.lang)}${p.team?', team':''}</span></p>
      <h3><button type="button" data-open="${i}">${esc(p.name)}</button></h3>
      <p class="short">${esc(p.short)}</p>
      <div class="card-foot">${links(p)}<button class="more" type="button" data-open="${i}">Details ${icon('i-right')}</button></div>
    </div>
  </article>`).join('');

const filters = document.getElementById('filters');
const counts = {all:PROJECTS.length}; PROJECTS.forEach(p => counts[p.cat] = (counts[p.cat]||0)+1);
filters.innerHTML = [['all','All'], ...Object.entries(CATS)].map(([k,l],i)=>
  `<button type="button" class="chip" data-f="${k}" aria-pressed="${i===0}">${esc(l)} <span>${counts[k]||0}</span></button>`).join('');
filters.addEventListener('click', e => {
  const b = e.target.closest('.chip'); if(!b) return;
  filters.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c===b));
  const f = b.dataset.f;
  grid.querySelectorAll('.card').forEach(c => c.hidden = !(f==='all' || c.dataset.cat===f));
});

/* ---------------- scenes: draw them, animate only while visible ---------------- */
const engines = new Map();
function drawArt(el, suffix=''){
  const key = el.dataset.art;
  if(key === 'cub3d'){
    el.innerHTML = `<canvas class="scene" width="1280" height="880" role="img" aria-label="cub3D: a first-person view of walls drawn by a raycaster, with a minimap of the rays"></canvas>`;
    engines.set(el, cub3d(el.firstElementChild));
  } else if(ART[key]){
    let s = ART[key]();
    if(suffix) s = s.replace(/id="([^"]+)"/g, `id="$1${suffix}"`).replace(/url\(#([^)]+)\)/g, `url(#$1${suffix})`);
    el.innerHTML = s;
  }
}
const setPlaying = (el, on) => {
  el.classList.toggle('on', on);
  const s = el.querySelector('svg.scene');
  if(s && s.pauseAnimations) on ? s.unpauseAnimations() : s.pauseAnimations();
  const e = engines.get(el);
  if(e) on ? e.start() : e.stop();
};
const io = ('IntersectionObserver' in window) && !still ? new IntersectionObserver(es => es.forEach(e => setPlaying(e.target, e.isIntersecting)), {rootMargin:'60px'}) : null;
function watch(el){
  drawArt(el);
  if(still){ setPlaying(el,false); el.classList.add('still'); const e = engines.get(el); if(e) e.still(); }
  else if(io){ setPlaying(el,false); io.observe(el); }
  else setPlaying(el,true);
}
document.querySelectorAll('.art').forEach(watch);

/* ---------------- project detail ---------------- */
const dlg = document.getElementById('detail');
let cur = 0;
function stopBig(){ const a = dlg.querySelector('.art.big'); if(a){ const e = engines.get(a); if(e) e.stop(); } }
function openProject(i){
  stopBig();
  cur = (i + PROJECTS.length) % PROJECTS.length;
  const p = PROJECTS[cur];
  dlg.querySelector('.d-art').innerHTML = `<div class="art big" data-art="${p.art}"></div>`;
  const art = dlg.querySelector('.art.big');
  drawArt(art, '-d');
  if(still){ art.classList.add('still'); const e = engines.get(art); if(e) e.still(); } else setPlaying(art, true);
  dlg.querySelector('.d-meta').innerHTML = `<span>${esc(CATS[p.cat])}</span><span>${esc(p.lang)}${p.team?', team project':''}</span>`;
  dlg.querySelector('.d-title').textContent = p.name;
  dlg.querySelector('.d-desc').textContent = p.desc;
  dlg.querySelector('.d-points').innerHTML = p.points.map(t=>`<li>${icon('i-check')}<span>${esc(t)}</span></li>`).join('');
  dlg.querySelector('.d-stack').textContent = p.tech.join(', ');
  dlg.querySelector('.d-links').innerHTML = links(p);
  dlg.querySelector('.d-count').textContent = `${cur+1} of ${PROJECTS.length}`;
  if(!dlg.open){ dlg.showModal ? dlg.showModal() : dlg.setAttribute('open',''); }
  dlg.querySelector('.d-scroll').scrollTop = 0;
}
function closeDetail(){ stopBig(); dlg.close ? dlg.close() : dlg.removeAttribute('open'); }
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]'); if(o){ openProject(+o.dataset.open); return; }
  if(e.target.closest('[data-close]') && dlg.open) closeDetail();
});
dlg.addEventListener('click', e => { if(e.target === dlg) closeDetail(); });
document.getElementById('d-close').addEventListener('click', closeDetail);
document.getElementById('d-prev').addEventListener('click', () => openProject(cur-1));
document.getElementById('d-next').addEventListener('click', () => openProject(cur+1));
dlg.addEventListener('keydown', e => { if(e.key==='ArrowLeft') openProject(cur-1); if(e.key==='ArrowRight') openProject(cur+1); });
dlg.addEventListener('close', stopBig);

/* reveal on scroll */
if(!still && 'IntersectionObserver' in window){
  const ro = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); ro.unobserve(e.target); } }), {threshold:.08});
  document.querySelectorAll('.rv').forEach(el => ro.observe(el));
} else document.querySelectorAll('.rv').forEach(el => el.classList.add('in'));

/* ---------------- skills ---------------- */
const SKILLS = {
  'Languages':['C','C++','Python','JavaScript','TypeScript','SQL','Bash'],
  'Web and databases':['Next.js','Node.js','Fastify','REST APIs','WebSockets','SQLite','MariaDB','Redis'],
  'AI and data':['OpenAI API','GPT models','Claude','LangGraph','LangChain','AI agents','tool calling','prompt engineering','Text-to-SQL','pandas','NumPy','scikit-learn','model evaluation'],
  'Systems and tools':['Linux','Git','Docker','Docker Compose','Nginx','sockets','threads','web security','OpenAI Codex','Claude Code','Jupyter'],
};
document.getElementById('skills').innerHTML = Object.entries(SKILLS).map(([k,v])=>
  `<div class="skill"><h3>${esc(k)}</h3><ul>${v.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div>`).join('');

/* ---------------- contact ---------------- */
document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => {
  const msg = b.querySelector('em'), mail = 'zech.chi.work@gmail.com';
  const done = t => { msg.textContent = t; setTimeout(()=>msg.textContent='Copy', 2000); };
  if(navigator.clipboard) navigator.clipboard.writeText(mail).then(()=>done('Copied'), ()=>done('Select it'));
  else done('Select it');
}));

/* current section in the nav */
const navLinks = [...document.querySelectorAll('.bar nav a')];
const so = new IntersectionObserver(es => es.forEach(e => {
  if(e.isIntersecting) navLinks.forEach(a => a.classList.toggle('here', a.getAttribute('href') === '#'+e.target.id));
}), {rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main section[id]').forEach(s => so.observe(s));
}

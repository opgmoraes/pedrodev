const wa='<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M12 1a11 11 0 0 0-9.5 16.5L1 23l5.7-1.5A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-4.4 16.8l-.4-.3-3.3.9.8-3.2-.3-.5A9 9 0 0 1 12 3Zm-4 4q1-.4 1.4.5l1 2.2q.2.5-.8 1.5c-.5.6 2.8 3.8 3.8 3.7l1.3-1.5 2.9 1.3q.7.5-.4 2c-2.6 3.4-12-3.7-10.5-8.1Q7 7.5 8 7Z"/></svg>'
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>'
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
const icons={"bot":"<svg aria-hidden=\"true\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M12 8V4H8\" />\n  <rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\" />\n  <path d=\"M2 14h2\" />\n  <path d=\"M20 14h2\" />\n  <path d=\"M15 13v2\" />\n  <path d=\"M9 13v2\" />\n</svg>\n","power":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 2 3 14h8l-1 8 11-13h-8Z\"/></svg>","film":"<svg aria-hidden=\"true\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />\n  <path d=\"M7 3v18\" />\n  <path d=\"M3 7.5h4\" />\n  <path d=\"M3 12h18\" />\n  <path d=\"M3 16.5h4\" />\n  <path d=\"M17 3v18\" />\n  <path d=\"M17 7.5h4\" />\n  <path d=\"M17 16.5h4\" />\n</svg>\n","message":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 10h8m-8 4h5M4 20l.9-4A9 9 0 1 1 9 20.5L4 22Z\"/></svg>"}
const I=name=>icons[name]
const contact={number:'5561993359477',instagram:'https://www.instagram.com/pedrogm.dev/',builders:'https://www.instagram.com/forbuilders.br/',orque:'https://www.instagram.com/orque.br/'}
const dialog=$('dialog'),box=$('#content')

const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const motionReduced=()=>reduce.matches&&!document.documentElement.classList.contains('motion-enabled')
if(reduce.matches){
 const motionButton=document.createElement('button')
 motionButton.className='motion-toggle'
 motionButton.type='button'
 motionButton.textContent='Ativar animações'
 motionButton.setAttribute('aria-label','Ativar animações neste site')
 motionButton.onclick=()=>{
  try{sessionStorage.setItem('motion-enabled','yes')}catch{}
  document.documentElement.classList.add('motion-enabled')
  motionButton.remove()
  location.reload()
 }
 try{if(sessionStorage.getItem('motion-enabled')==='yes')document.documentElement.classList.add('motion-enabled')}catch{}
 if(!document.documentElement.classList.contains('motion-enabled'))document.body.append(motionButton)
 else motionButton.remove()
}
const header=$('header'), rail=$('.rail'), portrait=$('.portrait')
const page=document.body.id==='bio'?'bio':$('.detail')?(rail?'motion':'agentes'):'home'
let origin='site'
try{
 if(page==='bio'||new URLSearchParams(location.search).get('origem')==='bio')sessionStorage.setItem('origem','bio')
 origin=sessionStorage.getItem('origem')==='bio'?'bio':'site'
}catch{}
function track(name,data={}){
 window.va?.('event',{name,data:{page,origin,...data}})
}
if(location.protocol!=='file:')all('a[href]').forEach(a=>{
 if(a.origin===location.origin&&a.pathname.endsWith('.html'))a.pathname=a.pathname==='/index.html'?'/':a.pathname.slice(0,-5)
})
const legacy=()=>{
 if(page!=='home')return
 if(location.hash==='#bio')location.replace(location.protocol==='file:'?'bio.html':'/bio')
 if(location.hash==='#videos')location.replace('#motion')
}
legacy()
addEventListener('hashchange',legacy)
function menu(open){
 header?.classList.toggle('open',open)
 $('.menu')?.setAttribute('aria-expanded',open)
}
if(header){
 const links=all('nav a[href^="#"]')
 let requested=false
 function scroll(){
  requested=false
  header.classList.toggle('floating',scrollY>30)
  const active=links.filter(a=>$(a.hash)?.getBoundingClientRect().top<150).pop()
  links.forEach(a=>a.classList.toggle('current',a===active))
  portrait?.style.setProperty('--shift',motionReduced()?'0px':Math.min(scrollY*.12,34)+'px')
 }
 addEventListener('scroll',()=>{if(!requested){requested=true;requestAnimationFrame(scroll)}},{passive:true})
 scroll()
}
function magnetic(el,x,y,tilt=false){
 el.onpointermove=e=>{
  if(motionReduced()||e.pointerType!=='mouse')return
  const r=el.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5
  el.style.setProperty(x,dx*(tilt?42:10)+'px')
  el.style.setProperty(y,dy*(tilt?34:8)+'px')
  if(tilt){
   el.style.setProperty('--rx',-dy*5+'deg')
   el.style.setProperty('--ry',dx*6+'deg')
  }
 }
 el.onpointerleave=()=>[x,y,'--rx','--ry'].forEach(p=>el.style.removeProperty(p))
}
if(portrait)magnetic(portrait,'--x','--y',true)
all('.btn').forEach(el=>magnetic(el,'--mx','--my'))
const topics=[
 ['bot','Criar um agente de IA','O que o agente precisa fazer?','Ex. responder dúvidas e agendar consultas pelo WhatsApp.'],
 ['power','Automatizar uma tarefa','Qual tarefa você repete todo dia?','Ex. copiar os dados de pedidos para uma planilha.'],
 ['film','Produzir um vídeo com motion','O que você quer mostrar no vídeo?','Ex. apresentar uma função do meu app em um Reel.'],
 ['message','Ainda estou decidindo','O que você gostaria de resolver?','Conte um pouco sobre a sua ideia.']
]
let project='',topic='',detail='',drag=null,lastMovie=''
function modal(html,title,movie=false){
 dialog.classList.toggle('movie',movie)
 box.innerHTML=html
 dialog.setAttribute('aria-label',title)
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 dialog.querySelector('.close').focus({preventScroll:true})
 refresh()
}
function brief(step){
 const topicData=topics[topic]
 let title,content
 const direct=`<a class="skip" href="https://wa.me/${contact.number}" target="_blank" rel="noopener">Ir direto ao WhatsApp</a>`
 if(step===1){
  title='Como posso te ajudar?'
  content=topics.map(([icon,label],i)=>`<button class="opt" data-choice="${i}">${I(icon)}${label}</button>`).join('')+direct
 }else if(step===2){
  title=topicData[2]
  content=`<form id="brief"><p>${project?'Referência escolhida — '+project:'Uma frase já ajuda a começar.'}</p><label for="need">Detalhes do projeto (opcional)</label><textarea id="need" rows="3" maxlength="600" placeholder="${topicData[3]}"></textarea><button class="btn">Revisar mensagem</button></form><button class="back" data-step="1">Escolher outro serviço</button>${direct}`
 }else{
  title='Tudo certo para enviar?'
  content=`<p class="preview"></p><a class="btn" target="_blank" rel="noopener">${wa}Continuar no WhatsApp</a><button class="back" data-step="2">Editar mensagem</button>`
 }
 modal(`<small class="counter">Etapa ${step} de 3</small><h3>${title}</h3>${content}`,title)
 if(step===2){
  $('#need').value=detail
  $('#need').oninput=e=>detail=e.target.value
  $('#brief').onsubmit=e=>{e.preventDefault();brief(3)}
 }
 if(step===3){
  const line=['Quero criar um agente de IA.','Quero automatizar uma tarefa.','Quero produzir um vídeo com motion.','Quero conversar sobre um projeto.'][topic]
  const msg='Oi, Pedro! '+line+(project?' Gostei do vídeo '+project+' e quero algo nessa linha.':'')+(detail.trim()?'\n\n'+detail.trim():'')
  $('.preview').textContent=msg
  $('dialog a').href='https://wa.me/'+contact.number+'?text='+encodeURIComponent(msg)
 }
}
function movie(id){
 const card=$('.rail [data-movie="'+id+'"]')
 const name=card?.querySelector('strong').textContent||'Orque'
 const desc=card?.querySelector('.description').textContent||'Como a Orque preenche horários vagos na agenda da clínica.'
 const category=card?.querySelector('small').textContent||'Tecnologia'
 lastMovie=name
 modal(`<h3>${name}</h3><video controls autoplay playsinline poster="cover-${id}.jpg" src="real-${id}.mp4"></video><p class="movie-copy"><span>${category}</span>${desc}</p><button class="btn" data-talk="2" data-reference>Quero um vídeo assim</button>`,name,true)
 const player=$('dialog video')
 player.onplaying=()=>{track('Video iniciado',{video:name});player.onplaying=null}
 player.onended=()=>track('Video concluido',{video:name})
}
dialog.addEventListener('close',()=>{box.replaceChildren();refresh()})
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(b?.matches('.menu'))return menu(!header.classList.contains('open'))
 menu(false)
 if(!b)return
 const d=b.dataset
 if('talk' in d){
  e.preventDefault()
  topic=d.talk;detail=''
  project='reference' in d||b.matches('#motion>.btn')?lastMovie:''
  track('Orcamento aberto',{servico:topic||'geral'})
  brief(topic!==''?2:1)
 }else if('choice' in d){
  if(topic!==d.choice){detail='';project=''}
  topic=d.choice;brief(2)
 }else if(d.step)brief(+d.step)
 else if(d.movie&&!drag?.moved)movie(d.movie)
 else if(b.matches('.close'))dialog.close()
 else if(b.hostname==='wa.me')track('WhatsApp',{servico:b.closest('dialog')&&topic!==''?topics[topic][1]:'direto',referencia:b.closest('dialog')?project:''})
 else if(page==='bio'&&b.href)track('Link da bio',{destino:b.matches('.site')?'Serviços':b.pathname})
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
})
all('details').forEach(el=>{
 const summary=el.querySelector('summary')
 let anim
 summary.onclick=e=>{
  if(motionReduced())return
  e.preventDefault()
  if(anim)return
  const open=el.open,from=el.offsetHeight
  el.open=true
  el.style.overflow='hidden'
  anim=el.animate([{height:from+'px'},{height:(open?summary.offsetHeight+1:el.offsetHeight)+'px'}],{duration:340,easing:'cubic-bezier(.22,1,.36,1)'})
  anim.onfinish=()=>{el.open=!open;el.style.overflow='';anim=null}
 }
})
const visible=new Set(),clips=all('video[muted]'),reels=$('.reels')
let hover=null,featured=reels?.querySelectorAll('video')[1],paused=false
function selectClip(v){
 featured=v
 reels.dataset.movie=v.src.match(/clip-(\d+)/)[1]
 reels.setAttribute('aria-label','Assistir a '+({0:'Trinca',1:'Orque',3:'Roxinho'})[reels.dataset.movie])
 all('.reels video').forEach(el=>el.classList.toggle('active',el===v))
 refresh()
}
if(reels){
 all('.reels video').forEach(v=>v.onpointerenter=e=>{if(e.pointerType==='mouse')selectClip(v)})
 reels.onpointerleave=()=>selectClip(reels.querySelectorAll('video')[1])
}
let first=rail?.querySelector('video')
function refresh(){
 const allowed=!dialog.open&&!document.hidden&&!motionReduced()&&!navigator.connection?.saveData
 clips.forEach(v=>{
  const play=allowed&&visible.has(v)&&(v.closest('.rail')?!paused&&v===(hover||first):v.closest('.reels')?v===featured:true)
  if(play&&v.paused){v.muted=true;v.play().catch(()=>{})}
  else if(!play&&!v.paused)v.pause()
 })
}
document.addEventListener('visibilitychange',refresh)
reduce.addEventListener('change',refresh)
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(({target,isIntersecting})=>isIntersecting?visible.add(target):visible.delete(target))
  refresh()
  if(rail)start()
 },{threshold:.2})
 clips.forEach(v=>observer.observe(v))
 if(rail)observer.observe(rail)
}

let raf=0,last=0,carry=0,direction=1,hold=false,speed=0,manualUntil=0
function start(){
 if(!raf&&visible.has(rail)&&!document.hidden&&!motionReduced()&&!paused&&!dialog.open)raf=requestAnimationFrame(tick)
}
function tick(t){
 raf=0
 const dt=Math.min(38,t-(last||t))
 last=t
 if(!drag&&Math.abs(speed)>.04){
  rail.scrollLeft+=speed*dt
  speed*=Math.exp(-dt/225)
 }else if(!drag&&!hold&&!rail.matches(':focus-within')&&t>manualUntil&&!navigator.connection?.saveData){
  carry+=dt*.038
  if(carry>=1){
   rail.scrollLeft+=Math.floor(carry)*direction
   carry%=1
   if(rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-1)direction=-1
   if(rail.scrollLeft<=1)direction=1
  }
 }
 start()
}
if(rail){
 const [pause,prev,next]=all('.steps button'),cards=all('.rail button')
 const stride=()=>cards[1].offsetLeft-cards[0].offsetLeft
 const wait=()=>{manualUntil=performance.now()+5000;speed=0}
 function update(){
  const pos=rail.scrollLeft
  prev.disabled=pos<=1
  next.disabled=pos+rail.clientWidth>=rail.scrollWidth-1
  const index=Math.max(0,Math.min(cards.length-1,Math.round(pos/stride())))
  const active=cards[index].querySelector('video')
  if(first!==active){first=active;refresh()}
  const counter=$('.steps output')
  const selected=hover?cards.indexOf(hover.parentNode):index
  const label=String(selected+1).padStart(2,'0')+' / 06'
  if(counter.textContent!==label)counter.textContent=label
 }
 pause.onclick=()=>{
  paused=!paused
  pause.textContent=paused?'▷':'Ⅱ'
  pause.setAttribute('aria-label',paused?'Retomar movimento':'Pausar movimento')
  if(paused){cancelAnimationFrame(raf);raf=0}
  refresh();start()
 }
 ;[prev,next].forEach((b,i)=>b.onclick=()=>{
  wait();hover=null
  rail.scrollBy({left:(i?1:-1)*stride(),behavior:motionReduced()?'instant':'smooth'})
 })
 rail.onscroll=update
 addEventListener('resize',update)
 ;['visibilitychange','close'].forEach(event=>document.addEventListener(event,start,true))
 reduce.addEventListener('change',start)
 update()
 rail.onpointerleave=()=>{hold=false;hover=null;refresh();update()}
 rail.onpointerdown=e=>{
  wait()
  if(e.pointerType==='mouse'&&e.button===0){hold=true;drag={x:e.clientX,prev:e.clientX,t:e.timeStamp,left:rail.scrollLeft}}
 }
 rail.onpointermove=e=>{
  if(!drag||!(e.buttons&1))return
  if(Math.abs(e.clientX-drag.x)>5||drag.moved){
   drag.moved=true
   rail.classList.add('dragging')
   rail.setPointerCapture(e.pointerId)
   rail.scrollLeft=drag.left+drag.x-e.clientX
   speed=Math.max(-2,Math.min(2,(drag.prev-e.clientX)/Math.max(8,e.timeStamp-drag.t)))
   drag.prev=e.clientX;drag.t=e.timeStamp
  }
 }
 rail.onpointercancel=rail.onpointerup=rail.onlostpointercapture=e=>{
  if(!drag)return
  rail.classList.remove('dragging')
  if(e.timeStamp-drag.t>90||motionReduced()||paused)speed=0
  setTimeout(()=>{drag=null;hold=false},0)
 }
 rail.addEventListener('wheel',wait,{passive:true})
 rail.addEventListener('touchmove',wait,{passive:true})
 cards.forEach(b=>{
  b.onpointerenter=e=>{if(e.pointerType==='mouse'&&!drag){hover=b.querySelector('video');refresh();update()}}
  b.onfocus=()=>{hover=b.querySelector('video');refresh();update()}
  b.onblur=()=>{hover=null;refresh();update()}
 })
}
if(!motionReduced()&&'IntersectionObserver' in window){
 const show=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(isIntersecting){
   const siblings=[...target.parentElement.children]
   const order=Math.max(0,siblings.indexOf(target))
   target.animate([{transform:'translateY(48px) scale(.975)',opacity:0},{transform:'translateY(0) scale(1)',opacity:1}],{duration:1050,delay:Math.min(order,3)*110,easing:'cubic-bezier(.22,1,.36,1)'})
   show.unobserve(target)
  }
 }),{rootMargin:'0px 0px -5% 0px',threshold:.08})
 all('.services article,.section h2,.phases article,.story .work,.story .text,.rail,.end,.showcase,footer').forEach(el=>show.observe(el))
}

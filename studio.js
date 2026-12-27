const wa='<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M12 1a11 11 0 0 0-9.5 16.5L1 23l5.7-1.5A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-4.4 16.8l-.4-.3-3.3.9.8-3.2-.3-.5A9 9 0 0 1 12 3Zm-4 4q1-.4 1.4.5l1 2.2q.2.5-.8 1.5c-.5.6 2.8 3.8 3.8 3.7l1.3-1.5 2.9 1.3q.7.5-.4 2c-2.6 3.4-12-3.7-10.5-8.1Q7 7.5 8 7Z"/></svg>'
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>'
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
const icons={"bot":"<svg aria-hidden=\"true\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M12 8V4H8\" />\n  <rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\" />\n  <path d=\"M2 14h2\" />\n  <path d=\"M20 14h2\" />\n  <path d=\"M15 13v2\" />\n  <path d=\"M9 13v2\" />\n</svg>\n","power":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14 2 3 14h8l-1 8 11-13h-8Z\"/></svg>","film":"<svg aria-hidden=\"true\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />\n  <path d=\"M7 3v18\" />\n  <path d=\"M3 7.5h4\" />\n  <path d=\"M3 12h18\" />\n  <path d=\"M3 16.5h4\" />\n  <path d=\"M17 3v18\" />\n  <path d=\"M17 7.5h4\" />\n  <path d=\"M17 16.5h4\" />\n</svg>\n","message":"<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 10h8m-8 4h5M4 20l.9-4A9 9 0 1 1 9 20.5L4 22Z\"/></svg>"}
const I=name=>icons[name]
const contact={number:'5561993359477',instagram:'https://www.instagram.com/pedrogm.dev/',builders:'https://www.instagram.com/forbuilders.br/',orque:'https://www.instagram.com/orque.br/'}
const dialog=$('dialog'),box=$('#content')
let draft={topic:'',detail:''}
let dialogY=0;function modal(html,title='Contato'){
 box.innerHTML=html
 dialog.setAttribute('aria-label',title)
 if(!dialog.open){dialogY=scrollY;dialog.showModal();scrollTo(0,dialogY)}
 dialog.scrollTop=0
 const heading=$('dialog h3')
 if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
}

dialog.addEventListener('close',()=>{if(!dialog.open)box.replaceChildren()})
const topics=['Criar um agente de IA','Automatizar uma tarefa','Produzir um vídeo com motion','Ainda não sei bem, quero conversar']
function brief(source){
 if(source!=="" && topics[source])draft.topic=topics[source]
 modal(`<form id="brief"><h3>Me conta um pouco sobre <u>o seu projeto.</u></h3><p>Não precisa ter tudo definido. É só para eu entender melhor como posso te ajudar.</p><fieldset><legend>O que você tem em mente?</legend>${topics.map((t,i)=>'<label><input type="radio" name="topic" value="'+i+'" '+(draft.topic===t?'checked':'')+'>'+I(['bot','power','film','message'][i])+t+'</label>').join('')}</fieldset><label for="need">Quer me contar mais alguma coisa? <small>Opcional</small></label><textarea id="need" rows="3" maxlength="600" placeholder="Pode escrever do seu jeito. O que você faz, o que precisa ou alguma ideia que teve..."></textarea><button class="btn" type="submit">Preparar mensagem ${arrow}</button><button class="skip" type="button" data-direct>${wa} Prefiro ir direto para o WhatsApp.</button></form>`, 'Seu projeto')
 $('#need').value=draft.detail
 $('#need').oninput=e=>draft.detail=e.target.value
 $('#brief').onchange=e=>{if(e.target.name==='topic')draft.topic=topics[e.target.value]}
 $('#brief').onsubmit=e=>{e.preventDefault();review(false)}
}
function review(skip){
 const line=skip||!draft.topic?'Quero conversar sobre um projeto.':['Quero criar um agente de IA.','Quero automatizar uma tarefa.','Quero produzir um vídeo com motion.','Ainda não sei bem o que preciso e gostaria de conversar.'][topics.indexOf(draft.topic)]
 const msg='Oi, Pedro! '+line+(!skip&&draft.detail.trim()?'\n\n'+draft.detail.trim():'')
 const ready=/^\d{10,15}$/.test(contact.number),href='https://wa.me/'+contact.number+'?text='+encodeURIComponent(msg)
 if(skip&&ready){window.open(href,'_blank','noopener');return}
 modal('<h3>Tudo certo por aqui?</h3><p>Preparei essa mensagem com base no que você me contou. Agora é só conferir e continuar pelo WhatsApp.</p><p class="preview"></p>'+(ready?'<a class="btn" target="_blank" rel="noopener" href="'+href+'">'+wa+' Continuar no WhatsApp</a>':'<button class="btn" disabled>'+wa+' Continuar no WhatsApp</button><small class="note">Prévia sem envio. Número ainda não configurado.</small><button data-copy>Copiar mensagem</button>')+'<button class="skip" data-back>← Quero alterar alguma coisa</button>','Revisar mensagem')
 $('.preview').textContent=msg
}

const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const header=$('header'), rail=$('.rail'), portrait=$('.portrait')
function menu(open){
 header?.classList.toggle('open',open)
 $('.menu')?.setAttribute('aria-expanded',open)
}
if(header){
 const legacy=()=>{if(location.hash==='#bio')location.replace(location.protocol==='file:'?'bio.html':'/bio')}
 legacy()
 addEventListener('hashchange',legacy)
 if(location.hash==='#videos')location.replace('#motion')
 const links=all('nav a')
 function scroll(){
  header.classList.toggle('floating',scrollY>30)
  const active=links.filter(a=>$(a.hash).getBoundingClientRect().top<150).pop()
  links.forEach(a=>a.classList.toggle('current',a===active))
  portrait.style.setProperty('--shift',reduce.matches?'0px':Math.min(scrollY*.06,12)+'px')
 }
 addEventListener('scroll',scroll,{passive:true})
 scroll()
 portrait.onpointermove=e=>{
  if(reduce.matches||e.pointerType!=='mouse')return
  const r=portrait.getBoundingClientRect()
  portrait.style.setProperty('--x',((e.clientX-r.left)/r.width-.5)*40+'px')
  portrait.style.setProperty('--y',((e.clientY-r.top)/r.height-.5)*30+'px')
 }
 portrait.onpointerleave=()=>{portrait.style.removeProperty('--x');portrait.style.removeProperty('--y')}
}
let drag=null
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(b?.matches('.menu'))return menu(!header.classList.contains('open'))
 menu(false)
 if(!b)return
 const d=b.dataset
 if('talk' in d){e.preventDefault();draft={topic:'',detail:''};brief(d.talk);previews()}
 if('back' in d)brief('')
 if('direct' in d)review(true)
 if(d.movie){
  if(drag?.moved)return
  const video=document.createElement('video')
  video.controls=video.autoplay=video.playsInline=true
  video.src='real-'+d.movie+'.mp4'
  modal('',b.getAttribute('aria-label'))
  box.append(video)
  previews()
 }
 if(b.matches('.close'))dialog.close()
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
})
const videos=all('.rail video')
let visible=false,hover=null
function previews(){
 const allowed=visible&&!dialog.open&&!document.hidden&&!reduce.matches&&!navigator.connection?.saveData
 const bounds=rail?.getBoundingClientRect()
 const first=allowed&&videos.find(v=>{
  const r=v.getBoundingClientRect()
  return r.left>=bounds.left-1&&r.right<=bounds.right+1
 })
 const active=allowed&&(hover||first)
 videos.forEach(v=>{
  if(v===active){v.muted=true;v.play().catch(()=>{})}
  else v.pause()
 })
}
if(rail){
 const steps=all('.steps button')
 const update=()=>{
  steps[0].disabled=rail.scrollLeft<=1
  steps[1].disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-1
 }
 steps.forEach((b,i)=>b.onclick=()=>rail.scrollBy({left:(i?1:-1)*(rail.children[1].offsetLeft-rail.children[0].offsetLeft),behavior:reduce.matches?'instant':'smooth'}))
 rail.onscroll=update
 rail.addEventListener('scrollend',()=>{hover=null;previews()})
 addEventListener('resize',update)
 update()
 rail.onpointerdown=e=>{
  drag=null
  if(e.pointerType==='mouse'&&e.button===0)drag={x:e.clientX,left:rail.scrollLeft}
 }
 rail.onpointermove=e=>{
  if(!drag||!(e.buttons&1))return
  if(Math.abs(e.clientX-drag.x)>5){
   drag.moved=true
   rail.classList.add('dragging')
   rail.setPointerCapture(e.pointerId)
   rail.scrollLeft=drag.left+drag.x-e.clientX
  }
 }
 rail.onlostpointercapture=rail.onpointercancel=rail.onpointerup=()=>{
  rail.classList.remove('dragging')
  setTimeout(()=>drag=null,0)
 }
 videos.forEach(v=>{
  v.parentNode.onpointerenter=e=>{if(e.pointerType==='mouse'&&!drag){hover=v;previews()}}
 })
 rail.onpointerleave=()=>{hover=null;previews()}
 dialog.addEventListener('close',previews)
 document.addEventListener('visibilitychange',previews)
 reduce.addEventListener('change',previews)
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  previews()
 },{threshold:.22}).observe(rail)
}
if(!reduce.matches&&'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(isIntersecting){
   target.animate([{translate:'0 24px',opacity:.25},{translate:'0 0',opacity:1}],{duration:850,easing:'cubic-bezier(.22,1,.36,1)'})
   observer.unobserve(target)
  }
 }),{rootMargin:'0px 0px 40px'})
 all('.services article,.section h2,.phases article,.work,.company,.rail,.end').forEach(el=>observer.observe(el))
}

if(location.protocol==='file:'&&$('.tile.site'))$('.tile.site').href='index.html'

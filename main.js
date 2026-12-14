const menu=document.querySelector('.menu'),nav=document.querySelector('nav')
function toggle(open){
 nav.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',open)
 menu.textContent=open?'×':'☰'
}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function openSection(){
 const target=document.getElementById(location.hash.slice(1))
 if(target?.matches('details')) target.open=true
}
openSection()
window.addEventListener('hashchange',openSection)
const dialog=document.querySelector('dialog')
if(dialog){
 const pieces=document.querySelectorAll('.piece')
 pieces.forEach(p=>p.onclick=()=>{
  const img=p.querySelector('img'),zoom=dialog.querySelector('img')
  zoom.src=img.src
  zoom.alt=img.alt
  dialog.showModal()
 })
 dialog.onclick=e=>{if(e.target.tagName!=='IMG')dialog.close()}
 const filters=document.querySelectorAll('.filters button')
 filters.forEach(btn=>btn.onclick=()=>{
  filters.forEach(b=>b.setAttribute('aria-pressed',b===btn))
  pieces.forEach(p=>p.hidden=btn.textContent!=='All'&&p.dataset.kind!==btn.textContent)
 })
}
const form=document.querySelector('form')
if(form){
 const index=Number(new URLSearchParams(location.search).get('service'))
 const choices=form.querySelector('select')
 if(choices.options[index])choices.selectedIndex=index
 form.onsubmit=e=>{
  e.preventDefault()
  const data=new FormData(form)
  const message='Hello Wizualz Studio! I’m '+data.get('person').trim()+'.\nService: '+choices.value+'\nBrief: '+data.get('text').trim()
  location.href=form.action+'?text='+encodeURIComponent(message)
 }
}


(function(){
 var html=document.documentElement,$=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
 function setLang(l){
  html.lang=l;html.dir=l==='ar'?'rtl':'ltr';
  try{localStorage.setItem('afaq-lang',l)}catch(e){}
  document.title=html.getAttribute('data-title-'+l)||document.title;
  var b=$('#lang');b.textContent=l==='ar'?'EN':'عربي';b.setAttribute('aria-label',l==='ar'?'Switch to English':'التبديل إلى العربية');
  $$('img[data-alt-ar]').forEach(function(i){i.alt=i.getAttribute('data-alt-'+l)});
  $('#menu').setAttribute('aria-label',l==='ar'?'القائمة':'Menu');
 }
 $('#lang').addEventListener('click',function(){setLang(html.lang==='ar'?'en':'ar')});
 if(html.lang==='en')setLang('en');
 var nav=$('#nav'),mb=$('#menu');
 mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.focus()}});

 /* ===== scroll motion: reveal on the way down AND on the way back up ===== */
 var bar=document.createElement('div');bar.className='progress';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
 var heroImg=$('.hero>img'),tk=false;
 function onScroll(){tk=false;var y=window.scrollY,m=document.documentElement.scrollHeight-innerHeight;
  bar.style.transform='scaleX('+(m>0?Math.min(1,y/m):0)+')';
  if(heroImg&&y<innerHeight*1.2)heroImg.style.marginTop=(y*0.18)+'px'}
 window.addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
 var groups=[
  ['.hero .wrap>*','rv'],['.banner .wrap>*','rv'],['.facts li','rv'],
  ['.split>div:first-child','rv rv-s'],['.split>.frame,.split>.photo','rv rv-z'],
  ['.head','rv'],['.rowhead','rv'],['.filters','rv'],['.about-sub','rv'],
  ['.card','rv'],['.pc','rv rv-z'],['.spec-t','rv rv-s'],['.mos','rv rv-z'],['.pillar','rv'],['.val','rv rv-z'],['.crow','rv rv-s'],['.contact>div:first-child','rv'],
  ['.quote blockquote','rv'],['.quote cite','rv'],['.band .wrap>*','rv'],['.gal .tile','rv rv-z']
 ];
 var els=[];
 groups.forEach(function(g){$$(g[0]).forEach(function(el,i){
  if(el.classList.contains('rv'))return;
  g[1].split(' ').forEach(function(c){el.classList.add(c)});
  el.style.setProperty('--d',((i%5)*0.09)+'s');els.push(el)})});
 if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('in',e.isIntersecting)})},{threshold:0.12,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(el){io.observe(el)});
 }else{els.forEach(function(el){el.classList.add('in')})}
 /* filters */
 var chips=$$('.chip'),tiles=$$('.gal .tile');
 function filter(c){chips.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.f===c)});tiles.forEach(function(g){g.hidden=!(c==='all'||g.dataset.cat===c)});}
 chips.forEach(function(x){x.addEventListener('click',function(){filter(x.dataset.f)})});
 if(chips.length)filter('all');
 /* lightbox */
 var dlg=$('#lb');if(!dlg)return;
 var img=$('img',dlg),cnt=$('.lb-count',dlg),cap=$('.lb-cap',dlg),cur=0,list=[],opener=null;
 function show(i){cur=(i+list.length)%list.length;var b=list[cur];img.src=b.dataset.src;img.alt=b.getAttribute('data-alt-'+html.lang);cap.textContent=b.getAttribute('data-cap-'+html.lang);cnt.textContent=(cur+1)+' / '+list.length}
 var all=$$('.tbtn');
 all.forEach(function(b){b.addEventListener('click',function(){
  opener=b;var scope=$$('.gal .tile').filter(function(x){return !x.hidden});
  list=scope.map(function(x){return $('.tbtn',x)});show(list.indexOf(b));dlg.showModal();$('.lb-close',dlg).focus()})});
 var step=function(d){show(cur+(html.dir==='rtl'?-d:d))};
 $('.lb-prev',dlg).addEventListener('click',function(){step(-1)});
 $('.lb-next',dlg).addEventListener('click',function(){step(1)});
 $('.lb-close',dlg).addEventListener('click',function(){dlg.close()});
 dlg.addEventListener('close',function(){if(opener)opener.focus()});
 dlg.addEventListener('click',function(e){if(e.target===dlg||e.target.classList.contains('lb'))dlg.close()});
 dlg.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
})();

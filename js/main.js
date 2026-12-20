const IMG={
 "p1": "img/dolab-bagli.webp",
 "p2": "img/dolab-aciq.webp",
 "p3": "img/jurnal-masasi.webp",
 "p5": "img/divar-masasi.webp",
 "p6": "img/dehliz-dolabi.webp",
 "p8": "img/yemek-masasi.webp",
 "p9": "img/qonaq-otagi.webp",
 "pouf": "img/puf.webp",
 "v_p6_1": "img/dehliz-dolabi-qoz.webp",
 "v_p6_2": "img/dehliz-dolabi-qehveyi.webp",
 "v_p6_3": "img/dehliz-dolabi-krem.webp",
 "v_p2_1": "img/dolab-aciq-qoz.webp",
 "v_p2_2": "img/dolab-aciq-qehveyi.webp",
 "v_p2_3": "img/dolab-aciq-krem.webp",
 "v_p5_1": "img/divar-masasi-qoz.webp",
 "v_p5_2": "img/divar-masasi-qehveyi.webp",
 "v_p5_3": "img/divar-masasi-krem.webp",
 "v_pouf_1": "img/puf-qoz.webp",
 "v_pouf_2": "img/puf-qehveyi.webp",
 "v_pouf_3": "img/puf-krem.webp",
 "v_p3_1": "img/jurnal-masasi-qoz.webp",
 "v_p3_2": "img/jurnal-masasi-qehveyi.webp",
 "v_p3_3": "img/jurnal-masasi-krem.webp",
 "icon": "img/logo-icon.webp"
};
const NOTES=["<b>Ana səhifə.</b> Hero karuseli, interaktiv otaq (＋ işarələr) və konfiqurator (model, ton, ölçü)."];
const NAMES=["Ana səhifə"];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$$('[data-img]').forEach(e=>e.src=IMG[e.dataset.img]);
$$('[data-bg]').forEach(e=>e.style.backgroundImage='url('+IMG[e.dataset.bg]+')');

/* seçici */
const tabs=$('#tabs');
NAMES.forEach((n,i)=>{const b=document.createElement('button');b.innerHTML='<b>0'+(i+1)+'</b>'+n;b.onclick=()=>go(i);tabs.append(b)});
let cur=0;
function go(i){cur=(i+NAMES.length)%NAMES.length;$$('.d').forEach((d,k)=>d.classList.toggle('on',k===cur));$$('#tabs button').forEach((b,k)=>b.classList.toggle('on',k===cur));$('#note').innerHTML=NOTES[cur];scrollTo(0,0);if(cur || location.hash==='#1') history.replaceState(null,'',cur ? '#'+(cur+1) : location.pathname+location.search);$('#tabs .on').scrollIntoView({inline:'center',block:'nearest'})}

addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;if(!$('.hero').contains(e.target))return;if(e.key==='ArrowRight')$('#hNext').click();if(e.key==='ArrowLeft')$('#hPrev').click()});
$$('a[href="#"]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));

/* Video vitrin */
(()=>{
 const models=[
  ['Dolab-ofis','p2',1,'İş masasını açın, günün sonunda hər şeyi iki qapının arxasında gizlədin.'],
  ['Divar masası','p5',2,'Süfrəni açın, yeməkdən sonra masanı yenidən divara qatlayın.'],
  ['Dəhliz dolabı','p6',0,'Dolabı fırladın, güzgü, ayaqqabı rəfi və asılqan arasında seçim edin.'],
  ['5-i 1-də puf','pouf',3,'Qonaq gələndə bir pufu beş ayrı oturacağa çevirin.'],
  ['Jurnal masası','p3',4,'Masanın üstünü qaldırın, əşyalarınızı altındakı bölməyə yığın.']
 ].map(([name,key,cfg,description])=>({name,image:IMG[key],cfg,description}));
 const film=$('.featureFilm video'),toggle=$('#filmToggle'),rail=$('#hThumbs'),sides=$$('.sideFilm');
 let index=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,visible=false;
 const updatePlay=()=>{
   const play=!paused && visible && !document.hidden && !$('#opening');
   if(play)film.play().catch(err=>{if(err.name==='NotAllowedError'){paused=true;updatePlay()}});
   else film.pause();
   toggle.textContent=paused?'▶':'Ⅱ';
   toggle.setAttribute('aria-label',paused?'Videonu oynat':'Videonu dayandır');
 };
 const count=models.length;
 models.forEach((m,k)=>{
   const btn=document.createElement('button');
   btn.innerHTML='<img src="'+m.image+'" alt=""><span>'+m.name+'</span>';
   btn.onclick=()=>show(k);rail.append(btn);
   const p=document.createElement('p');p.textContent=m.description;$('#descriptions').append(p);
 });
 function show(k){
   index=(k+count)%count;
   const m=models[index];
   $('#hCnt').textContent='0'+(index+1)+' / 0'+count;
   $('#filmName').textContent=m.name;
   $$('#descriptions p').forEach((p,j)=>p.style.visibility=j===index?'visible':'hidden');
   sides.forEach((b,j)=>{
     const next=(index+(j?1:-1)+count)%count,item=models[next];
     b.innerHTML='<img src="'+item.image+'" alt=""><span aria-hidden="true">▶</span><strong>'+item.name+'</strong>';
     b.onclick=()=>show(next);
   });
   [...rail.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===index));
   const active=rail.children[index];
   rail.scrollLeft=active.offsetLeft-(rail.clientWidth-active.offsetWidth)/2;
   film.poster=m.image;film.src=m.image.replace('img/','video/').replace('.webp','.mp4');
   film.setAttribute('aria-label',m.name);
   $('.filmControls progress').value=0;
   $('#filmTime').textContent='0:08';
   updatePlay();
 }
 film.ontimeupdate=()=>{
   if(!film.duration)return;
   $('.filmControls progress').value=film.currentTime/film.duration;
   $('#filmTime').textContent='0:'+String(Math.ceil(film.duration-film.currentTime)).padStart(2,'0');
 };
 film.onended=()=>show(index+1);
 toggle.onclick=()=>{paused=!paused;updatePlay()};
 $('#viewModel').onclick=()=>{cfgModel(models[index].cfg);$('#cfg').scrollIntoView()};
 $('#hPrev').onclick=()=>show(index-1);
 $('#hNext').onclick=()=>show(index+1);
 let x,y;
 const reels=$('.reels');
 reels.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};
 reels.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y))show(index+(dx<0?1:-1))};
 document.addEventListener('visibilitychange',updatePlay);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;updatePlay()},{threshold:0}).observe(film);
 if($('#opening')){
   const observer=new MutationObserver(()=>{if(!$('#opening')){observer.disconnect();updatePlay()}});
   observer.observe(document.body,{childList:true});
 }
 show(0);
})();

/* otaq + konfiqurator */
let cfgModel=()=>{};
(()=>{
 const S=[
  {k:'Qonaq otağı',img:'p9',h:[
   {x:.86,y:.65,t:'5-i 1-də puf',d:'Qapalı vəziyyətdə kub, açıldıqda beş müstəqil oturacaq.',im:'pouf',cfg:3},
   {x:.60,y:.75,t:'İç-içə masalar',d:'Biri digərinin içinə yığılır, lazım olanda ayrılır.',im:'p9',cfg:4},
   {x:.77,y:.23,t:'Divar dolabı',d:'Rəflər və gizli işçi sahə bir dolabda.',im:'p2',cfg:1}]},
  {k:'Mətbəx',img:'p5',h:[
   {x:.56,y:.52,t:'Qatlanan divar masası',d:'Qapalı vəziyyətdə dekor lövhəsi, açıldıqda yemək masası.',im:'p5',cfg:2}]},
  {k:'Dəhliz',img:'p6',h:[
   {x:.54,y:.45,t:'360° fırlanan dolab',d:'Bir tərəfdə tam boy güzgü, digər tərəfdə ayaqqabı rəfləri və paltar asılqanı.',im:'p6',cfg:0}]},
  {k:'İş guşəsi',img:'p2',h:[
   {x:.50,y:.53,t:'Dolab-ofis',d:'İş masasını açın, günün sonunda qapıları bağlayın.',im:'p2',cfg:1},
   {x:.51,y:.84,t:'Yığılan oturacaq',d:'Masanın altına yerləşən kiçik oturacaq.',im:'p2',cfg:1}]},
  {k:'Yeməkxana',img:'p8',h:[
   {x:.50,y:.50,t:'Genişlənən masa',d:'İki nəfərlik süfrədən böyük ailə süfrəsinə.',im:'p8',cfg:null}]}
 ];
 const AR=1.5;let si=0,cur=-1;
 const rooms=$('#rooms'),info=$('#info'),list=$('#list'),sc=$('#scene'),im=$('#sceneImg'),pop=$('#pop'),modal=$('#modal');
 S.forEach((s,i)=>{const b=document.createElement('button');b.textContent=s.k;b.onclick=()=>room(i);rooms.append(b)});
 function xy(h){const W=sc.clientWidth,H=sc.clientHeight,rw=Math.max(W,H*AR),rh=rw/AR;return[(W-rw)/2+h.x*rw,(H-rh)/2+h.y*rh]}
 function layout(){sc.querySelectorAll('.hs').forEach((b,k)=>{const[p,q]=xy(S[si].h[k]);b.style.left=p+'px';b.style.top=q+'px'});placePop()}
 function placePop(){if(cur<0||!pop.classList.contains('on'))return;const[x,y]=xy(S[si].h[cur]),W=sc.clientWidth,H=sc.clientHeight,pw=pop.offsetWidth,ph=pop.offsetHeight;
  let l=x+32,tp=y-ph/2;if(l+pw>W-10)l=x-32-pw;if(W<640){l=(W-pw)/2;tp=y>H/2?y-ph-30:y+30}l=Math.max(10,Math.min(l,W-pw-10));tp=Math.max(10,Math.min(H-ph-10,tp));pop.style.left=l+'px';pop.style.top=tp+'px'}
 function room(i){si=i;cur=-1;pop.classList.remove('on');im.style.opacity=0;setTimeout(()=>{im.src=IMG[S[i].img];im.style.opacity=1},160);
  $$('#rooms button').forEach((b,k)=>b.classList.toggle('on',k===i));
  sc.querySelectorAll('.hs').forEach(e=>e.remove());
  S[i].h.forEach((h,k)=>{const b=document.createElement('button');b.className='hs';b.textContent='+';b.setAttribute('aria-label',h.t);b.onclick=e=>{e.stopPropagation();pick(k,true)};sc.append(b)});
  list.innerHTML='';S[i].h.forEach((h,k)=>{const b=document.createElement('button');b.innerHTML='<img src="'+IMG[h.im]+'" alt="">'+h.t;b.onclick=()=>pick(k,true);list.append(b)});
  pick(0,false);layout()}
 function pick(k,showPop){const h=S[si].h[k];const same=cur===k&&pop.classList.contains('on');cur=k;
  info.innerHTML='<small>'+S[si].k+'</small><h3>'+h.t+'</h3><p>'+h.d+'</p>';
  sc.querySelectorAll('.hs').forEach((e,j)=>e.classList.toggle('on',showPop&&!same&&j===k));
  list.querySelectorAll('button').forEach((e,j)=>e.classList.toggle('on',j===k));
  if(!showPop||same){pop.classList.remove('on');sc.querySelectorAll('.hs').forEach(e=>e.classList.remove('on'));return}
  pop.innerHTML='<button class="x" aria-label="Bağla">×</button><div class="pt"><img src="'+IMG[h.im]+'" alt=""><div><h4>'+h.t+'</h4></div></div><p>'+h.d+'</p><button class="btn or">Ətraflı bax →</button>';
  pop.querySelector('.x').onclick=()=>pick(k,false);pop.querySelector('.btn').onclick=()=>openModal(h);
  pop.classList.add('on');placePop()}
 sc.onclick=e=>{if(!pop.contains(e.target)&&!e.target.classList.contains('hs')){pop.classList.remove('on');sc.querySelectorAll('.hs').forEach(x=>x.classList.remove('on'))}};
 function openModal(h){$('#mImg').src=IMG[h.im];$('#mRoom').textContent=S[si].k;$('#mT').textContent=h.t;$('#mD').textContent=h.d;modal.classList.add('on');
  $('#mGo').onclick=()=>{modal.classList.remove('on');if(h.cfg!==null)cfgModel(h.cfg);document.getElementById('cfg').scrollIntoView({behavior:'smooth'})}}
 $('#mX').onclick=()=>modal.classList.remove('on');modal.onclick=e=>{if(e.target===modal)modal.classList.remove('on')};
 addEventListener('keydown',e=>{if(e.key==='Escape')modal.classList.remove('on')});
 addEventListener('resize',layout);
 im.onload=layout;room(0);
})();

(()=>{
 const M=[
  {n:'Fırlanan dolab',i:'p6',b:'360°',t:'Fırlanan <em>dəhliz dolabı</em>',d:'Bir tərəfi güzgü, digər tərəfi ayaqqabı rəfi və asılqan. Kiçik dəhlizdə üç funksiya.',w:[45,55,70],dp:[45,55,70],h:[170,185,210]},
  {n:'Dolab-ofis',i:'p2',b:'İŞ GUŞƏSİ',t:'Dolabın içində <em>bir ofis</em>',d:'İki qapının arxasında iş masası, rəflər və oturacaq üçün yer.',w:[80,100,140],dp:[35,45,60],h:[180,200,220]},
  {n:'Divar masası',i:'p5',b:'QATLANAN',t:'Qatlanan <em>divar masası</em>',d:'Qapalı halda dekor lövhəsi, açıq halda yemək masası.',w:[60,90,120],dp:[5,60,80],h:[70,75,80]},
  {n:'5-i 1-də puf',i:'pouf',b:'1 = 5',t:'Bir puf, <em>beş yer</em>',d:'İç-içə yığılmış oturacaqlar açıldıqda beş müstəqil yer verir.',w:[40,45,55],dp:[40,45,55],h:[40,45,50],fabric:1},
  {n:'Jurnal masası',i:'p3',b:'GİZLİ BÖLMƏ',t:'Qalxan <em>jurnal masası</em>',d:'Üstlüyü qalxır, içində gizli saxlama bölməsi açılır.',w:[80,110,140],dp:[50,60,70],h:[40,45,55]}
 ];
 const T=[{n:'Orijinal',sw:'#d9a05f'},{n:'Qoz ağacı',sw:'#8a5a33',c:'#7a4a24',dk:.1},{n:'Tünd qəhvəyi',sw:'#5a3a22',c:'#40271a',dk:.32},{n:'Krem',sw:'#e9d9bd',c:'#eadfc8',lt:.38}];
 let mi=0,ti=0;
 const q=id=>document.getElementById(id);
 M.forEach((m,i)=>{const b=document.createElement('button');b.innerHTML='<img src="'+IMG[m.i]+'" alt=""><span>'+m.n+'</span>';b.onclick=()=>model(i);q('cModels').append(b)});
 T.forEach((t,i)=>{const b=document.createElement('button');b.style.background=t.sw;b.setAttribute('aria-label',t.n);b.onclick=()=>{ti=i;upd()};q('cSw').append(b)});
 const rg={W:q('rW'),D:q('rD'),H:q('rH')};
 function model(i){mi=i;const m=M[i];q('cImg').src=IMG[m.i];q('cBadge').textContent=m.b;q('cTitle').innerHTML=m.t;q('cDesc').textContent=m.d;
  q('cToneLbl').textContent=m.fabric?'Parça tonu':'Ağac tonu';
  [['W','w'],['D','dp'],['H','h']].forEach(([k,f])=>{const a=m[f],r=rg[k];r.min=a[0];r.max=a[2];r.value=a[1];r.step=1});
  $$('#cModels button').forEach((b,k)=>b.classList.toggle('on',k===i));upd()}
 cfgModel=model;
 function upd(){const m=M[mi],t=T[ti];
  q('oW').textContent=rg.W.value;q('oD').textContent=rg.D.value;q('oH').textContent=rg.H.value;
  q('cToneName').textContent=t.n;$$('#cSw button').forEach((b,k)=>b.classList.toggle('on',k===ti));
  q('cImg').src=ti?IMG['v_'+m.i+'_'+ti]:IMG[m.i];
  q('sM').textContent=m.n;q('sT').textContent=t.n;const s=rg.W.value+' × '+rg.D.value+' × '+rg.H.value+' sm';q('sS').textContent=s;
  q('sMsg').value='Salam! SMARTMEBO — "'+m.n+'" modeli ilə maraqlanıram.\n'+(m.fabric?'Parça tonu: ':'Ağac tonu: ')+t.n+'\nÖlçü (en × dərinlik × hündürlük): '+s+'\nQiymət və hazırlanma müddəti barədə məlumat verə bilərsiniz?'}
 Object.values(rg).forEach(r=>r.oninput=upd);
 q('sCopy').onclick=async function(){try{await navigator.clipboard.writeText(q('sMsg').value)}catch(e){q('sMsg').select();document.execCommand('copy')}const o=this.textContent;this.textContent='Kopyalandı ✓';setTimeout(()=>this.textContent=o,1600)};
 model(0);
})();

go(Math.max(0,Math.min(NAMES.length-1,(parseInt(location.hash.slice(1))||1)-1)));

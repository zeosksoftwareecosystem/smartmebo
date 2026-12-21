const IMG={
 "p1": "img/dolab-bagli.webp",
 "p2": "img/dolab-aciq.webp",
 "p3": "img/jurnal-masasi.webp",
 "p5": "img/divar-masasi.webp",
 "p6": "img/dehliz-dolabi.webp",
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
const NOTES=["<b>Ana səhifə.</b> Video vitrin və konfiqurator (model, ton, ölçü)."];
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
 function openOrder(){
   cfgModel(models[index].cfg);
   $('#cfg').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
 $('#viewModel').onclick=openOrder;
 $('#createOrder').onclick=openOrder;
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

/* Fərdi sifariş */
let cfgModel=()=>{};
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

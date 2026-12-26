/* ---- ریٹرن اور ریفنڈ پالیسی ---- */
PG.ret='return-and-refund-policy';
function ret(){document.title='ریٹرن اور ریفنڈ پالیسی | عارفی دارالشفاء';const sec=(h,L)=>'<div class=box><b>'+h+'</b><ul style="padding-right:20px">'+L.map(x=>'<li style="margin-bottom:8px">'+x+'</li>').join('')+'</ul></div>';
 $('#m').innerHTML='<h2>ریٹرن اور ریفنڈ پالیسی</h2>'+sec('📦 واپسی کی شرائط',['تمام ادویات صرف سیل بند حالت میں قابلِ واپسی ہیں۔ کھلنے کے بعد واپسی ممکن نہیں۔','قدرتی اشیاء (سلاجیت، شہد وغیرہ) کی چیک وارنٹی ہے۔ چیک کرنے پر پسند نہ آئیں تو واپس کی جا سکتی ہیں۔','واپس بھجوانے کی ذمہ داری اور ڈاک خرچ خریدار کے ذمہ ہو گا۔'])
 +sec('🔍 پارسل وصول کرتے وقت',['پھٹا ہوا یا کھلا ہوا پارسل وصول نہ کریں۔ ایسا پارسل وصول کرنے کی صورت میں عارفی دارالشفاء ذمہ دار نہیں ہو گا۔','پارسل کھولتے وقت ویڈیو لازمی بنائیں۔ کسی چیز کے کم یا غائب ہونے کا کلیم ویڈیو کے بغیر قبول نہیں ہو گا۔'])
 +sec('💰 ریفنڈ',['مکمل ایڈوانس پیمنٹ والے آرڈر کی رقم، پارسل ہمیں واپس موصول ہونے کے بعد 7 کاروباری دنوں میں ریفنڈ کی جائے گی۔','کیش آن ڈیلیوری والے آرڈر کی رقم، پارسل ہمیں واپس موصول ہونے کے بعد 21 کاروباری دنوں میں ریفنڈ کی جائے گی۔','پارسل کورئیر میں بک ہونے کے بعد آرڈر کینسل کرنے کی صورت میں ڈیلیوری چارجز ادا کرنا ہوں گے۔'])
 +'<div class=box>رابطہ: ہفتہ تا جمعرات، صبح 9 سے شام 5 بجے، کال یا واٹس ایپ <bdi dir=ltr>0311-1307530</bdi></div>'}
/* ===== عارفی ٹوٹکے ===== */
const tdate=d=>{const m=['جنوری','فروری','مارچ','اپریل','مئی','جون','جولائی','اگست','ستمبر','اکتوبر','نومبر','دسمبر'],a=String(d||'').split('-');return a.length==3?+a[2]+' '+m[a[1]-1]+' '+a[0]:''};
const tcat=id=>TOTKAY.cats.find(c=>c[0]==id);
const tlink=x=>(SU()||location.origin+BS().replace(/\/$/,''))+'/totkay?id='+encodeURIComponent(x.id);
function tcard(x,eager){const tags=(x.c||[]).map(tcat).filter(Boolean).map(c=>`<a href="${TU()}?c=${encodeURIComponent(c[0])}">${c[2]} ${tesc(c[1])}</a>`).join('');
 return`<article class=tc data-id="${tesc(x.id)}"><button type=button class=tim onclick="tzoom(this)" aria-label="تصویر بڑی کریں"><img src="${tesc(x.img)}" alt="${tesc(x.t)}" ${eager?'':'loading=lazy'}></button><div class=tbd><h3>${tesc(x.t)}</h3><div class=ttg>${tags}<small>${tdate(x.d)}</small></div><div class=tac><button type=button class="btn wa" onclick="tshare(this)">${IC.wa} شیئر کریں</button><a class="btn lt" href="${tesc(x.img)}" download="arfi-totka-${tesc(x.id)}.jpg">⬇️ ڈاؤن لوڈ</a></div></div></article>`}
/* تصویر سمیت شیئر؛ فون اجازت نہ دے تو لنک واٹس ایپ پر */
async function tshare(b){const x=TOTKAY.items.find(i=>i.id==b.closest('.tc').dataset.id);if(!x)return;const u=tlink(x),txt='*'+x.t+'*\nعارفی دارالشفاء\n'+u,fallback=()=>{location.href='https://wa.me/?text='+encodeURIComponent(txt)};
 try{const bl=await(await fetch(x.img)).blob(),f=new File([bl],'arfi-totka.jpg',{type:bl.type||'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:txt});return}fallback()}
 catch(e){if(e&&e.name=='AbortError')return;fallback()}}
let tzOpen=false;
function tzoom(b){const im=b.querySelector('img');document.body.insertAdjacentHTML('beforeend','<div class=tz id=tz role=dialog aria-modal=true><button type=button aria-label="بند کریں">×</button><img></div>');const z=$('#tz'),i=z.querySelector('img');i.src=im.src;i.alt=im.alt;document.body.style.overflow='hidden';try{history.pushState({tz:1},'');tzOpen=true}catch(e){}
 z.onclick=e=>{if(e.target!==i){if(tzOpen)history.back();else tzClose()}};z.querySelector('button').focus()}
function tzClose(){tzOpen=false;const z=$('#tz');if(z){z.remove();document.body.style.overflow=''}}
addEventListener('popstate',tzClose);
addEventListener('keydown',e=>{if(e.key=='Escape'&&$('#tz')){if(tzOpen)history.back();else tzClose()}});

function homeTot(){loadT(T=>{const e=$('#htot'),x=T.items.slice().sort(tnew)[0];if(!e||!x)return;
 e.innerHTML=secHead('آج کا ٹوٹکا')+'<div class=tlist>'+tcard(x)+'</div><p class=tmore><a class="btn lt" href="'+TU()+'">تمام ٹوٹکے دیکھیں</a></p>'})}

function tot(){document.title='عارفی ٹوٹکے | عارفی دارالشفاء';const M=$('#m');M.innerHTML='<div class=box style=text-align:center>⏳ ٹوٹکے لوڈ ہو رہے ہیں…</div>';
 loadT(T=>{const Q=new URLSearchParams(location.search),STEP=10;let c=Q.get('c')||'',q=Q.get('q')||'',one=T.items.find(x=>x.id==Q.get('id')),shown=STEP;
  if(!tcat(c))c='';const i=$('#sq');if(i&&q)i.value=q;
  M.innerHTML='<div class="sh ch"><h2>عارفی ٹوٹکے</h2><div class=sd><i></i></div></div><div class=tchips id=tch></div><div id=thd class=thd aria-live=polite></div><div class=tlist id=tls></div><p class=tmore id=tmr></p><div class="info tnote">یہ ٹوٹکے عمومی معلومات کے لیے ہیں، طبی مشورے کا متبادل نہیں۔ کسی بھی بیماری، حمل یا چھوٹے بچے کے معاملے میں استعمال سے پہلے عارفی دارالشفاء کے طبی ماہرین سے مشورہ کریں۔<button type=button class="btn wa" id=tcons style="margin-top:8px">🩺 اپنی صحت کے متعلق مشورہ کریں</button></div>';
  $('#tcons').onclick=hfOpen;
  const draw=()=>{const used=T.cats.filter(k=>k[0]==c||T.items.some(x=>(x.c||[]).includes(k[0])));
   $('#tch').innerHTML=[['','تمام','📚'],...used].map(k=>`<button type=button class="tchip${!one&&c==k[0]?' on':''}" data-c="${tesc(k[0])}" aria-pressed=${!one&&c==k[0]}>${k[2]} ${tesc(k[1])}</button>`).join('');
   let L,head='',more='';
   if(one){document.title=one.t+' | عارفی ٹوٹکے';L=[one];const rel=T.items.filter(x=>x.id!=one.id&&(x.c||[]).some(k=>(one.c||[]).includes(k))).sort(tnew).slice(0,3);
    $('#thd').innerHTML='';$('#tls').innerHTML=tcard(one,1)+(rel.length?secHead('مزید ٹوٹکے')+rel.map(x=>tcard(x)).join(''):'');$('#tmr').innerHTML='<a class="btn lt" href="'+TU()+'">تمام ٹوٹکے دیکھیں</a>';return}
   L=tfind(q);if(c)L=L.filter(x=>(x.c||[]).includes(c));
   const nm=c?tcat(c)[1]:'';
   if(q)head='“'+tesc(q)+'” کے '+L.length+' نتائج'+(nm?' — '+tesc(nm):'');else if(L.length)head=(nm?tesc(nm)+' — ':'')+L.length+' ٹوٹکے';
   const P2=q?sfind(q).slice(0,3):[];if(P2.length)head+='<div class=tprod>🛒 متعلقہ ادویات: '+P2.map(p=>`<a href="${pu(p)}">${p.n}</a>`).join('')+'</div>';
   $('#thd').innerHTML=head;
   $('#tls').innerHTML=L.length?L.slice(0,shown).map((x,n)=>tcard(x,n<2)).join(''):'<div class=box style=text-align:center>'+(q?'اس لفظ سے کوئی ٹوٹکا نہیں ملا۔ کوئی اور لفظ لکھ کر دیکھیں۔':c?'اس کیٹیگری میں ٹوٹکے جلد شامل کیے جائیں گے۔':'ٹوٹکے جلد شامل کیے جائیں گے۔')+'</div>';
   $('#tmr').innerHTML=L.length>shown?'<button type=button class="btn lt" id=tmb>مزید دکھائیں</button>':'';const b=$('#tmb');if(b)b.onclick=()=>{shown+=STEP;draw()}};
  const url=()=>{const s=new URLSearchParams();if(c)s.set('c',c);if(q)s.set('q',q);try{history.replaceState(history.state,'',TU()+(String(s)?'?'+s:''))}catch(e){}seoC(SU()+'/totkay')};
  $('#tch').onclick=e=>{const b=e.target.closest('.tchip');if(!b)return;c=b.dataset.c;one=null;shown=STEP;document.title='عارفی ٹوٹکے | عارفی دارالشفاء';url();draw()};
  window.totSearch=v=>{q=v.trim();one=null;shown=STEP;url();draw()};
  if(i&&i.value.trim()!=q){q=i.value.trim();one=null}
  draw()},()=>{M.innerHTML='<div class=box style=text-align:center>ٹوٹکے لوڈ نہیں ہو سکے۔ انٹرنیٹ چیک کر کے صفحہ دوبارہ کھولیں۔</div>'})}

/* تمام صفحات کا کوڈ یہاں ہے۔ ہر .html فائل اور ہر فولڈر کی index.html ایک ہی خالی ڈھانچہ ہے، صفحہ لنک دیکھ کر خود بنتا ہے */
lay();
/* ---- SEO / شیئر کے مددگار (SITE_URL صرف data.js میں ہے) ---- */
const SU=()=>String(typeof SITE_URL!=="undefined"?SITE_URL:"").replace(/\/+$/,"");
function seoC(u){try{let l=document.querySelector('link[rel=canonical]');if(!l){l=document.createElement('link');l.rel='canonical';document.head.appendChild(l)}l.href=u}catch(e){}}
function seoRoute(R){const k=R[0],s=SU();if(!s)return;let u;
 if(k=='home')u=s+'/';else if(k=='cat'){const c=CATS.find(x=>x[0]==R[1])||CATS[0];u=s+'/'+c[3]}
 else if(k=='dis')u=s+'/'+PG.diseases;else if(k=='about'||k=='terms'||k=='cart')u=s+'/'+PG[k];else if(k=='rev')u=s+'/reviews';else if(k=='tot'){const i=new URLSearchParams(location.search).get('id');u=s+'/totkay'+(i?'?id='+encodeURIComponent(i):'')}else return;
 seoC(u)}
function shareUrl(p){return(SU()?SU()+'/':location.origin+BS())+(p.s||p.id)+'/'}
function shareSec(p){const u=shareUrl(p);return`<div class="box shr"><h3>شیئر کریں</h3><div class=row2><a class="btn fb" target=_blank rel=noopener href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(u)}">${IC.fb}فیس بک</a><a class="btn wa" target=_blank rel=noopener href="https://wa.me/?text=${encodeURIComponent(p.n+'\n'+u)}">${IC.wa}واٹس ایپ</a></div></div>`}
let PP=null,vi=0,q=1,code=null,pay='cod',REL=[];
const HRV=typeof HOME_RV!=='undefined'?HOME_RV:[];
/* تمام فیڈبیک: ہوم پیج والے + ہر پروڈکٹ والے (پروڈکٹ کا نام ساتھ) — خود بخود جمع ہوتے ہیں */
const ARV=()=>[...HRV.map(r=>[r,r.p]),...P.flatMap(p=>(p.r||[]).map(r=>[r,p.n]))];
function route(){
 const Q=new URLSearchParams(location.search);let rel;
 try{rel=decodeURIComponent(location.pathname)}catch(e){rel=location.pathname}
 if(rel+'/'==BASE)rel='';else if(rel.startsWith(BASE))rel=rel.slice(BASE.length);else rel=rel.replace(/^\//,'');
 rel=rel.replace(/(^|\/)index\.html$/,'').replace(/\/+$/,'');
 const tk=rel.match(/^tracking(?:\.html)?(?:\/(.*))?$/i);if(tk)return['trk',tk[1]||Q.get('no')||''];
 if(/^akseer-arfi-disclaimer(?:\.html)?$/i.test(rel))return['dpg'];
 const F={'':['home'],'product.html':['prod',Q.get('id')],'category.html':['cat',Q.get('c')||'all'],'diseases.html':['dis'],'about.html':['about'],'terms.html':['terms'],'return-and-refund-policy.html':['ret'],'cart.html':['cart'],'reviews.html':['rev'],'reviews':['rev']};
 if(F[rel])return F[rel];
 rel=rel.replace(/\.html$/,'');
 if(rel=='totkay')return['tot'];
 const c=CATS.find(x=>x[3]==rel);if(c)return['cat',c[0]];
 for(const k of ['diseases','about','terms','cart','ret'])if(PG[k]==rel)return[{diseases:'dis'}[k]||k];
 const p=P.find(x=>(x.s||x.id)==rel)||P.find(x=>x.id==rel);
 return p?['prod',p.id]:['nf'];}
const R=route();
try{seoRoute(R)}catch(e){}
({home,cat,dis,about,terms,cart,prod,nf,rev,trk,dpg,ret,tot})[R[0]](R[1]);

function home(){
 let t=P.map((p,i)=>[p,(p.r||[]).length,i]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]||a[2]-b[2]).slice(0,6).map(x=>x[0]);
 if(!t.length)t=['akseer-arfi','honey','shah-akbari'].map(gp).filter(Boolean);
 $('#m').innerHTML=`<div class=sl>${[1,2,3,4,5].map(i=>'<img src=s'+i+'.webp alt="" '+(i==1?'class=on':'')+'>').join('')}</div>
${secHead('ہماری ادویات')}<div class=grid>${CATS.map(c=>`<a class=cat href="${cu(c)}"><i>${c[2]}</i>${c[1]}</a>`).join('')}</div>
<div class=dw><a class=dis href="${gu('diseases')}">بیماریاں اور ان کے علاج</a><a class="dis dtot" href="${TU()}">💡 عارفی ٹوٹکے</a></div>
${secHead('ٹاپ ریٹڈ پروڈکٹس','وہ ادویات جنہیں ہمارے کسٹمرز نے سب سے زیادہ پسند کیا')}<div id=flt></div><div class=grid id=fg>${t.map(p=>card(p,1)).join('')}</div>
<div id=htot></div>
${hrv()}`;
 filterBar($('#flt'),t,{key:'home'},R=>{$('#fg').innerHTML=R.map(p=>card(p,1)).join('')});
 homeTot();
 let k=0;const s=$$('.sl img');setInterval(()=>{s[k].classList.remove('on');k=(k+1)%s.length;s[k].classList.add('on')},2500)}

function hrv(){const A=ARV();if(!A.length)return'';const sh=HRV.length?HRV.slice(0,3).map(r=>[r,r.p]):A.slice(0,3);
 return secHead('ہیپی کسٹمرز','ہمارے معزز کسٹمرز کی تاثرات')+'<div class=rvs>'+sh.map(x=>rvCard(x[0],x[1])).join('')+'</div>'+(A.length>sh.length?'<p style="text-align:center;margin:14px"><a class="btn lt" style="display:inline-block;width:auto;padding:8px 28px" href="'+BS()+'reviews">تمام کسٹمرز کے فیڈبیک دیکھیں</a></p>':'')}
function rev(){document.title='ہیپی کسٹمرز | عارفی دارالشفاء';const A=ARV(),N=10;let n=0;
 $('#m').innerHTML=secHead('ہیپی کسٹمرز','ہمارے معزز کسٹمرز کی تاثرات')+(A.length?'<div class=rvs id=rl></div><p class=rmw id=rmw><button type=button class="btn lt" id=rm>مزید دکھائیں</button></p>':'<div class=box style=text-align:center>ابھی کوئی فیڈبیک موجود نہیں۔</div>');
 if(!A.length)return;
 const more=()=>{const e=A.slice(n,n+N);$('#rl').insertAdjacentHTML('beforeend',e.map(x=>rvCard(x[0],x[1])).join(''));n+=e.length;if(n>=A.length)$('#rmw').remove()};
 $('#rm').onclick=more;more()}

function cat(c){const ct=CATS.find(x=>x[0]==c)||CATS[0];c=ct[0];
 document.title=ct[1];const L=c=='all'?P:P.filter(p=>p.c.includes(c));
 $('#m').innerHTML='<div class="sh ch"><h2>'+ct[1]+'</h2><div class=sd><i></i></div></div>'+(L.length?'<div id=flt></div><div class=grid id=fg>'+L.map(p=>card(p)).join('')+'</div>':'<div class=box>اس زمرے کی ادویات جلد شامل کی جائیں گی۔ مشورے کے لیے نیچے واٹس ایپ بٹن دبائیں۔</div>');
 filterBar($('#flt'),L,{full:1,cats:c=='all',key:c},(R,reset)=>{const g=$('#fg');g.innerHTML=R.length?R.map(p=>card(p)).join(''):'<div class=fnone>ان فلٹرز کے مطابق کوئی پروڈکٹ نہیں ملی۔<br><button type=button class="btn lt">فلٹر صاف کریں</button></div>';const b=$('.fnone button',g);if(b)b.onclick=reset})}

function dis(){document.title='بیماریاں اور ان کے علاج | عارفی دارالشفاء';
 $('#m').innerHTML='<h2>بیماریاں اور ان کے علاج</h2>'+D.map(d=>{const ids=d[1].split(',').filter(gp);
 return '<div class=dz><b>مرض:</b> '+d[0]+'<br><b>علاج:</b> '+ids.map(i=>'<a class=t href="'+pu(gp(i))+'">'+gp(i).n+'</a>').join(' ')+(d[2]?'<br><b>ہدایات:</b> '+d[2]:'')+(ids.length>1?'<br><button class="btn lt" onclick="both(\''+d[1]+'\')">دونوں ادویات اکٹھی آرڈر کریں</button>':'')+'</div>'}).join('')+'<div class=box style=text-align:center>دیگر امراض کے علاج کے لیے عارفی دارالشفاء کے طبی ماہرین سے رابطہ کریں۔</div>'}
function both(s){s.split(',').forEach(i=>add(i,0,1));setTimeout(()=>location.href=gu('cart'),500)}

function about(){document.title='ہمارا تعارف | عارفی دارالشفاء';$('#m').innerHTML='<h2>حکیم محمد حذیفہ کا مختصر تعارف</h2><div class=box>'+["تمام معزز قارئین پر سلامتی ہو! آپ کا اعتماد میرا قیمتی اثاثہ ہے، مجھے اس اعتماد کے قابل سمجھنے کے لیے صد بار شکریہ۔ اگر آپ پہلی مرتبہ میری ویب سائٹ پر تشریف لائے ہیں تو میں آپ کے اس انتخاب کو سعادت سمجھتا ہوں۔ آپ سے گزارش ہے کہ یہ تعارفی تحریر مکمل پڑھ لیں تاکہ آپ میری شخصیت اور خدمات سے روشناس ہو سکیں.","معزز قارئین، دراصل اپنی پہچان چھپا کر کام کرنا دھوکہ دہی کے زمرے میں آتا ہے اور الحمدللہ ہم دھوکہ دینے والوں میں سے ہرگز نہیں۔ بندۂ ناچیز کے والدِ گرامی حکیم ابنِ حکیم محمد اسماعیل نے اپنے اس سپوت کو محمد حذیفہ کے نام سے دنیا میں پہچان بخشی۔ اپنے اجداد کی اطاعت کرتے ہوئے عارف والا ضلع پاکپتن (بابا فرید الدین گنج شکر کی نگری) کو اپنا مسکن بنائے رکھا ہے۔","والدِ گرامی کی خصوصی توجہ اور کامل تربیت کی بدولت دینی علوم میں رغبت رہی اور فضلِ ربی سے قرآن کریم حفظ کر لیا، جبکہ مزید درسِ نظامی کی تکمیل بھی نصیب ہوئی۔ علاوہ ازیں، عصری تعلیم کے میدان میں ایف اے تک رسائی حاصل کر سکا۔","دکھی انسانیت کے کام آنا میری تربیت کا حاصل رہا، تاہم طب کی دنیا میں ایک ماہر کی حیثیت سے خدمات پیش کرنا میرا ایک خواب بن گیا۔ نہایت محنت اور لگن سے اپنے اس عظیم خواب کو شرمندۂ تعبیر کر کے بطور فاضلِ طب والجراحت سند فضیلت حاصل کی (الحمدللہ رب العالمین) اور مطب عارفی دارالشفاء میں طبی خدمات سر انجام دیتا ہوں۔","عارفی دارالشفاء میرے بزرگوں کی بشارت تھی اور انہی کی دعاؤں سے بفضلہ تعالیٰ میری انتھک محنتوں کا ثمر ہے۔ یہی میرا خواب تھا، یہی میرا مقصد۔ اللہ تعالیٰ میری توفیقات میں مزید اضافہ فرمائے تاکہ میں تکلیف میں مبتلا اللہ کے بندوں کی تکلیفیں دور کر سکوں۔ آمین ثم آمین"].map(x=>'<p>'+x+'</p>').join('')+'</div>'}

function terms(){document.title='شرائط و ضوابط | عارفی دارالشفاء';const T=["تمام پارسلوں کی ہوم ڈیلیوری فری ہو گی۔", "تمام پارسل پرائیویٹ کورئیر کمپنیز میں سے جس کے ساتھ آسانی ہو اس کمپنی سے بھیجے جاتے ہیں۔ اگر آپ کسی خاص کورئیر کمپنی سے منگوانا چاہتے ہیں تو اضافی ڈیلیوری چارجز ادا کرنا ہوں گے۔ آرڈر موصول ہونے کے بعد 1 سے 3 دن میں روانہ کر دیا جاتا ہے۔ پارسل بکنگ کے بعد اگر تین دن میں پارسل موصول نہ ہو تو فوراً عارفی دارالشفاء میں بذریعہ کال یا واٹس ایپ اطلاع دیں۔ بسا اوقات پارسل کی ڈیلیوری میں تاخیر ہو جاتی ہے، ایسی صورت میں صبر و تحمل کا مظاہرہ کریں اور تیسرے دن تک پارسل نہ ملنے پر اطلاع کریں تاکہ مسئلہ حل کیا جا سکے۔", "تمام کورئیر کمپنیاں صرف شہروں میں ڈیلیوری فراہم کرتی ہیں۔ اگر آپ گاؤں سے ہیں تو آپ کو قریبی شہر سے پارسل وصول کرنا ہو گا۔", "اگر آپ پارسل بذریعہ ڈاکخانہ منگوانا چاہتے ہیں تو واضح رہے کہ ڈاکخانہ سے پارسل کے لیٹ پہنچنے، گم ہو جانے یا ٹوٹ پھوٹ کی ذمہ داری خریدار پر ہو گی۔ عارفی دارالشفاء یہ ذمہ داری قبول نہیں کرتا اور صرف رسید دینے کا پابند ہے۔ جبکہ کورئیر کمپنی کی صورت میں ہر قسم کی ذمہ داری عارفی دارالشفاء قبول کرتا ہے۔ لہٰذا کسی بھی پریشانی سے بچنے کے لیے کورئیر کمپنی کے ذریعے ہی پارسل بک کروائیں۔", "اگر آپ پارسل کیش آن ڈیلیوری منگوانا چاہتے ہیں تو آپ کو کم از کم "+DELIV+" روپے ڈیلیوری چارجز کی مد میں ایڈوانس جمع کروانے ہوں گے، جبکہ باقی پیمنٹ آپ میڈیسن وصول کرتے وقت ادا کر سکتے ہیں۔", "ڈاکخانہ / پوسٹ آفس سے کیش آن ڈیلیوری پارسل نہیں بھیجے جاتے، صرف کورئیر کمپنی سے کیش آن ڈیلیوری پارسل بھیجے جاتے ہیں۔", "عارفی دارالشفاء تمام آرڈرز جانچ پڑتال کے بعد صحیح طور پر پیکنگ کر کے روانہ کرتا ہے۔ تاہم کسی وجہ سے اگر غلط آرڈر ڈیلیور ہو جائے یا پارسل ٹوٹ پھوٹ کا شکار ہو جائے تو فوراً عارفی دارالشفاء میں بذریعہ کال یا واٹس ایپ اطلاع دیں۔", "اگر ڈیلیوری کے وقت پارسل کی پیکنگ برقرار نہ ہو تو کسی صورت پارسل وصول نہ کریں اور عارفی دارالشفاء کو بذریعہ کال یا واٹس ایپ اطلاع دیں۔ پیکنگ خراب ہونے کے باوجود پارسل وصول کر لینے کی صورت میں عارفی دارالشفاء ذمہ دار نہ ہو گا۔", "تمام ادویات کے اجزاء کے خالص ہونے کی گارنٹی دی جاتی ہے۔ شفاء من جانب اللہ ہے، اس لیے شفاء کی گارنٹی دینا ممکن نہیں ہوتا۔ بہترین اور خالص اجزاء کی وجہ سے ادویات کی شفایابی کا رزلٹ 95% تک بہترین ہوتا ہے۔ آپ کسی بھی صحت کے مسئلے کا شکار ہیں تو ایک دفعہ عارفی دارالشفاء کو ضرور آزمائیں، ان شاء اللہ مایوسی نہیں ہو گی۔", "تمام قدرتی پروڈکٹس مثلاً شہد، سلاجیت وغیرہ کی چیک وارنٹی دی جاتی ہے۔ اگر پسند نہ آئے تو آپ واپس کر کے پیمنٹ ری فنڈ کروا سکتے ہیں۔", "پارسل کورئیر کمپنی میں بک ہونے کے بعد کینسل کرنے کی صورت میں ڈیلیوری چارجز ادا کرنا ہوں گے۔", "تمام ادویات سیل بند ہونے کی حالت میں قابلِ واپسی ہیں۔ واپس بھیجنے کا خرچ خریدار کے ذمہ ہو گا۔<a class='btn lt' style='margin-top:8px' href='return-and-refund-policy'>↩️ ریٹرن اور ریفنڈ پالیسی دیکھیں</a>", "عارفی دارالشفاء کے طبی ماہرین سے مشورے کے لیے یا کسی بھی مسئلے کی صورت میں ہفتہ تا جمعرات صبح 9 سے شام 5 بجے کے درمیان بذریعہ کال یا واٹس ایپ رابطہ کیا جا سکتا ہے: <bdi dir=ltr>0311-1307530</bdi>"];
$('#m').innerHTML='<h2>شرائط و ضوابط</h2><div class=box><ol style="padding-right:20px;margin:0">'+T.map((x,i)=>!i&&anySale()?freeTxt()+' ہو گی، اس سے کم کے آرڈر پر '+fmt(DELIV)+' ڈیلیوری چارجز ہوں گے۔':x).map(x=>'<li style="margin-bottom:8px">'+x+'</li>').join('')+'</ol></div>'}

function nf(){document.title='صفحہ نہیں ملا | عارفی دارالشفاء';$('#m').innerHTML='<div class=box style=text-align:center><p>معذرت، یہ صفحہ نہیں ملا۔</p><a class=btn href="'+(BS()||'./')+'">ہوم پیج پر جائیں</a></div>'}

/* ---- آرڈر ٹریکنگ: /tracking اور /tracking/Arfi-0112123 (ڈیٹا: Firestore کا public_tracking، صرف REST GET) ---- */
function trk(q0){
 const PRJ='arfi-darushifa',KEY='AIzaSyBOFklRCUWWgXlMXXqOE3-P3jpUb1_kcdc',
 SS=['بک','ڈسپیچ','ڈسپیچ ارائیوڈ','ڈیلیور'],RET='ریٹرن',
 TT=['آرڈر پیک ہو گیا','پارسل روانہ ہو گیا','پارسل آپ کے شہر پہنچ گیا','پارسل آپ کو مل گیا'],
 TI=['📦','🚚','📍','✅'],
 E=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'),
 RX=/^Arfi-(0[1-9]|[12]\d|3[01])(0[1-9]|1[0-2])\d+$/;
 document.title='اپنا آرڈر ٹریک کریں | عارفی دارالشفاء';
 let mt=document.querySelector('meta[name=robots]');if(!mt){mt=document.createElement('meta');mt.name='robots';document.head.appendChild(mt)}mt.content='noindex,nofollow';
 let tok=0,cur='';
 const norm=v=>{const t=String(v||'').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/arfi/ig,''),g=t.replace(/\D/g,'');return g?'Arfi-'+g:''},
 fd=v=>{if(!v)return'';try{const s=String(v);if(s.length<=10){const d=new Date(s+'T00:00:00Z');return isNaN(d)?s:d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})}
  const d=new Date(s);if(isNaN(d))return s;return d.toLocaleString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit',hour12:true,timeZone:'Asia/Karachi'}).replace(/\b(am|pm)\b/i,m=>m.toUpperCase())}catch(e){return String(v)}},
 bd=v=>v?'<bdi dir=ltr>'+E(fd(v))+'</bdi>':'',
 sv=f=>f&&f.stringValue!=null?f.stringValue:'',
 parse=j=>{const f=j.fields||{},m=(f.ts&&f.ts.mapValue&&f.ts.mapValue.fields)||{},ts={};Object.keys(m).forEach(k=>{ts[k]=sv(m[k])});return{no:sv(f.no),status:sv(f.status),city:sv(f.city),self:!!(f.self&&f.self.booleanValue),courier:sv(f.courier),ct:sv(f.courierTracking),ts,up:sv(f.updatedAt)}},
 waB=no=>`<a class="btn wa" target=_blank rel=noopener href="${wa('میں اپنے آرڈر '+no+' کے بارے میں معلومات چاہتا ہوں')}">${IC.wa}واٹس ایپ پر رابطہ کریں</a>`,
 cpB=t=>t?`<button type=button class=trk-cp data-c="${E(t)}">📋 کاپی</button>`:'',
 nfH=no=>`<div class="box trk-nf"><div style="font-size:2.2rem">🔍</div><p>یہ آرڈر نمبر نہیں ملا — درست نمبر لکھیں یا واٹس ایپ پر رابطہ کریں</p>${waB(no||'')}</div>`,
 erH=()=>`<div class="box trk-nf"><div style="font-size:2.2rem">⚠️</div><p>معذرت، اس وقت آرڈر کی معلومات حاصل نہیں ہو سکیں۔ انٹرنیٹ چیک کر کے دوبارہ کوشش کریں۔</p><button type=button class=btn id=trr style="display:inline-block;width:auto;padding:8px 24px">🔄 دوبارہ کوشش کریں</button></div>`,
 dsc=(k,t)=>{const x=bd(t);return k==0?(x?`آپ کا آرڈر ${x} کو پیک کر دیا گیا ہے۔`:'آپ کا آرڈر پیک کر دیا گیا ہے۔'):k==1?(x?`آپ کا پارسل ${x} کو روانہ کیا گیا۔`:'آپ کا پارسل روانہ کیا گیا۔'):x},
 draw=d=>{const i=SS.indexOf(d.status),ret=d.status==RET,self=d.self&&!!d.courier;
  let h=`<div class="box trk-h"><div><small>آرڈر نمبر</small><b dir=ltr>${E(d.no)}</b></div><div><small>منزل</small><b>${E(d.city)||'—'}</b></div></div>`;
  if(d.status=='موصول'){const x=Date.now()-Date.parse(d.up)>3456e5;h+=`<div class="box trk-cur${x?' ret':''}"><i>${x?'❌':'🧾'}</i><div><small>موجودہ صورتحال</small><b>${x?'آپ کا آرڈر کینسل کر دیا گیا ہے':'آپ کا آرڈر موصول ہو گیا ہے'}</b></div></div>${x?`<div class="box trk-nf"><p>مزید معلومات کے لیے واٹس ایپ پر رابطہ کریں۔</p>${waB(d.no)}</div>`:''}`}
  else if(ret)h+=`<div class="box trk-cur ret"><i>↩️</i><div><small>موجودہ صورتحال</small><b>پارسل واپس آ چکا ہے</b></div></div><div class="box trk-nf"><p>یہ پارسل واپس آ چکا ہے۔ مزید معلومات کے لیے براہِ کرم واٹس ایپ پر رابطہ کریں۔</p>${waB(d.no)}</div>`;
  else if(i<0)h+=`<div class="box trk-cur"><i>📦</i><div><small>موجودہ صورتحال</small><b>${E(d.status)}</b></div></div>`;
  else{
   h+=`<div class="box trk-cur"><i>${TI[i]}</i><div><small>موجودہ صورتحال</small><b>${TT[i]}</b></div></div>`;
   if(i==2)h+=self?`<div class="box trk-nt">پارسل آپ کے شہر ${E(d.city)} میں پہنچ چکا ہے۔ براہِ کرم ${E(d.courier)} کے ${E(d.city)} آفس سے اپنا پارسل وصول کر لیں۔ آفس میں یہ ٹریکنگ نمبر دکھائیں: <b>${E(d.ct)}</b> ${cpB(d.ct)} جلد از جلد وصول کریں۔</div>`:`<div class="box trk-nt">پارسل آپ کے شہر میں پہنچ چکا ہے۔ براہِ کرم اپنا موبائل نمبر آن رکھیں، رائیڈر آپ کو جلد ڈیلیور کر دے گا۔</div>`;
   if(self&&i>=1)h+=`<div class="box trk-cb"><div><small>کورئیر</small><b>${E(d.courier)}</b></div><div><small>کورئیر ٹریکنگ نمبر</small><b>${E(d.ct)}</b>${cpB(d.ct)}</div></div>`;
   h+='<div class=box><ol class=trk-tl>'+SS.map((s,k)=>{const st=k<i?'done':k==i?'cur':'todo',t=d.ts[s],x=st=='todo'?'':dsc(k,t);return`<li class="${st}"><i>${st=='done'?'✓':k+1}</i><b>${TT[k]}</b>${x?'<small>'+x+'</small>':''}</li>`}).join('')+'</ol></div>';
  }
  h+=`${d.up?'<p class=trk-up>آخری اپڈیٹ: '+bd(d.up)+'</p>':''}<p class=trk-act><button type=button class="btn lt" id=trf>🔄 ریفریش</button></p>`;
  $('#tr').innerHTML=h},
 go=async(v,manual)=>{const no=norm(v),box=$('#tr'),my=++tok;
  if(!no||!RX.test(no)){cur='';box.innerHTML=nfH(String(v||'').trim());return}
  cur=no;$('#tq').value=no;box.innerHTML='<div class=trk-sp></div>';
  if(manual){try{history.replaceState(null,'',BS()+'tracking/'+no)}catch(e){}}
  try{const c=new AbortController(),tm=setTimeout(()=>c.abort(),15000);
   const r=await fetch('https://firestore.googleapis.com/v1/projects/'+PRJ+'/databases/(default)/documents/public_tracking/'+encodeURIComponent(no)+'?key='+KEY,{signal:c.signal});clearTimeout(tm);
   if(my!=tok)return;
   if(r.status==404){box.innerHTML=nfH(no);return}
   if(!r.ok)throw 0;
   const d=parse(await r.json());if(my!=tok)return;
   if(!d.status){box.innerHTML=nfH(no);return}
   draw(d)}catch(e){if(my==tok)box.innerHTML=erH()}};
 $('#m').innerHTML=`<div class="sh ch"><h2>اپنا آرڈر ٹریک کریں</h2><div class=sd><i></i></div></div><div class="box trk-f"><form id=tf autocomplete=off><label for=tq>آرڈر نمبر لکھیں</label><div class=trk-r><input id=tq type=text dir=ltr placeholder="Arfi-0112123" autocapitalize=off autocorrect=off spellcheck=false enterkeyhint=search value="${E(q0)}"><button class=btn type=submit>ٹریک کریں</button></div><small>آرڈر نمبر آپ کو آرڈر کرتے وقت یا واٹس ایپ میسج میں ملا تھا۔</small></form></div><div id=tr></div>`;
 $('#tf').addEventListener('submit',e=>{e.preventDefault();go($('#tq').value,true)});
 $('#tr').addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;
  if(b.id=='trf'||b.id=='trr')go(cur,false);
  else if(b.dataset&&b.dataset.c){const t=b.dataset.c,o=b.textContent,ok=()=>{b.textContent='✔ کاپی ہو گیا';setTimeout(()=>b.textContent=o,1500)},fb=()=>{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(x){}a.remove()};navigator.clipboard?navigator.clipboard.writeText(t).then(ok,fb):fb()}});
 if(String(q0||'').trim())go(q0,false)}

/* ---- ڈسکلیمر کا الگ صفحہ: /akseer-arfi-disclaimer (ہیڈر، سرچ، مینیو اور فوٹر کے ساتھ، درمیان میں ڈسکلیمر تصویر) ---- */
function dpg(){document.title='توجہ فرمائیں — اکسیر عارفی کیپسول | عارفی دارالشفاء';try{if(SU())seoC(SU()+'/akseer-arfi-disclaimer')}catch(e){}
 $('#m').innerHTML='<div class="box" style="text-align:center"><img src="akseer-arfi-disclaimer.jpg" alt="توجہ فرمائیں — اکسیر عارفی کیپسول" width="1100" height="1467" style="width:100%;max-width:560px;height:auto;border-radius:14px"></div>'}

/* ---- پروڈکٹ ---- */
function prod(id){PP=gp(id);if(!PP){location.href=BS()||'./';return}document.title=PP.n;let m=document.querySelector('meta[name=description]');if(!m){m=document.createElement('meta');m.name='description';document.head.appendChild(m)}m.content=PP.md||(PP.n+' — عارفی دارالشفاء کی خالص ہربل دوا۔ '+freeTxt()+' اور کیش آن ڈیلیوری۔');try{if(window.SEO&&SU())SEO.apply(document,PP,SU(),{price:x=>sp(PP,x)})}catch(e){}pdraw();discGo()}
/* ---- ڈسکلیمر تصویر: صرف اکسیر عارفی کیپسول کے نیچے؛ لنک: /akseer-arfi-capsule/#disclaimer ---- */
function discSec(p){if(p.id!='akseer-arfi')return'';return'<div class=\"box\" id=disclaimer style=\"text-align:center;scroll-margin-top:12px\"><img src=\"akseer-arfi-disclaimer.jpg\" alt=\"توجہ فرمائیں — اکسیر عارفی کیپسول\" loading=lazy style=\"width:100%;max-width:560px;height:auto;border-radius:14px\"></div>'}
function discGo(){if(location.hash!='#disclaimer')return;const e=document.getElementById('disclaimer');if(!e)return;const g=()=>{try{e.scrollIntoView()}catch(x){}};g();const im=e.querySelector('img');if(im){im.loading='eager';if(!im.complete)im.addEventListener('load',g)}setTimeout(g,400)}
function pdraw(){const p=PP,op=p.v[vi][1],S=saleOf(p),pr=S?sp(p,op):op,lb=p.v[vi][0];
$('#m').innerHTML=`<div class=box style=text-align:center>${p.img?'<img src='+p.img+' alt="" style="width:100%;max-width:360px;border-radius:14px">':"<div style='background:var(--c) url(logo.webp) center/40% no-repeat;aspect-ratio:16/10;border-radius:14px'></div>"}<h1 style='font-weight:400;color:var(--g);font-size:1.6rem'>${p.n}</h1>
${lb||p.v.length>1?'<div>'+p.v.map((v,i)=>'<button class="pill '+(i==vi?'on':'')+'" onclick="vi='+i+';pdraw()">'+(v[0]||(v[1]?fmt(sp(p,v[1])):''))+'</button>').join('')+'</div>':''}
${pr?'<div class=pbx><span class=big>'+fmt(pr)+'</span>'+(S?'<div class=pcut><s class=op2>'+fmt(op)+'</s><span class=sbd2>'+S.pct+'% OFF</span></div>':'')+'</div>'+(S&&S.end?'<div class=cdn id=cdn data-e="'+S.end+'"></div>':'')+'<div class=qty><button onclick="q>1&&(q--,pdraw())">−</button>'+q+'<button onclick="q++,pdraw()">+</button></div>':'<p>قیمت کے لیے واٹس ایپ پر رابطہ کریں</p>'}
<p><a class='btn wa' target=_blank href="${wa('میں "'+p.n+'" '+(lb?'('+lb+') ':'')+'× '+q+(pr?' آرڈر کرنا چاہتا ہوں۔ قیمت: '+fmt(pr*q):' کے بارے میں معلومات چاہتا ہوں'))}">واٹس ایپ پر ابھی آرڈر کریں</a></p>
${pr?'<button class="btn lt en" onclick="add(PP.id,vi,q)">🛒 Add to Cart</button>':''}</div>
<div class=tr><div><i>🌿</i>100% ہربل</div><div><i>💵</i>کیش آن ڈیلیوری</div><div class=w><i>🚚</i>${freeTxt()}</div></div>${desc(p)?'<div class="box ds">'+desc(p)+'</div>':''}${discSec(p)}${reviewsSec(p)}${rvForm(p)}${shareSec(p)}${relSec(p)}${faqSec()}`;ctStart();
 filterBar($('#rflt'),REL,{key:'rel:'+p.id},R=>{const s=$('.rel .rsl')||$('.rel .grid');if(!s)return;s.innerHTML=R.map(x=>card(x)).join('');s.scrollLeft=0;const v=$('.rel .pv');if(v){v.disabled=true;$('.rel .nx').disabled=false}relInit()});
 relInit()}

/* ---- Related Products: اسی زمرے کی اگلی 3 پروڈکٹس (آخر پر پہنچ کر شروع سے مل جاتی ہیں)، دائیں سے بائیں سکرول ---- */
function relSec(p){REL=[];
 const cs=(p.c||[]).filter(x=>x!='all');if(!cs.length)return'';
 let L=[];for(const c of cs){L=P.filter(x=>(x.c||[]).includes(c));if(L.length>1)break}
 if(L.length<2)return'';
 const i=L.findIndex(x=>x.id==p.id),n=L.length,k=Math.min(3,n-1),R=[];
 for(let j=1;j<=k;j++)R.push(L[(i+j)%n]);
 REL=R;
 return`<div class=rel>${secHead('Related Products')}<div id=rflt></div>`+(R.length>1?`<div class=rsw><button type=button class="rsb pv" aria-label="پچھلی دوا" onclick="rsGo(this,-1)" disabled>»</button><div class="rsl rl2" onscroll="rsUp(this);relUp(this)">${R.map(x=>card(x)).join('')}</div><button type=button class="rsb nx" aria-label="اگلی دوا" onclick="rsGo(this,1)">«</button></div><div class=rdt></div>`:`<div class=grid style="grid-template-columns:repeat(2,1fr)">${R.map(x=>card(x)).join('')}</div>`)+'</div>'}

/* ---- کارٹ ---- */
function cart(){document.title='کارٹ | عارفی دارالشفاء';
 /* لگایا ہوا کوڈ مزید شاپنگ کے دوران یاد رہے */
 try{const k=sessionStorage.getItem('arfi_code'),o=k&&DCODES.find(x=>x.k==k&&x.on!==false);if(o&&!(o.exp&&new Date(o.exp+'T23:59:59')<new Date()))code=mkCode(o)}catch(e){}
 cdraw()}
function mkCode(o){return{k:o.k,id:o.id,type:o.type||'pct',val:Number(o.val),max:o.max||0,popup:!!o.popup}}
function codeClear(){code=null;cdraw()}
function cdraw(){const CF=['nm','ph','ad','lm','ct','sh'],keep=CF.map(i=>{const e=$('#'+i);return e?e.value:''});cbody();
CF.forEach((i,k)=>{const e=$('#'+i);if(e&&keep[k])e.value=keep[k]});
try{if($('#pob'))sessionStorage.setItem('arfi_code',code?code.k:'')}catch(e){}}
function cbody(){const c=ld();if(!c.length){$('#m').innerHTML='<div class=box style=text-align:center><p>آپ کا کارٹ خالی ہے۔</p><a class=btn href="'+cu(CATS[0])+'">ادویات دیکھیں</a></div>';return}
const hs=c.some(l=>saleOf(gp(l.id)));if(hs)code=null;
const t=calc(c,code,pay),rest=Math.max(0,t.total-DELIV);
const more='<a class="btn lt" style="margin-top:8px" href="'+cu(CATS[0])+'">➕ مزید شاپنگ کریں</a>',
bar=(v,m)=>'<div style="height:9px;background:#e3e8dc;border-radius:9px;overflow:hidden;margin:6px 0"><div style="height:100%;background:var(--l);width:'+Math.min(100,Math.round(v*100/m))+'%"></div></div>',
dbox=!t.on?'':t.dlv?'<div class=box>🚚 <b>صرف '+fmt(t.left)+' کی مزید شاپنگ کریں اور ہوم ڈیلیوری فری پائیں!</b>'+bar(t.goods,FREEMIN)+'<small>'+freeTxt()+'، ورنہ '+fmt(DELIV)+' ڈیلیوری چارجز شامل ہوں گے۔</small>'+more+'</div>':'<div class=box>🎉 <b>مبارک ہو! آپ کی ہوم ڈیلیوری فری ہے۔</b>'+bar(1,1)+'</div>',
cmsg=!code?'':t.short?'<div class="info sinfo" style="margin-top:6px">⚠️ کوڈ \"'+code.k+'\" کے لیے ڈسکاؤنٹ کے بعد آرڈر کم از کم '+fmt(CODEMIN)+' ہونا ضروری ہے۔<br><b>'+fmt(t.short)+' کی مزید شاپنگ کریں</b>، ڈسکاؤنٹ خود لگ جائے گا۔'+bar(t.sub,t.sub+t.short)+more+'</div>':'✔ کوڈ \"'+code.k+'\" لگ گیا — '+dlab(code)+' ڈسکاؤنٹ';
$('#m').innerHTML=`<h2>آپ کا کارٹ</h2><div class=box>${c.map((l,i)=>'<div class=rw><div>'+gp(l.id).n+'<small>'+gp(l.id).v[l.v][0]+' | '+(saleOf(gp(l.id))?'<s class=op2>'+fmt(gp(l.id).v[l.v][1])+'</s> ':'')+fmt(lp(l))+(saleOf(gp(l.id))?' <b style="color:#b71c1c">('+saleOf(gp(l.id)).pct+'% سیل)</b>':'')+'</small></div><span class=qty><button onclick="ch('+i+',-1)">−</button>'+l.q+'<button onclick="ch('+i+',1)">+</button></span><button class=x onclick="ch('+i+',-99)">🗑</button></div>').join('')}</div>
${hs?'':`<div class=box><b>ڈسکاؤنٹ کوڈ</b><div style=display:flex;gap:6px><input id=cd placeholder="کوڈ یہاں پیسٹ کریں" ${code?'disabled value="'+code.k+'"':''}><button class=btn style=width:auto onclick=${code?'codeClear()':'ap()'}>${code?'ہٹائیں':'لگائیں'}</button></div><div id=cm>${cmsg}</div></div>`}
${dbox}
<div class=box><b>ادائیگی کا طریقہ</b><br><label><input type=radio name=py style=width:auto ${pay=='cod'?'checked':''} onchange="pay='cod';cdraw()"> کیش آن ڈیلیوری</label><br><label><input type=radio name=py style=width:auto ${pay=='adv'?'checked':''} onchange="pay='adv';cdraw()"> ایڈوانس پیمنٹ (اضافی 5% ڈسکاؤنٹ)</label>
<div class=info>${pay=='adv'?'آرڈر پلیس کرنے کے بعد ہماری ٹیم آپ سے رابطہ کر کے اکاؤنٹ نمبر فراہم کر دے گی۔':t.dlv?'کیش آن ڈیلیوری کی صورت میں '+fmt(DELIV)+' ڈیلیوری چارجز ایڈوانس وصول کیے جاتے ہیں (یہ کل رقم میں شامل ہیں)۔ آپ باقی '+fmt(rest)+' ڈیلیوری کے وقت کورئیر کو ادا کریں گے۔ ہماری ٹیم آپ سے رابطہ کر کے اکاؤنٹ نمبر فراہم کر دے گی۔':'کیش آن ڈیلیوری کی صورت میں ڈیلیوری چارجز ایڈوانس وصول کیے جاتے ہیں۔ ہماری ہوم ڈیلیوری فری ہے، مگر کورئیر کو Rs. '+DELIV+' ڈیلیوری چارجز دینا ہوتے ہیں۔ آپ باقی Rs. '+rest+' ڈیلیوری کے وقت کورئیر کو ادا کریں گے۔ ڈیلیوری چارجز کی ادائیگی کے لیے ہماری ٹیم آپ سے رابطہ کر کے اکاؤنٹ نمبر فراہم کر دے گی۔'}</div></div>
<div class=box><table class=sum width=100%><tr><td>پروڈکٹس (${t.n})<td>${fmt(t.orig)}${t.sale?'<tr><td>سیل ڈسکاؤنٹ<td>- '+fmt(t.sale):''}${t.cp?'<tr><td>کوڈ ڈسکاؤنٹ ('+code.k+' — '+dlab(code)+')<td>- '+fmt(t.cp):''}${t.adv?'<tr><td>ایڈوانس ڈسکاؤنٹ 5%<td>- '+fmt(t.adv):''}<tr><td>ڈیلیوری<td>${t.dlv?'+ '+fmt(t.dlv):'فری'}<tr class=tt><td>کل رقم<td>${fmt(t.total)}</table></div>
<div class=box><b>ڈیلیوری کی تفصیل</b><input id=nm placeholder="آپ کا نام"><input id=ph type=tel placeholder="موبائل نمبر"><input id=ad placeholder="گلی نمبر، مکان نمبر"><input id=lm placeholder="مشہور جگہ / محلے کا نام"><input id=ct placeholder="شہر کا نام"><input id=sh placeholder="دکان کا نام، بازار (اگر دکان پر منگوانا ہو)"><label style="display:flex;gap:8px;align-items:center;margin:6px 0"><input type=checkbox style="width:auto;margin:0;flex:none" ${window.vipOk?'checked':''} onchange="window.vipOk=this.checked"><span>میرا نام اور نمبر محفوظ کریں تاکہ خاص آفرز کی اطلاع سب سے پہلے ملے</span></label><button class="btn wa" id=pob onclick=place()>✅ آرڈر پلیس کریں</button></div>`}
function ch(i,d){const c=ld();c[i].q+=d;if(c[i].q<1)c.splice(i,1);sv(c);cdraw()}
async function ap(){const k=$('#cd').value.trim().toUpperCase(),o=DCODES.find(x=>k&&String(x.k).toUpperCase()==k&&x.on!==false);
if(!o||(o.exp&&new Date(o.exp+'T23:59:59')<new Date())){$('#cm').textContent='❌ کوڈ درست نہیں یا اس کی مدت ختم ہو چکی ہے';return}
if(o.max>0&&FBOK()){try{const u=Number(await fbGet('uses/'+o.id))||0;if(u>=o.max){$('#cm').textContent='❌ یہ کوڈ استعمال کی مقررہ حد پوری کر چکا ہے';return}}catch(e){$('#cm').textContent='❌ کوڈ چیک نہیں ہو سکا، دوبارہ کوشش کریں';return}}
code=mkCode(o);cdraw();const t=calc(ld(),code,pay);if(t.short)toast(fmt(t.short)+' کی مزید شاپنگ کریں')}
const FSDB='projects/arfi-darushifa/databases/(default)/documents',FSK='AIzaSyBOFklRCUWWgXlMXXqOE3-P3jpUb1_kcdc',FSU='https://firestore.googleapis.com/v1/';
function fixPh(v){let d=String(v||'').replace(/[۰-۹]/g,x=>x.charCodeAt(0)-1776).replace(/[٠-٩]/g,x=>x.charCodeAt(0)-1632).replace(/\D/g,'').replace(/^00/,'');if(/^920?3\d{9}$/.test(d))d='0'+d.slice(-10);else if(/^3\d{9}$/.test(d))d='0'+d;return/^03\d{9}$/.test(d)?d:''}
document.addEventListener('change',e=>{if(e.target.id=='ph'){const p=fixPh(e.target.value);if(p)e.target.value=p;else if(e.target.value.trim())toast('موبائل نمبر درست نہیں، 11 ہندسے لکھیں (مثلاً 03001234567)')}});
const fsGet=async p=>{const r=await fetch(FSU+FSDB+'/'+p+'?key='+FSK,{cache:'no-store'});if(r.status==404)return null;if(!r.ok)throw new Error('fs');return r.json()},
fsF=o=>{const f={};for(const k in o)f[k]=typeof o[k]=='number'?{integerValue:String(o[k])}:{stringValue:String(o[k])};return f};
/* آرڈر نمبر: کاؤنٹر، ویب آرڈر اور ٹریکنگ ایک ساتھ محفوظ ہوتے ہیں */
async function newWebOrder(o){const key=o.phone+'|'+o.items;let old=null;try{old=JSON.parse(localStorage.getItem('arfi_pend'))}catch(e){}
 if(old&&old.key==key){const d=await fsGet('public_tracking/'+old.no);if(d&&d.fields.rid&&d.fields.rid.stringValue==old.rid)return old.no}
 const rid=Math.random().toString(36).slice(2);
 for(let i=0;i<6;i++){const c=await fsGet('public_counter/order');if(!c)throw new Error('counter');
  const seq=Number(c.fields.n.integerValue)+1,pk=new Date(Date.now()+18e6).toISOString(),no='Arfi-'+pk.slice(8,10)+pk.slice(5,7)+seq,at=new Date().toISOString(),
  w=(p,f,pre)=>({update:{name:FSDB+'/'+p,fields:fsF(f)},currentDocument:pre});
  try{localStorage.setItem('arfi_pend',JSON.stringify({key,no,rid}))}catch(e){}
  const r=await fetch(FSU+FSDB+':commit?key='+FSK,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({writes:[
   w('public_counter/order',{n:seq},{updateTime:c.updateTime}),
   w('web_orders/'+no,{...o,no,seq,at},{exists:false}),
   w('public_tracking/'+no,{no,status:'موصول',city:o.city,updatedAt:at,rid},{exists:false})]})});
  if(r.ok)return no;if(r.status==403)throw new Error('rules');
  await new Promise(x=>setTimeout(x,300+Math.random()*700))}
 throw new Error('busy')}
function copyTx(t,b){const ok=()=>b.textContent='✔ کاپی ہو گیا',fb=()=>{const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){}a.remove()};navigator.clipboard?navigator.clipboard.writeText(t).then(ok,fb):fb()}
function orderDone(no){const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(10,30,22,.75);display:flex;padding:14px;overflow:auto';
 const bt='display:block;width:100%;box-sizing:border-box;border-radius:12px;padding:8px;margin-top:8px;font:inherit;text-decoration:none;text-align:center;cursor:pointer;',step=(n,x)=>`<div style="display:flex;gap:8px;align-items:center;margin:4px 0"><b style="flex:none;width:24px;height:24px;line-height:24px;border-radius:50%;background:#eef3ea;color:#1c3a2b;text-align:center;font:600 13px sans-serif">${n}</b><span>${x}</span></div>`;
 d.innerHTML=`<div style="margin:auto;width:100%;max-width:370px;background:#fff;color:#1d2b22;border-radius:20px;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.35);position:relative">
<div style="background:#1c3a2b;color:#fff;text-align:center;padding:16px 12px 10px"><div style="width:52px;height:52px;margin:auto;border-radius:50%;background:#c9a638;font:700 30px/52px sans-serif">✓</div><div style="font-size:1.25rem">آپ کا آرڈر موصول ہو گیا</div><small style="opacity:.8">خریداری کا شکریہ</small></div>
<div style="padding:14px 16px 16px"><div style="border:2px dashed #c9a638;border-radius:14px;background:#fdfaf0;text-align:center;padding:8px"><small>آرڈر نمبر</small><div dir=ltr style="font:700 26px/1.4 sans-serif;letter-spacing:1px">${no}</div><button data-c="${no}" style="${bt}background:#1c3a2b;color:#fff;border:0">📋 نمبر کاپی کریں</button></div>
<div style="margin:10px 0;font-size:.85rem">${step(1,'ہماری ٹیم جلد ہی آپ سے رابطہ کرے گی۔')}${step(2,'مینیو میں «اپنا آرڈر ٹریک کریں» سے آپ اپنا آرڈر ٹریک کر سکتے ہیں۔')}</div>
<a target=_blank href="${wa('میرا آرڈر نمبر '+no+' ہے، مجھے اس کی معلومات چاہیے')}" style="${bt}background:#25d366;color:#fff">واٹس ایپ پر رابطہ کریں</a><button data-c="${SITE_URL}/tracking/${no}" style="${bt}background:#fff;color:#1c3a2b;border:1px solid #1c3a2b">🔗 ٹریکنگ لنک کاپی کریں</button><button data-x=1 style="${bt}background:none;border:0;color:#667">بند کریں</button></div></div>`;
 d.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.x)d.remove();else copyTx(b.dataset.c,b)};document.body.appendChild(d)}
async function place(){const c=ld(),nm=$('#nm').value.trim(),ph=$('#ph').value.trim(),ct=$('#ct').value.trim(),ad=$('#ad').value.trim();
if(!nm||!ph||!ct||!ad){toast('نام، موبائل، پتہ اور شہر لازمی ہیں');return}
const p11=fixPh(ph);if(!p11){toast('موبائل نمبر درست نہیں، 11 ہندسے لکھیں (مثلاً 03001234567)');return}$('#ph').value=p11;
const t=calc(c,code,pay),rest=Math.max(0,t.total-DELIV);
let m='السلام علیکم! میں یہ آرڈر کرنا چاہتا ہوں:\n\n'+c.map((l,i)=>{const pr=gp(l.id),S=saleOf(pr);return (i+1)+') '+pr.n+' ('+pr.v[l.v][0]+') × '+l.q+' = '+fmt(lp(l)*l.q)+(S?' [سیل '+S.pct+'% آف]':'')}).join('\n')+'\n\nپروڈکٹس کی رقم: '+fmt(t.orig);
if(t.sale)m+='\nسیل ڈسکاؤنٹ: -'+fmt(t.sale);
if(t.cp)m+='\nکوڈ ڈسکاؤنٹ (کوڈ: '+code.k+' — '+dlab(code)+'): -'+fmt(t.cp);if(t.adv)m+='\nایڈوانس ڈسکاؤنٹ: -'+fmt(t.adv);
m+='\nڈیلیوری: '+(t.dlv?'+'+fmt(t.dlv):'فری');
m+='\n*کل رقم: '+fmt(t.total)+'*\nادائیگی: '+(pay=='adv'?'ایڈوانس پیمنٹ':'کیش آن ڈیلیوری (ڈیلیوری چارجز '+fmt(DELIV)+' ایڈوانس، باقی '+fmt(rest)+' کورئیر کو)')+'\n\nنام: '+nm+'\nموبائل: '+p11+'\nپتہ: '+ad+'، '+$('#lm').value+'، '+ct+($('#sh').value?'\nدکان/بازار: '+$('#sh').value:'');
if(!FBOK()){window.open(wa(m),'_blank');return}
const b=$('#pob');b.disabled=true;b.textContent='⏳ آرڈر بھیجا جا رہا ہے...';
try{
 if(t.cp&&code.max>0){const u=Number(await fbGet('uses/'+code.id))||0;if(u>=code.max){code=null;toast('❌ یہ کوڈ استعمال کی مقررہ حد پوری کر چکا ہے');cdraw();return}}
 const no=await newWebOrder({name:nm,phone:p11,city:ct,items:m,total:Math.round(t.total)});
 try{await fbPost('orders',{text:'آرڈر نمبر: '+no+'\n'+m,n:nm,p:p11,ct,tot:t.total,at:new Date().toISOString()})}catch(e){}
 if(t.cp&&code.max>0){try{await fbPut('uses/'+code.id,{'.sv':{increment:1}})}catch(e){}}
 sv([]);code=null;try{sessionStorage.removeItem('arfi_code')}catch(e){}cdraw();
 try{localStorage.removeItem('arfi_pend')}catch(e){}
 orderDone(no);if(window.vipOk)saveVip(nm,p11)
}catch(e){b.disabled=false;b.textContent='✅ آرڈر پلیس کریں';const o=$('#pfb');if(o)o.remove();
 b.insertAdjacentHTML('afterend','<div class=info id=pfb style="margin-top:8px">آرڈر براہِ راست جمع نہیں ہو سکا۔ دوبارہ کوشش کریں، یا واٹس ایپ پر بھیج دیں:<br><a class="btn wa" target=_blank href="'+wa(m)+'" style="margin-top:6px">واٹس ایپ پر آرڈر بھیجیں</a></div>')}}

/* ---- Related Products: نیچے ڈاٹس (ہر سلائیڈ کے لیے ایک) ---- */
function relInit(){document.querySelectorAll('.rel .rsl').forEach(el=>{const w=el.parentNode,d=w.nextElementSibling;if(!d||!d.classList.contains('rdt'))return;
 const k=el.children.length,st=el.children[0].offsetWidth+12,vis=Math.max(1,Math.round((el.clientWidth+12)/st)),n=Math.max(1,k-vis+1);
 w.classList.toggle('one',n<2);d.style.display=n<2?'none':'';
 d.innerHTML=Array.from({length:n},(_,i)=>'<button type=button aria-label="'+(i+1)+'" onclick="relGo(this,'+i+')"></button>').join('');relUp(el)})}
function relGo(b,i){const d=b.parentNode,el=d.previousElementSibling.querySelector('.rsl'),rtl=getComputedStyle(el).direction=='rtl';el.scrollTo({left:i*(rtl?-1:1)*(el.children[0].offsetWidth+12),behavior:'smooth'})}
function relUp(el){const d=el.parentNode.nextElementSibling;if(!d||!d.classList.contains('rdt'))return;const st=el.children[0].offsetWidth+12,x=Math.abs(el.scrollLeft),B=d.children;let i=Math.round(x/st);if(x+el.clientWidth>=el.scrollWidth-4)i=B.length-1;i=Math.max(0,Math.min(B.length-1,i));for(let j=0;j<B.length;j++)B[j].classList.toggle('on',j==i)}
addEventListener('resize',()=>{try{relInit()}catch(e){}});

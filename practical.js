(function(){
var COL="#34D399",D=document;
var st=D.createElement("style");st.textContent=".pr-t{width:100%;border-collapse:collapse;font-size:13px}.pr-w{overflow-x:auto;border-radius:14px;border:1px solid var(--bd);margin:8px 0 18px}.pr-t th{background:#16201c;color:var(--lm);padding:9px 8px;text-align:start;white-space:nowrap}.pr-t td{padding:9px 8px;border-top:1px solid var(--bd)}.pr-t td:first-child{font-weight:800;position:sticky;inset-inline-start:0;background:var(--cd)}.pr-y{color:#34D399;font-weight:800}.pr-n{color:#FB7185;font-weight:800}.pr-q{font-size:19px;font-weight:700;padding:14px 4px;line-height:1.7}.pr-a{width:100%;min-height:110px;font:inherit;padding:12px;border-radius:14px;border:1px solid var(--bd);background:var(--bg);color:var(--tx)}.pr-a.ok{border-color:#16a34a}.pr-a.no{border-color:#dc2626}.pr-box{background:var(--cd);border:1px solid var(--bd);border-right:5px solid "+COL+";border-radius:16px;padding:12px;margin-top:12px;font-size:14px;line-height:1.8;white-space:pre-line}.pr-b{display:block;width:100%;margin-top:10px;padding:13px;border-radius:14px;font-weight:800;background:var(--lm);color:#000}.pr-b.s{background:rgba(255,255,255,.08);color:var(--tx)}.pr-m{color:#FBBF24}";D.head.appendChild(st);
var Y=function(v){return v==="نعم"||v.indexOf("نعم")===0?'<span class="pr-y">'+v+'</span>':v==="لا"?'<span class="pr-n">'+v+'</span>':v};
var MONO=[["غلوكوز Glucose","أحادي","نعم","ألدهيدي","6"],["غالاكتوز Galactose","أحادي","نعم","ألدهيدي","6"],["مانوز Mannose","أحادي","نعم","ألدهيدي","6"],["فركتوز Fructose","أحادي","نعم","كيتوني","6"],["ريبوز Ribose","أحادي","نعم","ألدهيدي","5"],["ديوكسي ريبوز Deoxyribose","أحادي مشتق","نعم، عندما يكون حرًا","ألدهيدي","5"],["أرابينوز Arabinose","أحادي","نعم","ألدهيدي","5"],["ريبولوز Ribulose","أحادي","نعم","كيتوني","5"],["كسيلولوز Xylulose","أحادي","نعم","كيتوني","5"]];
var DI=[["مالتوز Maltose","ثنائي","نعم","غلوكوز + غلوكوز","ألدوز + ألدوز"],["لاكتوز Lactose","ثنائي","نعم","غالاكتوز + غلوكوز","ألدوز + ألدوز"],["سكروز Sucrose","ثنائي","لا","غلوكوز + فركتوز","ألدوز + كيتوز"]];
var tbl=function(h,r){return '<div class="pr-w"><table class="pr-t"><tr>'+h.map(function(x){return"<th>"+x+"</th>"}).join("")+"</tr>"+r.map(function(x){return"<tr>"+x.map(function(c,i){return"<td>"+(i===2?Y(c):c)+"</td>"}).join("")+"</tr>"}).join("")+"</table></div>"};
var T=[{id:"fehl",t:"اختبار فهلنغ",qs:[
["لماذا يُسمّى السكر المختزِل بهذا الاسم، مع أنه يتأكسد أثناء التفاعل؟","لأنه يختزل مادة أخرى بمنحها إلكترونات؛ ففي اختبار فهلنغ يختزل النحاس الثنائي، بينما يتأكسد السكر نفسه."],
["لماذا يُستخدم وسط قلوي في اختبار فهلنغ؟","لأن تفاعل فهلنغ يحتاج إلى وسط قلوي مناسب لإرجاع النحاس، كما يساعد هذا الوسط على تحوّل الفركتوز إلى سكريات قادرة على إرجاع النحاس."],
["ما دور طرطرات الصوديوم والبوتاسيوم؟","تُعقّد شوارد النحاس الثنائي وتُبقيها ذائبة في الوسط القلوي، مما يمنع ترسّبها قبل تفاعلها مع السكر."],
["لماذا يُسخّن الأنبوب في الحمام المائي؟","لتسريع تفاعل الأكسدة والإرجاع والمساعدة على ظهور الراسب الأحمر خلال زمن الاختبار."],
["لماذا يُحفظ فهلنغ A منفصلًا عن فهلنغ B ويُخلطان قبل الاختبار؟","للمحافظة على استقرار الكواشف وتقليل تغيّر الكاشف المخلوط أثناء التخزين."],
["ما سبب اللون الأزرق للكاشف؟ وما سبب الراسب الأحمر؟","اللون الأزرق يعود إلى النحاس الثنائي، أما الراسب الأحمر الآجري فهو أكسيد النحاس الأحادي (Cu₂O)."],
["لماذا يعطي الغلوكوز نتيجة إيجابية؟","لأن له كربونًا أنوميريًا حرًا، ويمكن أن تنفتح حلقته إلى شكل ألدهيدي قادر على إرجاع النحاس."],
["لماذا يعطي الفركتوز نتيجة إيجابية رغم أنه كيتوز؟","لأنه يتحول في الوسط القلوي عبر وسائط إنيديولية إلى ألدوزات قادرة على إرجاع النحاس."],
["هل إيجابية الفركتوز تعني أن كل مركّب كيتوني يعطي نتيجة إيجابية؟","لا؛ فإيجابية الفركتوز مرتبطة ببنيته وقدرته على التحول في الوسط القلوي، ولا تنطبق على جميع الكيتونات."],
["لماذا يعطي اللاكتوز والمالتوز نتيجة إيجابية؟","لأن لكل منهما كربونًا أنوميريًا حرًا يمكن أن تنفتح عنده الحلقة، فتظهر الخاصية الإرجاعية."],
["لماذا يعطي السكروز النقي نتيجة سلبية قبل الحلمهة؟","لأن الرابطة الغليكوسيدية تشغل الكربونين الأنوميريين للغلوكوز والفركتوز، فلا يبقى طرف أنوميري حر."],
["لماذا يُعدّ التريهالوز غير مختزِل، بينما الإيزومالتوز مختزِل؟","في التريهالوز يشترك الكربونان الأنوميريان في رابطة α,α(1↔1). أما في الإيزومالتوز فالرابطة α(1→6)، ويبقى الكربون الأنوميري للغلوكوز الثاني حرًا."],
["لماذا قد يصبح السكروز إيجابيًا بعد الحلمهة الحمضية ثم معادلة الوسط؟","لأن الحلمهة تفككه إلى غلوكوز وفركتوز، وهما سكران مختزِلان يعطيان نتيجة إيجابية بعد تعديل الوسط بصورة مناسبة."],
["لماذا لا يمكن إثبات وجود الغلوكوز تحديدًا من نتيجة فهلنغ الإيجابية؟","لأن سكريات أخرى، مثل الفركتوز واللاكتوز والمالتوز، قد تعطي نتيجة إيجابية أيضًا، وقد تتداخل مواد مختزِلة غير سكرية."],
["هل يستبعد فهلنغ السلبي وجود أي نوع من الكربوهيدرات؟","لا؛ فقد تحتوي العينة على كربوهيدرات غير مختزِلة، مثل السكروز قبل الحلمهة."],
["لماذا قد لا يعطي النشاء النقي نتيجة إيجابية واضحة في الاختبار الكيفي؟","لأن عدد نهاياته المختزِلة قليل مقارنةً بحجم جزيئاته، فلا يكون تأثيرها ظاهرًا بالضرورة في الاختبار المعتاد."],
["لماذا قد تصبح عينة النشاء إيجابية بعد تعرضها للأميلاز؟","لأن الأميلاز يحلّل بعض روابط النشاء، منتجًا سكريات ونواتج أصغر ذات نهايات مختزِلة أكثر إتاحة."],
["ما أهمية الشاهد الإيجابي والشاهد السلبي؟","الشاهد الإيجابي، مثل الغلوكوز، يؤكد قدرة الكاشف وظروف الاختبار على إعطاء نتيجة إيجابية. والشاهد السلبي، مثل الماء المقطر، يساعد على كشف التلوث."],
["ما الأسباب المحتملة لنتيجة سلبية رغم وجود سكر مختزِل؟","انخفاض تركيز السكر عن حد الكشف، أو فساد الكاشف، أو عدم كفاية التسخين، أو خطأ في التحضير أو الإجراء."],
["ما المقصود بنتيجة إيجابية كاذبة؟","هي ظهور نتيجة إيجابية رغم غياب السكر المستهدف، مثلًا بسبب وجود مادة أخرى قادرة على إرجاع النحاس أو بسبب تلوث العينة."],
["هل وجود اللون الأسود بدل الراسب الأحمر كافٍ للحكم بإيجابية الاختبار؟","لا؛ فالنتيجة الإيجابية المميزة هي الراسب الأحمر الآجري. قد يدل اللون الأسود على تغيّر الكاشف أو تكوّن أكسيد النحاس الثنائي الأسود."],
["هل يمكن حساب تركيز السكر بدقة من سماكة الراسب أو لونه في هذه التجربة؟","لا؛ فالاختبار هنا كيفي. أما القياس الكمي فيحتاج إلى طريقة معدّلة ومضبوطة، مثل المعايرة أو التسحيح."],
["ما الفرق بين اختباري موليش وفهلنغ؟","الهدف: موليش للكشف العام عن الكربوهيدرات، وفهلنغ للكشف عن الخاصية الإرجاعية.\nالوسط: موليش حمضي قوي، وفهلنغ قلوي.\nالكاشف: موليش ألفا-نفتول وحمض الكبريتيك المركز، وفهلنغ فهلنغ A وفهلنغ B.\nالنتيجة الإيجابية: موليش حلقة بنفسجية عند الحد الفاصل، وفهلنغ راسب أحمر آجري.\nالسكروز قبل الحلمهة: موليش إيجابي عادةً، وفهلنغ سلبي عادةً."],
["هل تكفي نتيجة فهلنغ إيجابية في البول لتشخيص السكري؟","لا؛ لأن الاختبار غير نوعي للغلوكوز. يعتمد تشخيص السكري على اختبارات الدم المعتمدة ومعاييرها."]]}];
var SW="لماذا هل ما التي الذي التي هذا هذه ذلك التي على عند عن من الى الي في مع بعد قبل او ثم كما لكن قد لا لان انه انها وهو وهي يكون تكون ايضا اي كل بين حتي".split(" ");
var nz=function(s){return String(s||"").replace(/[\u060C\u061B\u061F]/g," ").replace(/[\u064b-\u0652\u0640]/g,"").replace(/[إأآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[^\u0600-\u06FFa-zA-Z0-9\u2080-\u2089 ]/g," ").replace(/\s+/g," ").trim()};
var tk=function(s){return nz(s).split(" ").map(function(w){return w.length>3&&w.indexOf("ال")===0?w.slice(2):w})};
function keys(q,a){var qs=tk(q).map(function(w){return w.slice(0,4)}),seen={},o=[];tk(a).forEach(function(w){var k=w.slice(0,4);if(w.length<3||SW.indexOf(w)>-1||qs.indexOf(k)>-1||seen[k])return;seen[k]=1;o.push([w,k])});return o}
function chk(u,q,a){var ut=tk(u),ks=keys(q,a),m=[],x=[];ks.forEach(function(k){(ut.some(function(w){return w.indexOf(k[1])===0})?m:x).push(k[0])});return{ok:ks.length>0&&m.length>=Math.min(2,ks.length)&&m.length/ks.length>=.5,miss:x.slice(0,8),r:ks.length?Math.round(100*m.length/ks.length):0}}
var LSk=function(id){try{return JSON.parse(localStorage.getItem("sciteam_mcq_v2:prac:"+id))||{}}catch(e){return{}}},LSs=function(id,v){try{localStorage.setItem("sciteam_mcq_v2:prac:"+id,JSON.stringify(v))}catch(e){}};
var back=function(){st.tab=99;nav("bio")};
var esc=function(s){return String(s).replace(/[&<>]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})};
function sugars(){app.innerHTML=hd("ملخص السكريات",COL,"bio").replace("nav('bio')","PRAC.back()")+'<h3>السكريات الأحادية</h3>'+tbl(["السكر","أحادي أم ثنائي؟","مختزِل؟","ألدهيدي أم كيتوني؟","عدد الكربونات"],MONO)+'<h3>السكريات الثنائية</h3>'+tbl(["السكر","أحادي أم ثنائي؟","مختزِل؟","الوحدات المكوِّنة","نوع الوحدات"],DI)+'<div class="mu">اسحب الجدول جانبيًا إن لم يظهر كاملًا.</div>';scrollTo(0,0)}
function menu(t){var S=LSk(t.id),n=t.qs.length,d=Object.keys(S).filter(function(k){return S[k]>=1}).length,w=Object.keys(S).filter(function(k){return S[k]<0}).length;
app.innerHTML=hd(t.t,COL,"bio").replace("nav('bio')","PRAC.back()")+'<div class="bn" style="--c:'+COL+'"><div class="ic">✍️</div><div><h2 style="font-size:18px">'+t.t+' – تدريب كتابي</h2><div class="mu">'+n+' سؤال · أتقنت '+d+' · للمراجعة '+w+'</div></div></div><div class="mu" style="margin:10px 0">اكتب جوابك بكلماتك، ثم اضغط «تحقق» لتقارنه بالجواب النموذجي.</div><button class="pr-b" id="pgo">ابدأ التدريب ('+n+' سؤال)</button>'+(w?'<button class="pr-b s" id="pwr">راجع أخطائي ('+w+')</button>':'');
D.getElementById("pgo").onclick=function(){run(t,t.qs.map(function(_,i){return i}))};if(w)D.getElementById("pwr").onclick=function(){run(t,Object.keys(S).filter(function(k){return S[k]<0}).map(Number))}}
function run(t,ids){var Q=ids.slice().sort(function(){return Math.random()-.5}).map(function(i){return{i:i,n:0}}),S=LSk(t.id),k=0,w=0,tot=ids.length;
function next(){if(!Q.length){LSs(t.id,S);app.innerHTML=hd(t.t,COL,"bio").replace("nav('bio')","PRAC.back()")+'<div class="pr-box"><b>خلصت الجلسة ✅</b>\nأجبت صح: '+k+'\nتحتاج إعادة: '+w+'</div><button class="pr-b" id="pr0">رجوع</button>';D.getElementById("pr0").onclick=function(){menu(t)};return}
var e=Q.shift(),q=t.qs[e.i];app.innerHTML=hd(t.t,COL,"bio").replace("nav('bio')","PRAC.back()")+'<div class="mu" style="text-align:center">المتبقي: '+(Q.length+1)+' من '+tot+'</div><div class="pr-q" dir="auto">'+esc(q[0])+'</div><textarea class="pr-a" id="pa" dir="auto" placeholder="اكتب جوابك هنا"></textarea><div id="po"></div><button class="pr-b" id="pc">تحقق</button><button class="pr-b s" id="ps">لا أعرف – أظهر الجواب</button>';scrollTo(0,0);
var ta=D.getElementById("pa"),po=D.getElementById("po");
function fin(ok){if(ok){k++;S[e.i]=Math.max(1,(S[e.i]||0)+1)}else{w++;S[e.i]=-1;if(e.n<2)Q.splice(Math.min(3,Q.length),0,{i:e.i,n:e.n+1})}LSs(t.id,S);var b=D.createElement("button");b.className="pr-b";b.textContent=Q.length?"التالي ←":"إنهاء";b.onclick=next;po.innerHTML="";po.appendChild(b)}
function show(r){ta.disabled=true;D.getElementById("pc").remove();D.getElementById("ps").remove();ta.className="pr-a "+(r&&r.ok?"ok":"no");
if(r&&r.ok){po.innerHTML='<div class="pr-box">✔ إجابتك مطابقة بنسبة '+r.r+'٪ من النقاط المطلوبة.\n\n<b>الجواب النموذجي:</b>\n'+esc(q[1])+'</div>';return fin(true)}
po.innerHTML='<div class="pr-box">'+(r&&r.miss.length?'<span class="pr-m">ينقص جوابك: '+esc(r.miss.join("، "))+'</span>\n\n':"")+'<b>الجواب النموذجي:</b>\n'+esc(q[1])+'</div>';
var y=D.createElement("button");y.className="pr-b s";y.textContent=r?"كانت إجابتي صحيحة (اختلاف صياغة)":"عرفتها";var n=D.createElement("button");n.className="pr-b s";n.textContent=r?"تأكيد: إجابتي ناقصة":"لم أعرفها";y.onclick=function(){fin(true)};n.onclick=function(){fin(false)};po.append(y,n)}
D.getElementById("pc").onclick=function(){if(!ta.value.trim()){ta.focus();return}show(chk(ta.value,q[0],q[1]))};D.getElementById("ps").onclick=function(){show(null)}}
next()}
window.PRAC=function(h){if(h==="prac-sugars")return sugars();var t=T.filter(function(x){return"prac-"+x.id===h})[0];if(t)return menu(t);app.innerHTML="<div class='mu'>غير متوفر</div>"};
window.PRAC.back=back;
if(String(window.CUR||"").indexOf("prac-")===0&&typeof render==="function")render();
})();

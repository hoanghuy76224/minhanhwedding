function cyDefault(){return {kicker:'',open:'tap',thanks:'',tone:'bw'};}
function cyNorm(x){
  const o=Object.assign(cyDefault(),x&&typeof x==='object'?x:{});
  o.kicker=String(o.kicker||'').slice(0,40);o.thanks=String(o.thanks||'').slice(0,300);o.open=o.open==='auto'?'auto':'tap';o.tone=o.tone==='color'?'color':'bw';
  return o;
}
const CY_SAMPLE={};
const Cygne=(()=>{
  const dmy=p=>pad(p.d)+' · '+pad(p.m)+' · '+p.y;
  const city=e=>{const a=String((e&&e.address)||'').split(',').map(s=>s.trim()).filter(Boolean);return a.length?a[a.length-1]:'';};
  function data(c,o){
    const sample=o.mode==='sample'||o.mode==='demo';const A=cyNorm(c.cy||(sample?CY_SAMPLE.cy:null));
    const e0=(c.events||[])[0]||{};const fill=o.mode==='preview'||sample||o.mode==='wizard'||o.mode==='trial';
    return {A,e0,fill,sample,pv:o.mode==='preview',p0:parseD(e0.date),target:evStart(e0),evs:(c.events||[]).filter(e=>e&&(e.date||e.venue||e.address||e.name)),
      g:nm(c.groom,'Tên chú rể'),b:nm(c.bride,'Tên cô dâu'),photos:(c.photos||[]).filter(validAsset),lk:((c.theme||{}).pal)||''};
  }
  const CAM='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l1.6-2h6.8L17 8h3v11H4z"/><circle cx="12" cy="13.2" r="3.4"/></svg>';
  const SMP=['assets/images/de-ph3.webp','assets/images/de-ph1.webp','assets/images/de-ph2.webp','assets/images/de-ph4.webp','assets/images/de-ph5.webp'];
  function pic(d,id,i,cls,alt,slot){
    if(validAsset(id))return '<span class="cy-ph'+(cls?' '+cls:'')+'"'+(slot?SL(slot):'')+'><img src="'+phSrc(id)+'" alt="'+esc(alt||'')+'" decoding="async"></span>';
    if(d.sample)return '<span class="cy-ph cy-smp'+(cls?' '+cls:'')+'" role="img" aria-label="Ảnh cưới mẫu" style="background-image:url(\''+SMP[i%SMP.length]+'\')"></span>';
    if(d.pv)return '<span class="cy-ph cy-noph'+(cls?' '+cls:'')+'"'+(slot?SL(slot):'')+'><span class="cy-phh">'+CAM+'<small>Chạm để thêm ảnh</small></span></span>';
    return '';
  }
  const spot=(d,i,cls,alt)=>pic(d,d.photos[i],i,cls,alt,'p'+i);
  const IC={
    rings:'<circle cx="9" cy="14" r="5.2"/><circle cx="15" cy="14" r="5.2"/><path d="M7.5 6.5 9 4.2l1.5 2.3"/>',
    glass:'<path d="M6 3h4l-.3 5a2.7 2.7 0 0 1-3.4 0z"/><path d="M14 3h4l.3 5a2.7 2.7 0 0 1-3.4 0z"/><path d="M8 10.5V19M16 10.5V19M5.5 19h5M13.5 19h5"/>',
    heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    gift:'<path d="M4 11h16v10H4zM3 7h18v4H3zM12 7v14"/><path d="M12 7c-1.5-3-5-3.5-5-1.2C7 7 9 7 12 7c3 0 5 0 5-1.2C17 3.5 13.5 4 12 7z"/>',
    note:'<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>'
  };
  const ico=(k,cls)=>'<svg class="cy-ic'+(cls?' '+cls:'')+'" viewBox="0 0 24 24" aria-hidden="true">'+(IC[k]||IC.heart)+'</svg>';
  const ARROW='<svg viewBox="0 0 20 10" aria-hidden="true"><path d="M0 5h18M14 1l4 4-4 4"/></svg>';
  const LACE='<i class="cy-lace" aria-hidden="true"></i>';
  const head=(k,t,light)=>'<header class="cy-hd rv'+(light?' cy-hdl':'')+'"><p class="cy-kk">'+k+'</p><h2 class="cy-h2">'+t+'</h2></header>';
  /* drifting swan feathers (pure decoration) */
  const FEATH=n=>'<span class="cy-fth" aria-hidden="true">'+Array.from({length:n},(_,i)=>'<i class="cy-fe cy-fe'+(i%3)+'" style="--x:'+((i*37+11)%92+2)+'%;--d:'+(11+(i*5)%7)+'s;--dl:'+(-(i*2.7)%13).toFixed(1)+'s;--s:'+(.6+((i*13)%5)/12).toFixed(2)+';--r:'+((i*47)%60-30)+'deg"></i>').join('')+'</span>';
  /* ---- cover: watercolour, script names, the toile bow, music ---- */
  function cover(c,d,o){
    const p=d.p0,e=d.e0,hm=String(e.time||'').match(/^(\d{1,2}):(\d{2})$/),nk=Math.min(1,8.2/Math.max(d.g.length,d.b.length,1));
    const n1=c.guestSide==='gai'?d.b:d.g,n2=c.guestSide==='gai'?d.g:d.b;
    return '<!--§cover--><section class="isec cy-cover" aria-label="Bìa thiệp">'+FEATH(5)
      +'<p class="cy-kick"><span>'+esc(d.A.kicker||'Thiệp mời cưới')+'</span></p>'
      +'<h1 class="cy-nm" style="--nk:'+nk.toFixed(2)+'"><span class="cy-w1">'+esc(n1)+'</span><i class="cy-w2">&amp;</i><span class="cy-w3">'+esc(n2)+'</span></h1>'
      +'<p class="cy-date">'+(p?'<span>'+esc(WD[p.wd])+'</span><b>'+dmy(p)+'</b><span>'+(hm?pad(+hm[1])+':'+hm[2]:'')+'</span>':'<b>Ngày cưới</b>')+'</p>'
      +(!(c.cy&&c.cy.hideCoverWhere)&&(city(e)||e.venue)?'<p class="cy-where">'+esc([e.venue,city(e)].filter(Boolean).filter((x,i,a)=>a.indexOf(x)===i).join(' · '))+'</p>':'')
      +'<i class="cy-veil cy-vl" aria-hidden="true"></i><i class="cy-veil cy-vr" aria-hidden="true"></i>'
      +'<button type="button" class="cy-tie" aria-label="Chạm vào nơ để mở thiệp"><i class="cy-rb cy-rb-l" aria-hidden="true"></i><i class="cy-rb cy-rb-r" aria-hidden="true"></i>'
      +'<span class="cy-sbow" aria-hidden="true"><span class="cy-sbw"><i class="cy-sb cy-sb-full"></i><span class="cy-sqw"><i class="cy-sq cy-sq-a"></i><i class="cy-sq cy-sq-b"></i></span><i class="cy-hv cy-hv-l"></i><i class="cy-hv cy-hv-r"></i><i class="cy-kring"></i></span></span></button>'
      +'<p class="cy-tiehint" aria-hidden="true">Chạm vào nơ để mở thiệp</p>'
      +'<p class="cy-cue" aria-hidden="true"><span>Kéo xuống để đọc thư</span><i></i></p></section>';
  }
  function invite(c,d,o){
    const gp=c.groomParents||{},bp=c.brideParents||{},e=(c.events||[])[c.invitationEvent||0]||d.e0,p=parseD(e.date);
    const fam=(lbl,q)=>(q.father||q.mother)?'<div class="cy-fam"><span>'+lbl+'</span>'+(q.father?'<p>Ông '+esc(q.father)+'</p>':'')+(q.mother?'<p>Bà '+esc(q.mother)+'</p>':'')+(q.address?'<p class="cy-family-address">'+esc(q.address)+'</p>':'')+'</div>':'';
    const hasF=gp.father||gp.mother||bp.father||bp.mother;const hm=String(e.time||'').match(/^(\d{1,2}):(\d{2})$/);
    const isBrideSide=c.guestSide==='gai';
    const famsHTML=isBrideSide?(fam('Nhà gái',bp)+fam('Nhà trai',gp)):(fam('Nhà trai',gp)+fam('Nhà gái',bp));
    const c1=isBrideSide?(c.fullBride||d.b):(c.fullGroom||d.g);
    const c2=isBrideSide?(c.fullGroom||d.g):(c.fullBride||d.b);
    return '<!--§invite--><section class="isec cy-sec cy-invite" aria-label="Lời mời"><div class="cy-in">'
      +'<p class="cy-script rv">'+esc(o.invHead||'Trân trọng kính mời')+'</p><p class="cy-guest rv">'+esc(o.guestLabel||'Quý khách')+'</p>'
      +'<p class="cy-lead rv">'+esc(String(c.invitation||'').trim()||(d.fill?CY_SAMPLE.invitation:DEFAULT_INVITE))+'</p>'
      +(hasF?'<div class="cy-fams rv">'+famsHTML+'</div>':'')
      +'<p class="cy-cnm rv"><span>'+esc(c1)+'</span><small>&amp;</small><span>'+esc(c2)+'</span></p><p class="cy-ceremony-label rv">Lễ thành hôn<br>được tổ chức vào hồi</p>'
      +(p?'<div class="cy-wh rv"><div><small>'+esc(WD[p.wd])+'</small>'+(hm?'<small>'+pad(+hm[1])+':'+hm[2]+'</small>':'')+'</div><b>'+pad(p.d)+'</b><div><small>Tháng '+pad(p.m)+'</small><small>'+p.y+'</small></div></div>'
        +'<p class="cy-lunar rv">'+esc(lunarText(e.date))+'</p>':'')
      +(e.venue?'<p class="cy-cv rv">'+esc(e.venue)+'</p>':'')+(e.address?'<p class="cy-ca rv">'+esc(e.address)+'</p>':'')+'<i class="cy-swans rv" role="img" aria-label="Đôi thiên nga ghép thành trái tim"></i></div></section>';
  }
  function count(c,d){
    if(!(d.target>Date.now()))return '';const p=d.p0;
    return '<!--§count--><section class="isec cy-sec cy-band cy-count" aria-label="Đếm ngược"><div class="cy-in">'+head('Đếm ngược','Ngày chung đôi',true)
      +'<div class="cy-cdw rv"><div class="cd cy-cd" data-cd="'+d.target+'">'+cdCells(d.target)+'</div></div>'
      +(p?'<p class="cy-csub rv">'+esc(WD[p.wd])+', ngày '+pad(p.d)+' tháng '+pad(p.m)+' năm '+p.y+'</p>':'')+'</div>'+LACE+'</section>';
  }
  /* the couple: a heart locket on pearls over blue damask */
  function couple(c,d){
    const P=[['b','Cô dâu',d.b,c.bridePhoto,c.brideIntro,d.sample?CY_SAMPLE.brideIntro:'',4],['g','Chú rể',d.g,c.groomPhoto,c.groomIntro,d.sample?CY_SAMPLE.groomIntro:'',5]];
    const any=P.some(x=>validAsset(x[3])||String(x[4]||'').trim());if(!any&&!d.sample&&!d.pv)return '';
    const heart=(x,i)=>validAsset(x[3])?'<span class="cy-hrt cy-hrt'+i+'"'+SL(x[0])+'><img src="'+phSrc(x[3])+'" alt="Ảnh '+x[1].toLowerCase()+' '+esc(x[2])+'" loading="lazy"></span>'
      :d.pv&&!d.sample?'<span class="cy-hrt cy-hrt'+i+' cy-hrte"'+SL(x[0])+'></span>':'<span class="cy-hrt cy-hrt'+i+'" role="img" aria-label="Ảnh mẫu" style="background-image:url(\'assets/images/de-ph'+x[6]+'.webp\')"></span>';
    const cap=x=>{const intro=String(x[4]||'').trim()||x[5];return '<figure class="cy-who"><figcaption><span class="cy-role">'+x[1]+'</span><b>'+esc(x[2])+'</b>'+(intro?'<span>'+esc(intro)+'</span>':'')+'</figcaption></figure>';};
    return '<!--§couple--><section class="isec cy-sec cy-band cy-couple" aria-label="Cô dâu và chú rể"><div class="cy-in">'+head('Cô dâu &amp; chú rể','Hai chúng mình',true)
      +'<div class="cy-lkw rv"><i class="cy-lk" aria-hidden="true"></i>'+heart(P[0],0)+heart(P[1],1)+'</div>'
      +'<div class="cy-whos rv">'+cap(P[0])+'<i class="cy-amp" aria-hidden="true">&amp;</i>'+cap(P[1])+'</div></div>'+LACE+'</section>';
  }
  function story(c,d){
    const txt=String(c.story||'').trim()||(d.fill?CY_SAMPLE.story:'');if(!txt)return '';
    const paras=txt.split(/\n+/).map(s=>s.trim()).filter(Boolean);const ph=spot(d,0,'cy-frph','Ảnh cưới');
    return '<!--§story--><section class="isec cy-sec cy-story" aria-label="Câu chuyện tình yêu"><div class="cy-stb'+(ph?'':' cy-stb0')+'"><div class="cy-in">'+head('Câu chuyện','Chuyện chúng mình')
      +(ph?'<div class="cy-frw rv">'+ph+'<i class="cy-frame" aria-hidden="true"></i></div>':'')+'</div>'+LACE+'</div><div class="cy-in">'
      +'<div class="cy-card cy-stc rv">'+paras.map((p,i)=>'<p'+(i?'':' class="cy-first"')+'>'+esc(p)+'</p>').join('')+'<p class="cy-from">'+esc(d.b)+' <i>&amp;</i> '+esc(d.g)+'</p></div></div></section>';
  }
  function cal(c,d){
    const p=d.p0;if(!p)return '';
    const first=new Date(p.y,p.m-1,1).getDay(),days=new Date(p.y,p.m,0).getDate(),lead=(first+6)%7;
    let cells='';for(let i=0;i<lead;i++)cells+='<span></span>';
    for(let n=1;n<=days;n++)cells+=n===p.d?'<span class="cy-cday">'+ico('heart','cy-chrt')+'<b>'+n+'</b></span>':'<span>'+n+'</span>';
    return '<!--§cal--><section class="isec cy-sec cy-cal" aria-label="Lịch ngày cưới"><div class="cy-in">'+head('Lưu lại ngày này','Tháng '+pad(p.m)+' · '+p.y)
      +'<div class="cy-card cy-calc rv"><div class="cy-grid" role="presentation">'+['T2','T3','T4','T5','T6','T7','CN'].map(x=>'<em>'+x+'</em>').join('')+cells+'</div><p class="cy-calsub">'+esc(WD[p.wd])+', ngày '+pad(p.d)+' tháng '+pad(p.m)+' năm '+p.y+'<br><i>'+esc(lunarText(d.e0.date))+'</i></p></div></div></section>';
  }
  const PLAN='<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path class="cy-pl-r" d="M-10 150C60 128 96 160 160 138S270 92 340 108"/><g class="cy-pl-s"><path d="M-10 60H330M-10 100C90 96 170 104 330 92M40-10V210M118-10C112 60 126 140 120 210M206-10V210M268-10C276 70 262 140 270 210"/></g><g class="cy-pl-p"><path d="M160 104s-9-8.4-9-15a9 9 0 0 1 18 0c0 6.6-9 15-9 15z"/><circle cx="160" cy="89" r="3"/></g></svg>';
  function events(c,d){
    if(!d.evs.length)return '';
    const L=d.evs.filter(e=>e.address||e.venue),live=!!window.LM_HOSTED,q=e=>encodeURIComponent([e.venue,e.address].filter(Boolean).join(', ')),m=e=>e.mapQ?encodeURIComponent(e.mapQ):q(e);
    const tabs=L.length>1?'<div class="cy-tabs" role="tablist">'+L.map((e,i)=>'<button type="button" role="tab" class="cy-tab'+(i?'':' on')+'" aria-selected="'+(i?'false':'true')+'" data-cy-map="'+i+'" data-q="'+q(e)+'" data-m="'+m(e)+'" data-u="'+esc(mapLink(e))+'">'+esc(e.name||('Sự kiện '+(i+1)))+'</button>').join('')+'</div>':'';
    const box=!L.length?'':live?'<div class="cy-mapbox"><iframe class="cy-ifr" title="Bản đồ đến '+esc(L[0].venue||L[0].address)+'" src="https://www.google.com/maps?q='+m(L[0])+'&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>'
      :'<div class="cy-mapbox cy-plan">'+PLAN+'</div>';
    return '<!--§events--><section class="isec cy-sec cy-events" aria-label="Thời gian và địa điểm"><i class="cy-fl cy-fl1" aria-hidden="true"></i><i class="cy-fl cy-fl2" aria-hidden="true"></i><div class="cy-in">'+head('Trân trọng kính mời','Quý khách')+'<p class="cy-lead cy-party-invite rv">Đến dự bữa tiệc chung vui cùng gia đình chúng tôi</p>'
      +'<div class="cy-evs">'+d.evs.map((e,i)=>{const q2=parseD(e.date),gc=gcal(c,e),s=' '+strip(String(e.name||'')).toLowerCase()+' ',party=/tiec|party|dinner|an /.test(s)||(i%2===1&&!/le /.test(s));
        return '<article class="cy-card cy-ev rv">'+ico(party?'glass':'rings','cy-evi')+'<h3 class="cy-evn">'+esc(e.name||('Sự kiện '+(i+1)))+'</h3>'
          +(e.time?'<p class="cy-evt">'+esc(e.time)+'</p>':'')+(q2?'<p class="cy-evdt">'+esc(WD[q2.wd])+' · '+pad(q2.d)+'.'+pad(q2.m)+'.'+q2.y+'</p>':'')
          +(e.venue?'<p class="cy-evv">'+esc(e.venue)+'</p>':'')+(e.detail?'<p class="cy-event-detail">'+esc(e.detail)+'</p>':'')+(e.address?'<p class="cy-eva">'+esc(e.address)+'</p>':'')
          +(e.hideButtons?'':'<div class="cy-btns">'+((e.venue||e.address)?'<a class="cy-btn" href="'+esc(mapLink(e))+'" target="_blank" rel="noopener">Chỉ đường'+ARROW+'</a>':'')+(gc?'<a class="cy-btn" href="'+esc(gc)+'" target="_blank" rel="noopener">Thêm vào lịch'+ARROW+'</a>':'')+'</div>')+'</article>';}).join('')+'</div>'
      +(L.length?'<div class="cy-map rv">'+tabs+'<div class="cy-mapf">'+box+'</div><p class="cy-mapv">'+esc([L[0].venue,L[0].address].filter(Boolean).join(' · '))+'</p><div class="cy-btns"><a class="cy-btn cy-btnf cy-mapgo" href="'+esc(mapLink(L[0]))+'" target="_blank" rel="noopener">Mở Google Maps'+ARROW+'</a></div></div>':'')
      +'</div></section>';
  }
  /* the programme hangs on a looping thread; a swan glides down it with the scroll */
  function thread(n){const H=n*100,pts=[];for(let i=0;i<=n*24;i++){const t=i/24,y=t*100,x=50+Math.sin(t*Math.PI)*22;pts.push((i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1));}return {d:pts.join(' '),H};}
  function timeline(c,d){
    const Lt=(c.timeline||[]).filter(x=>x&&(x.time||x.title));const list=Lt.length?Lt:(d.fill?CY_SAMPLE.timeline:[]);if(!list.length)return '';
    const th=thread(list.length);
    return '<!--§timeline--><section class="isec cy-sec cy-prog" aria-label="Lịch trình"><div class="cy-in">'+head('Lịch trình','Ngày hôm ấy')
      +'<div class="cy-steps rv" style="--n:'+list.length+'"><svg class="cy-thr" viewBox="0 0 100 '+th.H+'" preserveAspectRatio="none" aria-hidden="true"><path class="cy-thb" vector-effect="non-scaling-stroke" d="'+th.d+'"/><path class="cy-thp" pathLength="1" vector-effect="non-scaling-stroke" d="'+th.d+'"/></svg>'
      +'<i class="cy-glide" aria-hidden="true"></i>'
      +list.map((x,i)=>'<div class="cy-st cy-st'+(i%2)+'" style="--i:'+i+'"><b>'+esc(x.time||'')+'</b><span>'+esc(x.title||'')+'</span><i class="cy-dot" aria-hidden="true"></i></div>').join('')+'</div></div></section>';
  }
  function album(c,d){
    const start=String(c.story||'').trim()||d.sample||d.pv?1:0;
    const own=d.photos.slice(start,start+15).length,cnt=own||((d.sample||d.pv)?5:0);if(!cnt)return '';
    let h='';for(let i=0;i<cnt;i++){const x=spot(d,start+i,'cy-aph','Ảnh cưới '+(2+i));if(x)h+='<figure class="cy-alb cy-alb'+(i%5)+' rv">'+x+'</figure>';}
    return '<!--§album--><section class="isec cy-sec cy-album" aria-label="Album ảnh"><div class="cy-in">'+head('Album','Những khoảnh khắc')+'<div class="cy-albs">'+h+'</div><p class="cy-tip rv">Chạm vào ảnh để xem lớn</p></div></section>';
  }
  const RCOL=[['#8FAAC4','Xanh phấn'],['#C9D6E3','Xanh sương'],['#6E8AA8','Xanh khói'],['#F6F2EA','Trắng ngà'],['#FFFFFF','Trắng'],['#B8BEC8','Bạc'],['#2E3644','Xanh than'],['#E8D9D3','Hồng phấn'],['#D8C3A5','Be'],['#5B1F28','Đỏ rượu'],['#2B2B2B','Đen'],['#9CAF9A','Xanh sage'],['#1F2A44','Xanh đêm']];
  function colName(hex){const h=v=>[1,3,5].map(i=>parseInt(v.slice(i,i+2),16));const a=h(hex);let best='',bd=1e9;for(const [v,n] of RCOL){const b=h(v);const dd2=2*(a[0]-b[0])**2+4*(a[1]-b[1])**2+3*(a[2]-b[2])**2;if(dd2<bd){bd=dd2;best=n;}}return best||hex;}
  function dress(c,d){
    const D=c.dress||{};let note=String(D.note||'').trim(),cols=(D.colors||[]).filter(x=>/^#[0-9a-f]{6}$/i.test(x));
    if(!note&&!cols.length){if(!d.fill)return '';note=CY_SAMPLE.dress.note;cols=CY_SAMPLE.dress.colors;}
    return '<!--§dress--><section class="isec cy-sec cy-dress" aria-label="Dress code"><div class="cy-in">'+head('Dress code','Trang phục')
      +(note?'<p class="cy-lead rv">'+esc(note)+'</p>':'')+(cols.length?'<div class="cy-tbs rv">'+cols.slice(0,6).map((x,i)=>'<span class="cy-tb" style="--c:'+esc(x)+';--i:'+i+'"><i class="cy-tbc" aria-hidden="true"></i><b>'+esc(colName(x))+'</b></span>').join('')+'</div>':'')+'</div></section>';
  }
  function rsvp(c,d,o){
    if(!c.rsvpOn)return '';
    const n1=c.guestSide==='gai'?d.b:d.g,n2=c.guestSide==='gai'?d.g:d.b;
    return '<!--§rsvp--><section class="isec cy-sec cy-band cy-rsvp" id="cy-rsvp" aria-label="Xác nhận tham dự"><div class="cy-in">'+head('Xác nhận tham dự','Phúc đáp &amp; lời chúc',true)
      +'<div class="cy-card cy-form-w rv"><p class="cy-by">Xác nhận tham dự và gửi lời chúc tới<br>'+esc(n1)+' &amp; '+esc(n2)+'</p>'
      +''+rsvpShared(Object.assign({},o,{rsvpCfg:o.rsvpCfg||c.rsvpCfg||{}}),RSVP_SKIN.cy)+'</div></div>'+LACE+'</section>';
  }
  function gift(c,d,o){
    if(!hasGift(c,o))return '';
    return '<!--§gift--><section class="isec cy-sec cy-gift" aria-label="Mừng cưới"><div class="cy-in">'+head('Mừng cưới','Hộp mừng cưới')
      +'<div class="cy-card cy-gc rv"><i class="cy-gseal" aria-hidden="true"></i><p>Sự hiện diện của bạn là món quà quý giá nhất. Nếu muốn gửi thêm lời chúc phúc, bạn có thể dùng hộp mừng cưới.</p>'
      +'<button class="cy-btn cy-btnf cy-giftb" type="button" data-gift aria-label="Mở hộp mừng cưới">Gửi mừng cưới'+ARROW+'</button></div></div></section>';
  }
  function wishes(c,d,o){
    if(!c.wishesOn)return '';
    return '<!--§wishes--><section class="isec cy-sec cy-wishes" aria-label="Lời chúc"><div class="cy-in">'+head('Sổ lưu bút','Lời chúc phúc')+'<div class="cy-card cy-book rv"><div class="cy-wl" id="wishes-list">'+wishesHTML(o.wishes||[])+'</div></div></div></section>';
  }
  function thanks(c,d){
    const p=d.p0;
    const n1=c.guestSide==='gai'?d.b:d.g,n2=c.guestSide==='gai'?d.g:d.b;
    return '<!--§thanks--><section class="isec cy-sec cy-band cy-thanks" aria-label="Lời cảm ơn">'+FEATH(5)+'<div class="cy-in"><i class="cy-swan1 rv" role="img" aria-label="Đôi thiên nga"></i><p class="cy-thscr rv">Cảm ơn</p>'
      +'<p class="cy-thx rv">'+esc(d.A.thanks||'Cảm ơn bạn đã dành thời gian đọc tấm thiệp nhỏ này. Thật hạnh phúc nếu được đón bạn trong ngày vui của chúng mình.')+'</p>'
      +'<p class="cy-sig rv"><span>'+esc(n1)+'</span><i>&amp;</i><span>'+esc(n2)+'</span></p>'+(p?'<p class="cy-thd rv">'+dmy(p)+'</p>':'')+'</div></section>';
  }
  function article(c,o){
    const t=TPL[c.template]||TPL.cygne;const d=data(c,o);const V=x=>typeof vidSection==='function'?vidSection(c,o,x):'';
    return layoutFinish(c,o,'<article class="inv inv-cy'+(o.mode==='preview'?' is-preview':'')+(o.cyIntro?' cy-sealed':'')+(d.A.tone==='color'?' cy-color':'')+'" data-open="'+d.A.open+'" data-look="'+esc(d.lk)+'" style="'+tplVars(t)+'">'
      +cover(c,d,o)+V('top')+invite(c,d,o)+count(c,d)+couple(c,d)+story(c,d)+V('story')+cal(c,d)+events(c,d)+timeline(c,d)+album(c,d)+dress(c,d)+rsvp(c,d,o)+gift(c,d,o)+wishes(c,d,o)+V('end')+thanks(c,d)
      +'<!--§foot--><footer class="inv-foot cy-foot">Dino Wedding Service</footer></article>');
  }
  /* the opener: a four-flap envelope of embossed blue paper filling the screen */
  function env(c,o){
    const d=data(c,o);
    const n1=c.guestSide==='gai'?d.b:d.g,n2=c.guestSide==='gai'?d.g:d.b;
    const flap=(s)=>'<span class="cy-flap cy-f-'+s+'" aria-hidden="true"><span class="cy-fx"><i class="cy-ff"></i><i class="cy-fb"></i></span></span>';
    return '<div class="cy-stage" id="env-stage" role="dialog" data-look="'+esc(d.lk)+'" aria-label="Thiệp mời của '+esc(n1)+' và '+esc(n2)+'">'
      +'<i class="cy-bg" aria-hidden="true"></i><div class="cy-recipient">Kính gửi<br><b>'+esc(o.guestLabel||'Quý gia đình')+'</b></div><div class="cy-env">'
      +'<i class="cy-pocket" aria-hidden="true"></i>'
      +'<span class="cy-card0" aria-hidden="true"><span class="cy-c0k">'+esc(d.A.kicker||'Thiệp mời cưới')+'</span><i class="cy-c0s"></i></span>'
      +flap('l')+flap('r')+flap('b')+flap('t')
      +'<button class="cy-open" type="button" id="env-seal" aria-label="Chạm vào con dấu sáp để mở thiệp"><span class="cy-sealw"><i class="cy-seal cy-sl"></i><i class="cy-seal cy-sr"></i><i class="cy-ring"></i></span></button>'
      +'</div></div>';
  }
  function mini(c){
    const p=parseD(((c.events||[])[0]||{}).date),g=nm(c.groom,'Chú rể'),b=nm(c.bride,'Cô dâu');
    return '<div class="cym"><span class="cym-n"><b>'+esc(b)+'</b><i>&amp;</i><b>'+esc(g)+'</b></span><span class="cym-d">'+(p?pad(p.d)+' · '+pad(p.m)+' · '+p.y:'Thiên nga & ren')+'</span><i class="cym-bow"></i></div>';
  }
  function lightbox(src,alt){
    const ov=document.createElement('div');ov.className='cy-lb';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Xem ảnh');
    ov.innerHTML='<img src="'+src+'" alt="'+esc(alt||'')+'"><button type="button" class="cy-lbx" aria-label="Đóng">×</button>';document.body.appendChild(ov);
    const close=()=>{document.removeEventListener('keydown',k);ov.remove();};const k=e=>{if(e.key==='Escape')close();};
    ov.addEventListener('click',close);document.addEventListener('keydown',k);try{$('.cy-lbx',ov).focus();}catch(e){}
  }
  function start(root,o){
    const art=root&&$('.inv-cy',root);if(!art)return null;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let io=null,on=false,done=false,opened=false,stopped=false,ended=false,tied=false,untying=false,T=[],anims=[],raf=0;
    const lock=v=>document.documentElement.classList.toggle('cy-lock',v);
    const later=(f,ms)=>{T.push(setTimeout(()=>{if(!stopped&&!ended)f();},ms));};
    const A=(el,k,o2)=>{if(!el||!el.animate)return null;const a=el.animate(k,Object.assign({fill:'both'},o2));anims.push(a);return a;};
    const onClick=e=>{
      const im=e.target.closest('.cy-album .cy-ph img');if(im){lightbox(im.src,im.alt);return;}
      const sm=e.target.closest('.cy-album .cy-smp');if(sm){const u=(sm.style.backgroundImage.match(/url\(["']?([^"')]+)/)||[])[1];if(u)lightbox(u,'Ảnh cưới mẫu');return;}
      if(e.target.closest('.cy-tie')){if(tied)untie();return;}
      const tb=e.target.closest('[data-cy-map]');if(tb){$$('[data-cy-map]',art).forEach(b=>{const s=b===tb;b.classList.toggle('on',s);b.setAttribute('aria-selected',String(s));});
        const f=$('.cy-ifr',art);if(f)f.src='https://www.google.com/maps?q='+tb.dataset.m+'&output=embed';const a=$('.cy-mapgo',art);if(a)a.href=tb.dataset.u;
        const v=$('.cy-mapv',art);if(v)v.textContent=decodeURIComponent(tb.dataset.q).replace(/, /,' · ');}
    };
    art.addEventListener('click',onClick);
    /* the swan glides along the programme thread as the page scrolls */
    const steps=$('.cy-steps',art),glide=$('.cy-glide',art),path=steps&&$('.cy-thr path',steps);
    let len=0;const place=()=>{raf=0;if(!steps||!glide||!path)return;const r=steps.getBoundingClientRect(),vh=innerHeight;
      const k=Math.max(0,Math.min(1,(vh*.55-r.top)/Math.max(1,r.height)));if(!len)try{len=path.getTotalLength();}catch(e){len=0;}
      if(!len)return;const pt=path.getPointAtLength(k*len),pt2=path.getPointAtLength(Math.min(len,k*len+len*.01));
      const sx=r.width/100,sy=r.height/(+path.ownerSVGElement.viewBox.baseVal.height||100);
      glide.style.transform='translate('+(pt.x*sx).toFixed(1)+'px,'+(pt.y*sy).toFixed(1)+'px) translate(-50%,-78%) scaleX('+(pt2.x>=pt.x?1:-1)+')';
      steps.style.setProperty('--k',k.toFixed(3));};
    const onScroll=()=>{if(!raf)raf=requestAnimationFrame(place);};
    function reveal(){
      lock(false);art.classList.remove('cy-sealed','cy-opening');art.classList.add('cy-shown','cy-written');
      if(!done){done=true;if(api.onReveal)try{api.onReveal();}catch(e){}}
      addEventListener('scroll',onScroll,{passive:true});document.addEventListener('scroll',onScroll,{passive:true,capture:true});place();
      if(on||reduce)return;on=true;art.classList.add('cy-enter');
      $$('.cy-sec',art).forEach(s=>$$('.rv',s).forEach((el,i)=>el.style.setProperty('--rd',(Math.min(i,6)*.08).toFixed(2)+'s')));
      if('IntersectionObserver' in window){io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.08});$$('.rv',art).forEach(el=>io.observe(el));}
      else $$('.rv',art).forEach(el=>el.classList.add('in'));
    }
    function finish(){if(ended)return;ended=true;T.forEach(clearTimeout);T=[];anims.forEach(a=>{try{a.finish();}catch(e){}});reveal();}
    /* the names are written out in script, line by line */
    function write(){
      art.classList.add('cy-writing');
      const ls=[$('.cy-w1',art),$('.cy-w2',art),$('.cy-w3',art)].filter(Boolean),dur=[1100,420,1100];let t=0;
      ls.forEach((el,i)=>{A(el,[{clipPath:'inset(-30% 100% -40% -8%)',opacity:1},{clipPath:'inset(-30% -8% -40% -8%)',opacity:1}],{duration:dur[i],delay:t,easing:'cubic-bezier(.45,.1,.35,1)'});t+=dur[i]-120;});
      later(()=>art.classList.add('cy-written'),t-200);later(settle,t+500);
    }
    /* the envelope is open and the names are written: the card stays tied with a silk bow until the guest pulls it */
    function settle(){
      if(tied||ended)return;anims.forEach(a=>{try{a.finish();}catch(e){}});anims=[];
      const tie=$('.cy-tie',art);if(!tie||reduce){finish();return;}
      tied=true;art.classList.remove('cy-sealed','cy-opening','cy-writing');art.classList.add('cy-written','cy-tied');
      placeVeil();setTimeout(placeVeil,1300);addEventListener('resize',onResize);
    }
    /* the untie, after the owner's reference: the bow ties a sheet of sheer organza gathered over the card.
       A film of real photos of this bow (loops pulled out, tails drawn taut along the band, the knot gives) runs first,
       sprite sv/cy-untie.webp on two cross-fading layers. Then the two halves of the ribbon are drawn out to the sides
       with the band; the organza, held by them, opens from the middle like a diamond and slides away. */
    const UN={n:36,cols:8,rows:5,keys:[0, 5, 10, 15, 20, 25, 30, 35],at:[0,380,660,940,1200,1420,1620,1800]};
    let vg=null;
    function placeVeil(){
      const cov=$('.cy-cover',art),kr=$('.cy-kring',art),vl=$('.cy-vl',art),vr=$('.cy-vr',art);if(!cov||!kr||!vl||!vr)return null;
      const c=cov.getBoundingClientRect(),k=kr.getBoundingClientRect(),W=c.width,H=c.height,kx=k.left+k.width/2-c.left,ky=k.top+k.height/2-c.top;
      if(!W||!H)return null;
      let hv=Math.max(ky,H-ky)*2.1,wv=hv*0.55798;if(wv<Math.max(kx,W-kx)*2.1){wv=Math.max(kx,W-kx)*2.1;hv=wv/0.55798;}
      const bx=W+kx-wv*0.4922,by=ky-hv*0.5;
      [vl,vr].forEach(v=>{v.style.left=(-W)+'px';v.style.width=(3*W)+'px';v.style.height=H+'px';v.style.backgroundSize=wv+'px '+hv+'px';v.style.backgroundPosition=bx+'px '+by+'px';});
      vl.style.clipPath='polygon(0 0,'+(W+kx)+'px 0,'+(W+kx)+'px '+H+'px,0 '+H+'px)';
      vr.style.clipPath='polygon('+(W+kx)+'px 0,'+(3*W)+'px 0,'+(3*W)+'px '+H+'px,'+(W+kx)+'px '+H+'px)';
      return vg={W,H,kx,ky};
    }
    let rq=0;const onResize=()=>{if(!untying&&!rq)rq=requestAnimationFrame(()=>{rq=0;placeVeil();});};
    function untie(){
      if(!tied||untying)return;placeVeil();untying=true;tied=false;art.classList.remove('cy-tied');art.classList.add('cy-untying','cy-untie2');
      const q=s=>$(s,art),la=q('.cy-sq-a'),lb=q('.cy-sq-b'),K=UN.keys,AT=UN.at,END=AT[AT.length-1];
      const pos=(el,i)=>{const r=Math.floor(i/UN.cols),c=i%UN.cols;el.style.backgroundPosition=(c/(UN.cols-1)*100)+'% '+(r/(UN.rows-1)*100)+'%';};
      const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
      const frameAt=ms=>{if(ms>=END)return UN.n-1;let i=0;while(ms>AT[i+1])i++;return K[i]+ease((ms-AT[i])/(AT[i+1]-AT[i]))*(K[i+1]-K[i]);};
      A(q('.cy-sbow'),[{transform:'none'},{transform:'translateY(.6cqi)',offset:.3},{transform:'none'}],{duration:480,easing:'ease-out'});
      const t0=performance.now();pos(la,0);pos(lb,1);
      (function step(now){
        if(stopped)return;const ms=Math.max(0,now-t0),f=frameAt(ms),i=Math.floor(f);
        if(f>=K[6])art.classList.add('cy-cut');
        pos(la,i);pos(lb,Math.min(UN.n-1,i+1));lb.style.opacity=String(f-i);
        if(ms<END)raf=requestAnimationFrame(step);else{pos(la,UN.n-1);lb.style.opacity='0';}
      })(t0);
      later(()=>{
        art.classList.add('cy-untie3');
        const g=vg||placeVeil()||{W:art.getBoundingClientRect().width,H:innerHeight,kx:art.getBoundingClientRect().width/2,ky:innerHeight*.6};
        const W=g.W,H=g.H,kx=g.kx,ky=g.ky,D=Math.max(kx,W-kx)+W*.12,DUR=1250,N=12,e=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
        /* the ribbon ends and the band halves go out together */
        [['l',-1],['r',1]].forEach(([s,dir])=>{
          const kf=[];for(let j=0;j<=N;j++){const t=j/N;kf.push({offset:t,transform:'translateX('+(dir*D*e(t)).toFixed(1)+'px)'});}
          A(q('.cy-hv-'+s),kf,{duration:DUR,easing:'linear'});A(q('.cy-rb-'+s),kf,{duration:DUR,easing:'linear'});
        });
        /* the organza: each half is held at its ribbon end; its inner edge is pulled into a point that follows the end,
           top and bottom stay at the middle until the end has gone, then the half slides off */
        [['l',-1],['r',1]].forEach(([s,dir])=>{
          const v=q('.cy-v'+s);if(!v)return;const X=W+kx,kf=[];
          for(let j=0;j<=N;j++){
            /* screen: tip = kx+dir(p+sl), top/bottom = kx+dir(late·p+sl); the fabric drifts with 40% of the pull */
            const t=j/N,p=D*e(Math.min(1,t/.82)),late=Math.max(0,(t-.62)/.38),sl=late*late*W*.9,tx=dir*(.4*p+sl),
                  tip=X+dir*.6*p,top=X+dir*(late*p-.4*p);
            const yT=0,yB=H;
            const pts=dir<0?[[0,0],[top,yT],[tip,ky],[top,yB],[0,H]]:[[top,yT],[3*W,0],[3*W,H],[top,yB],[tip,ky]];
            kf.push({offset:t,transform:'translateX('+tx.toFixed(1)+'px)',opacity:(t<.7?1:1-(t-.7)/.3*.85).toFixed(3),clipPath:'polygon('+pts.map(p2=>p2[0].toFixed(1)+'px '+p2[1].toFixed(1)+'px').join(',')+')'});
          }
          A(v,kf,{duration:DUR+250,easing:'linear'});
        });
      },END);
      later(()=>{art.classList.add('cy-untied');const tie=q('.cy-tie');if(tie)tie.disabled=true;finish();
        setTimeout(()=>{if(stopped)return;const iv=q('.cy-invite')||q('.cy-sec');if(iv)try{iv.scrollIntoView({behavior:'smooth',block:'start'});}catch(e){iv.scrollIntoView();}},450);},END+1550);
    }

    if(!reduce)art.classList.add('cy-armed');
    if($('#env-stage',root))lock(true);else{opened=true;ended=true;reveal();}
    const api={reveal,onReveal:null,
      open(){
        if(opened)return;opened=true;art.classList.remove('cy-sealed');art.classList.add('cy-opening');
        const st=document.getElementById('env-stage');
        if(reduce||!st){finish();return;}
        const q=s=>$(s,st),qa=s=>$$(s,st);st.classList.add('cy-go');
        A(q('.cy-ring'),[{opacity:1},{opacity:0,transform:'scale(1.6)'}],{duration:320,easing:'ease-out'});
        /* the wax seal cracks in two and falls away */
        A(q('.cy-sl'),[{transform:'none',opacity:1},{transform:'translate(-4%,-1%) rotate(-5deg)',opacity:1,offset:.25},{transform:'translate(-34%,62%) rotate(-38deg)',opacity:0}],{duration:620,delay:60,easing:'cubic-bezier(.45,0,.8,.5)'});
        A(q('.cy-sr'),[{transform:'none',opacity:1},{transform:'translate(4%,-1%) rotate(5deg)',opacity:1,offset:.25},{transform:'translate(34%,58%) rotate(36deg)',opacity:0}],{duration:620,delay:60,easing:'cubic-bezier(.45,0,.8,.5)'});
        /* the envelope is set down on the table so the guest sees all of it */
        const env=q('.cy-env'),S0=.6;
        A(env,[{transform:'none'},{transform:'scale('+S0+')'}],{duration:950,delay:280,easing:'cubic-bezier(.5,0,.25,1)',fill:'forwards'});
        A(q('.cy-bg'),[{opacity:0},{opacity:1}],{duration:500,delay:250,easing:'linear',fill:'forwards'});
        /* the flaps unfold one after another and lie open, toile lining up */
        const F=[['t','rotateX(0deg)','rotateX(178deg)',860],['b','rotateX(0deg)','rotateX(-178deg)',1090],['l','rotateY(0deg)','rotateY(-178deg)',1300],['r','rotateY(0deg)','rotateY(178deg)',1440]];
        F.forEach(([s,a0,a1,dl])=>{const el=q('.cy-f-'+s+' .cy-fx');if(!el)return;
          A(el,[{transform:a0},{transform:a1}],{duration:950,delay:dl,easing:'cubic-bezier(.45,.05,.3,1)',fill:'forwards'});});
        /* the card inside rises and comes up to fill the screen */
        A(q('.cy-card0'),[{transform:'none'},{transform:'translateY(-2.5%) scale(1.02)'}],{duration:420,delay:2380,easing:'ease-out',fill:'forwards'});
        A(env,[{transform:'scale('+S0+')'},{transform:'scale(1.22)'}],{duration:880,delay:2650,easing:'cubic-bezier(.6,0,.3,1)',fill:'forwards'});
        qa('.cy-flap,.cy-pocket').forEach(el=>A(el,[{opacity:1},{opacity:0}],{duration:420,delay:2700,easing:'ease-in',fill:'forwards'}));
        A(q('.cy-bg'),[{opacity:1},{opacity:0}],{duration:500,delay:2750,easing:'linear',fill:'forwards'});
        later(write,3300);
      },
      skip(){finish();},
      stop(){stopped=true;T.forEach(clearTimeout);try{cancelAnimationFrame(raf);}catch(e){}removeEventListener('resize',onResize);anims.forEach(a=>{try{a.cancel();}catch(e){}});lock(false);if(io)io.disconnect();removeEventListener('scroll',onScroll);document.removeEventListener('scroll',onScroll,{capture:true});art.removeEventListener('click',onClick);}};
    return api;
  }
  return {article,env,mini,start};
})();

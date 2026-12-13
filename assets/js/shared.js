const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const validAsset=id=>typeof id==='string'&&/^assets\/images\/[\w.-]+$/.test(id);
const phSrc=id=>typeof embeddedPhotos!=='undefined' && embeddedPhotos[id] || id,SL=()=>'',layoutFinish=(c,o,h)=>h;
window.LM_HOSTED=true;
const sideName=s=>s==='trai'?'Nhà trai':s==='gai'?'Nhà gái':'';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D');
const pad=n=>String(n).padStart(2,'0');
function nm(s,f){s=String(s||'').trim();return s||f;}

/* ================= lunar calendar (thuật toán Hồ Ngọc Đức, múi giờ +7) ================= */
const INT=Math.floor;
function jdFromDate(dd,mm,yy){const a=INT((14-mm)/12);const y=yy+4800-a;const m=mm+12*a-3;let jd=dd+INT((153*m+2)/5)+365*y+INT(y/4)-INT(y/100)+INT(y/400)-32045;if(jd<2299161)jd=dd+INT((153*m+2)/5)+365*y+INT(y/4)-32083;return jd;}
function getNewMoonDay(k,tz){const T=k/1236.85,T2=T*T,T3=T2*T,dr=Math.PI/180;let Jd1=2415020.75933+29.53058868*k+0.0001178*T2-0.000000155*T3;Jd1+=0.00033*Math.sin((166.56+132.87*T-0.009173*T2)*dr);const M=359.2242+29.10535608*k-0.0000333*T2-0.00000347*T3;const Mpr=306.0253+385.81691806*k+0.0107306*T2+0.00001236*T3;const F=21.2964+390.67050646*k-0.0016528*T2-0.00000239*T3;let C1=(0.1734-0.000393*T)*Math.sin(M*dr)+0.0021*Math.sin(2*dr*M);C1=C1-0.4068*Math.sin(Mpr*dr)+0.0161*Math.sin(dr*2*Mpr);C1=C1-0.0004*Math.sin(dr*3*Mpr);C1=C1+0.0104*Math.sin(dr*2*F)-0.0051*Math.sin(dr*(M+Mpr));C1=C1-0.0074*Math.sin(dr*(M-Mpr))+0.0004*Math.sin(dr*(2*F+M));C1=C1-0.0004*Math.sin(dr*(2*F-M))-0.0006*Math.sin(dr*(2*F+Mpr));C1=C1+0.0010*Math.sin(dr*(2*F-Mpr))+0.0005*Math.sin(dr*(2*Mpr+M));let deltat;if(T<-11)deltat=0.001+0.000839*T+0.0002261*T2-0.00000845*T3-0.000000081*T*T3;else deltat=-0.000278+0.000265*T+0.000262*T2;return INT(Jd1+C1-deltat+0.5+tz/24);}
function getSunLongitude(jdn,tz){const T=(jdn-2451545.5-tz/24)/36525,T2=T*T,dr=Math.PI/180;const M=357.52910+35999.05030*T-0.0001559*T2-0.00000048*T*T2;const L0=280.46645+36000.76983*T+0.0003032*T2;let DL=(1.914600-0.004817*T-0.000014*T2)*Math.sin(dr*M);DL=DL+(0.019993-0.000101*T)*Math.sin(dr*2*M)+0.000290*Math.sin(dr*3*M);let L=(L0+DL)*dr;L=L-Math.PI*2*INT(L/(Math.PI*2));return INT(L/Math.PI*6);}
function getLunarMonth11(yy,tz){const off=jdFromDate(31,12,yy)-2415021;const k=INT(off/29.530588853);let nm=getNewMoonDay(k,tz);if(getSunLongitude(nm,tz)>=9)nm=getNewMoonDay(k-1,tz);return nm;}
function getLeapMonthOffset(a11,tz){const k=INT((a11-2415021.076998695)/29.530588853+0.5);let last=0,i=1;let arc=getSunLongitude(getNewMoonDay(k+i,tz),tz);do{last=arc;i++;arc=getSunLongitude(getNewMoonDay(k+i,tz),tz);}while(arc!==last&&i<14);return i-1;}
function solar2lunar(dd,mm,yy,tz){const dayNumber=jdFromDate(dd,mm,yy);const k=INT((dayNumber-2415021.076998695)/29.530588853);let monthStart=getNewMoonDay(k+1,tz);if(monthStart>dayNumber)monthStart=getNewMoonDay(k,tz);let a11=getLunarMonth11(yy,tz);let b11=a11;let lunarYear;if(a11>=monthStart){lunarYear=yy;a11=getLunarMonth11(yy-1,tz);}else{lunarYear=yy+1;b11=getLunarMonth11(yy+1,tz);}const lunarDay=dayNumber-monthStart+1;const diff=INT((monthStart-a11)/29);let lunarLeap=0;let lunarMonth=diff+11;if(b11-a11>365){const leapDiff=getLeapMonthOffset(a11,tz);if(diff>=leapDiff){lunarMonth=diff+10;if(diff===leapDiff)lunarLeap=1;}}if(lunarMonth>12)lunarMonth-=12;if(lunarMonth>=11&&diff<4)lunarYear-=1;return [lunarDay,lunarMonth,lunarYear,lunarLeap];}
const CAN=['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'];
const CHI=['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];
const canChi=y=>CAN[(y+6)%10]+' '+CHI[(y+8)%12];
const WD=['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'];
function parseD(d){if(!d||!/^\d{4}-\d{2}-\d{2}$/.test(d))return null;const [y,m,dd]=d.split('-').map(Number);const dt=new Date(y,m-1,dd);if(dt.getMonth()!==m-1)return null;return {y,m,d:dd,wd:dt.getDay()};}
function lunarText(d){const p=parseD(d);if(!p)return'';const [ld,lm,ly,leap]=solar2lunar(p.d,p.m,p.y,7);const mon=lm===1?'Giêng':lm===12?'Chạp':String(lm);return 'Tức ngày '+(ld<=10?'mùng '+ld:ld)+' tháng '+mon+(leap?' nhuận':'')+' năm '+canChi(ly);}
function evStart(e){const p=parseD(e&&e.date);if(!p)return 0;const t=/^\d{2}:\d{2}$/.test(e.time||'')?e.time:'09:00';const ms=new Date(e.date+'T'+t+':00+07:00').getTime();return isNaN(ms)?0:ms;}
const TPL={};
TPL.cygne={name:'Cygne',vi:'Thiên nga & ren xanh phấn',desc:'Thiệp cưới xanh phấn như một phong bì thư tay: phong bì giấy xanh dập nổi hoa, niêm sáp ngà. Chạm vào con dấu, sáp nứt đôi, phong bì được đặt xuống và bốn cánh thư mở ra lộ lớp lót toile, tấm thiệp bên trong nâng lên. Tên hai bạn được viết dần bằng chữ thư pháp, tấm thiệp còn buộc một chiếc nơ lụa: khách chạm vào nơ để rút nơ và mở thiệp. Bên trong là đôi thiên nga, mặt dây chuyền trái tim, khung bạc trên nơ lụa và một chú thiên nga bơi dọc lịch trình.',
  p:'#F6F2EA',p2:'#E9E4DA',i:'#2E3644',m:'#6C7482',g:'#7E9BB8',g2:'#5D7A98',gt:'#F6F2EA',s:'#5B1F28',s2:'#3F1219',st:'#F6F2EA',env:'#8FAAC4',env2:'#6E8AA8',cy:true,paid:true,
  fd:"'Ephesis','Great Vibes',cursive",fs:"'Cormorant Garamond','EB Garamond',Georgia,serif",fb:"'Cormorant Garamond','EB Garamond',Georgia,serif"};

function tplVars(t){return '--p:'+t.p+';--p2:'+t.p2+';--i:'+t.i+';--m:'+t.m+';--g:'+t.g+';--g2:'+t.g2+';--gt:'+t.gt+';--s:'+t.s+';--s2:'+t.s2+';--st:'+t.st+';--env:'+t.env+';--env2:'+t.env2+(t.fd?';--f-display:'+t.fd:'')+((t.fs||t.fd)?';--f-script:'+(t.fs||t.fd):'')+(t.fb?';--f-body:'+t.fb:'')+';color-scheme:'+(t.dark?'dark':'light');}
function cdValues(target){const ms=Math.max(0,target-Date.now());return [Math.floor(ms/864e5),Math.floor(ms/36e5)%24,Math.floor(ms/6e4)%60,Math.floor(ms/1e3)%60];}
function cdCells(target){const v=cdValues(target);return ['Ngày','Giờ','Phút','Giây'].map((l,i)=>'<div><b data-u="'+i+'">'+pad(v[i])+'</b><span>'+l+'</span></div>').join('');}
setInterval(()=>{$$('.cd[data-cd]').forEach(el=>{const v=cdValues(+el.dataset.cd);for(let i=0;i<4;i++){const b=el.querySelector('[data-u="'+i+'"]');const s=pad(v[i]);if(b&&b.textContent!==s){b.textContent=s;if(el.classList.contains('cd3d')){b.classList.remove('fl');void b.offsetWidth;b.classList.add('fl');}}}});},1000);

/* ================= invitation renderer ================= */
function mapLink(e){if(e.mapUrl&&/^https:\/\//i.test(e.mapUrl))return e.mapUrl;return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([e.venue,e.address].filter(Boolean).join(', '));}
function gcal(c,e){const s=evStart(e);if(!s||s+3*36e5<Date.now())return '';const f=x=>new Date(x).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent((e.name||'Lễ cưới')+' · '+nm(c.groom,'')+' & '+nm(c.bride,''))+'&dates='+f(s)+'/'+f(s+3*36e5)+'&location='+encodeURIComponent([e.venue,e.address].filter(Boolean).join(', '))+'&details='+encodeURIComponent('Thiệp mời cưới của '+nm(c.groom,'')+' & '+nm(c.bride,''));}
function hasGift(c,o){if(c&&c.giftOn===false)return false;return o.mode!=='live'||(c.gifts||[]).some(g=>g&&String(g.account||'').replace(/\D/g,'').length>=6);}
function wishesHTML(list){if(!list.length)return '<p class="wish-empty">Chưa có lời chúc nào. Hãy là người đầu tiên gửi lời chúc.</p>';return list.slice(0,40).map(w=>'<div class="wish"><p>'+esc(w.message)+'</p><small>'+esc(w.name)+(sideName(w.side)?' · khách '+sideName(w.side).toLowerCase():'')+'</small></div>').join('');}
const RSVP_SKIN={"cy": {"kind": "chips", "p": "cy", "form": "cy-form", "f": "cy-f", "inp": "cy-inp", "fs": "cy-fs", "opts": "cy-opts", "opt": "cy-opt", "more": "cy-more", "chips": "cy-chips", "chip": "cy-chip", "ta": "cy-inp", "submit": "cy-submit", "submitHTML": "<span>Gửi xác nhận</span>", "req": true, "t": {"name": "Họ tên khách mời", "namePh": "Nhập họ tên của bạn", "attend": "Xác nhận tham dự", "count": "Số lượng người tham dự", "side": "Khách mời của", "msg": "Lời chúc (không bắt buộc)", "msgPh": "Gửi đôi lời chúc tới cô dâu chú rể"}}};
const RSVP_GROUPS=[['friend','Bạn bè'],['family','Gia đình'],['colleague','Đồng nghiệp']],RSVP_REQS=[['vegetarian','Ăn chay'],['allergy','Dị ứng món ăn']];
function rsvpShared(o,K){
  K=K||RSVP_SKIN.cy;const R=K.req?'<em>*</em>':'';
  const T=Object.assign({name:'Họ tên khách mời',namePh:'Nhập họ tên của bạn',attend:'Xác nhận tham dự',count:'Số lượng người tham dự',side:'Khách mời của',msg:'Lời chúc',msgPh:'Gửi đôi lời chúc tới cô dâu chú rể'},K.t||{});
  const initName=o.invitedAs||'';
  const sideDef=o.guestSide==='gai'?'gai':'trai';
  const nameIn='<input'+(K.inp?' class="'+K.inp+'"':'')+' type="text" name="name" id="rsvp-name" value="'+esc(initName)+'" placeholder="'+esc(T.namePh)+'" maxlength="80" autocomplete="name" spellcheck="false" autocapitalize="words">';
  const L=(f,t,req)=>'<label class="'+K.f+'" for="'+f+'">'+t+(req?R:'')+'</label>';
  const ta=K.ta||K.inp;
  const attendHTML='<fieldset class="'+K.fs+'"><legend class="'+K.f+'">'+T.attend+R+'</legend><div class="'+K.opts+'">'
    +'<label class="'+K.opt+'"><input type="radio" name="attend" value="co" checked><span>Sẽ tham dự</span></label>'
    +'<label class="'+K.opt+'"><input type="radio" name="attend" value="khong"><span>Rất tiếc không thể tham dự</span></label>'
    +'</div></fieldset>';
  const countHTML='<fieldset class="'+K.fs+' cy-count-wrap" id="rsvp-count-wrap"><legend class="'+K.f+'">'+T.count+'</legend><div class="'+K.chips+'">'
    +[1,2,3,4,5].map(n=>'<label class="'+K.chip+'"><input type="radio" name="count" value="'+n+'"'+(n===1?' checked':'')+'><span>'+n+(n===5?'+':'')+'</span></label>').join('')
    +'</div></fieldset>';
  const sideHTML='<fieldset class="'+K.fs+'"><legend class="'+K.f+'">'+T.side+R+'</legend><div class="'+K.opts+' cy-opts-2">'
    +'<label class="'+K.opt+'"><input type="radio" name="side" value="trai"'+(sideDef==='trai'?' checked':'')+'><span>Nhà trai</span></label>'
    +'<label class="'+K.opt+'"><input type="radio" name="side" value="gai"'+(sideDef==='gai'?' checked':'')+'><span>Nhà gái</span></label>'
    +'</div></fieldset>';
  let h='<div id="rsvp-box"><form class="'+K.form+'" id="rsvp-form" novalidate>';
  h+=L('rsvp-name',T.name,1)+nameIn
    +attendHTML
    +countHTML
    +sideHTML
    +L('rsvp-msg-in',T.msg,0)+'<textarea class="'+ta+'" name="message" id="rsvp-msg-in" rows="3" maxlength="500" placeholder="'+esc(T.msgPh)+'"></textarea>'
    +'<button class="'+K.submit+'" type="submit">'+(K.submitHTML||'Gửi xác nhận')+'</button><p class="rsvp-msg" role="status"></p></form></div>';
  return h;
}
const Music={audio:null,
  get on(){return !!this.audio && !this.audio.paused;},
  init(){
    if(this.audio)return this.audio;
    this.audio=new Audio(window.WEDDING_CONFIG.musicSrc);
    this.audio.loop=true;
    this.audio.preload='none';
    this.audio.volume=.65;
    for(const event of ['play','pause','error'])this.audio.addEventListener(event,()=>this.sync());
    return this.audio;
  },
  sync(){
    const button=document.getElementById('fab-music');
    if(!button)return;
    button.setAttribute('aria-pressed',String(this.on));
    button.setAttribute('aria-label',this.on?'Tắt nhạc nền':'Bật nhạc nền');
  },
  start(){
    if(location.hash==='#admin')return false;
    const audio=this.init();
    audio.play().catch(()=>this.sync());
    return true;
  },
  stop(){if(this.audio)this.audio.pause();this.sync();}
};
window.addEventListener('hashchange',()=>{if(location.hash==='#admin')Music.stop();});

/* ================= platform capabilities ================= */

/* Standalone integration. No original Vowé backend, analytics, account or payment connections. */
(() => {
  'use strict';
  const c = window.WEDDING_CONFIG;
  const params = new URLSearchParams(location.search);
  const rawInvited = ((params.get('guest') || params.get('to') || '').replace(/_/g,' ').trim()).slice(0,80);
  const o = {
    mode: 'clone', cyIntro: !matchMedia('(prefers-reduced-motion: reduce)').matches,
    invitedAs: rawInvited,
    guestLabel: rawInvited || c.guestLabel || 'Quý gia đình',
    guestSide: ['trai','gai'].includes(params.get('side')) ? params.get('side') : c.guestSide,
    wishes: [], rsvpCfg: c.rsvpCfg, invHead:'Trân trọng kính mời',
  };
  const STORAGE = 'dino-minhanh-rsvps-v1';
  const read = () => { try {return JSON.parse(localStorage.getItem(STORAGE)||'[]');} catch {return [];} };
  const svg = {
    music:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
    reply:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
    gift:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="8" width="18" height="13" rx="1"/><path d="M3 12h18M12 8v13M12 8C10 4 6 4 6 6.5S10 8 12 8zM12 8c2-4 6-4 6-1.5S14 8 12 8z"/></svg>',
  };
  const dock = '<nav class="dock" aria-label="Tiện ích thiệp">'+
    (c.musicOn ? '<button id="fab-music" type="button" aria-pressed="false" aria-label="Bật nhạc nền">'+svg.music+'</button>' : '')+
    (c.rsvpOn ? '<button class="rsvp-shortcut" type="button" aria-label="Gửi lời chúc">'+svg.reply+'</button>' : '')+
    (c.giftOn ? '<button type="button" data-gift aria-label="Mừng cưới">'+svg.gift+'</button>' : '')+'</nav>';
  $('#app').innerHTML = '<div class="card-stage" style="'+tplVars(TPL.cygne)+'"><div class="preview-badge" aria-label="Bản xem thử">Bản xem thử</div>'+Cygne.env(c,o)+Cygne.article(c,o)+dock+'</div>';
  const fx = Cygne.start($('.card-stage'),o);
  let opened = false;
  const musicButton = $('#fab-music');
  function musicState(){
    if(!musicButton)return;
    musicButton.setAttribute('aria-pressed',String(Music.on));
    musicButton.setAttribute('aria-label',Music.on?'Tắt nhạc nền':'Bật nhạc nền');
  }
  function open(){
    if(opened)return;opened=true;
    const stage=$('#env-stage');
    if(c.musicOn){Music.start();musicState();}
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){stage.remove();fx.reveal();return;}
    stage.classList.add('gone');fx.open();
    setTimeout(()=>stage.remove(),3900);
  }
  $('#env-stage').addEventListener('click',open);
  musicButton?.addEventListener('click',()=>{Music.on?Music.stop():Music.start();musicState();});
  $('.rsvp-shortcut')?.addEventListener('click',()=>$('#cy-rsvp').scrollIntoView({behavior:'smooth'}));
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&Music.on){Music.stop();musicState();}});

  let toastTimer;
  function toast(message){const t=$('#toast');t.textContent=message;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3500);}
  function renderWishes(){
    const list=read().filter(r=>r.message).slice().reverse().concat([]);
    const host=$('#wishes-list');if(host)host.innerHTML=wishesHTML(list);
  }
  renderWishes();
  const form=$('#rsvp-form');
  if(form){
    $('#rsvp-name').required=true;
    const countWrap=$('#rsvp-count-wrap',form);
    const syncAttend=()=>{
      const a=($('input[name="attend"]:checked',form)||{}).value||'co';
      if(countWrap)countWrap.classList.toggle('is-hidden',a==='khong');
    };
    $$('input[name="attend"]',form).forEach(r=>r.addEventListener('change',syncAttend));
    syncAttend();
    const note=document.createElement('small');note.className='local-note';
    if(!c.rsvpEndpoint&&!c.rsvpCloud){note.textContent='Thông tin xác nhận được lưu trên trình duyệt này.';form.appendChild(note);}
    form.addEventListener('submit',async e=>{
      e.preventDefault();const status=$('.rsvp-msg',form);
      const nameVal=$('#rsvp-name').value.trim();
      const msgVal=$('#rsvp-msg-in').value.trim();
      const attendVal=($('input[name="attend"]:checked',form)||{}).value||'co';
      const sideVal=($('input[name="side"]:checked',form)||{}).value||String(o.guestSide||'trai');
      const countVal=attendVal==='co'?Math.max(1,parseInt(($('input[name="count"]:checked',form)||{}).value||'1',10)||1):0;
      if(!nameVal){status.textContent='Bạn vui lòng điền họ tên.';$('#rsvp-name').focus();return;}
      const record={id:crypto.randomUUID(),name:nameVal.slice(0,80),invitedAs:o.invitedAs||'',side:sideVal,attend:attendVal,count:countVal,kids:0,group:'',req:[],note:'',message:msgVal.slice(0,500),createdAt:Date.now()};
      const button=$('button[type="submit"]',form);button.disabled=true;
      try{
        if(c.rsvpCloud){await window.saveWeddingReply(record);}
        else if(c.rsvpEndpoint){
          const response=await fetch(c.rsvpEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(record)});
          if(!response.ok)throw new Error('send');
        }
        if(!c.rsvpCloud){const list=read();list.push(record);localStorage.setItem(STORAGE,JSON.stringify(list));renderWishes();}
        $('#rsvp-msg-in').value='';
        status.textContent=(c.rsvpCloud||c.rsvpEndpoint)?'Đã gửi xác nhận tham dự. Cảm ơn bạn!':'Đã lưu xác nhận trên trình duyệt này. Cảm ơn bạn!';
      }catch{status.textContent='Chưa gửi được xác nhận. Bạn vui lòng thử lại.';}
      finally{button.disabled=false;}
    });
  }

  let giftClose;
  function gift(){
    if($('.modal-overlay'))return;
    const previousFocus=document.activeElement;
    const ov=document.createElement('div');ov.className='modal-overlay';
    const gifts=(c.gifts||[]).filter(g=>g&&(g.account||g.qrImage));
    ov.innerHTML='<section class="gift-dialog" role="dialog" aria-modal="true" aria-labelledby="gift-title"><button type="button" class="gift-close" aria-label="Đóng">×</button><h2 id="gift-title">Hộp mừng cưới</h2>'+
      (gifts.length?gifts.map((g,i)=>'<div class="gift-item"><b>'+esc(g.label||'Mừng cưới')+'</b>'+(g.qrImage&&/^assets\/[\w/.-]+$/.test(g.qrImage)?'<img src="'+esc(phSrc(g.qrImage))+'" alt="Mã QR mừng cưới">':'')+'<span>'+esc(g.bank||'')+'</span><b>'+esc(g.account||'')+'</b><span>'+esc(g.holder||'')+'</span>'+(g.account?'<button type="button" data-copy="'+i+'">Sao chép số tài khoản</button>':'')+'</div>').join(''):'<p>Sự hiện diện của bạn là món quà quý giá nhất.</p><p>Thông tin mừng cưới sẽ được gia đình cập nhật sau.</p>')+'</section>';
    const close=()=>{document.removeEventListener('keydown',giftClose);ov.remove();previousFocus?.focus();};
    giftClose=e=>{
      if(e.key==='Escape')close();
      if(e.key==='Tab'){
        const focusables=$$('button,a,input',ov),first=focusables[0],last=focusables.at(-1);
        if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
        else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
      }
    };
    ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('.gift-close'))close();const b=e.target.closest('[data-copy]');if(b)navigator.clipboard.writeText(String(gifts[+b.dataset.copy].account)).then(()=>toast('Đã sao chép số tài khoản')).catch(()=>toast('Bạn có thể chọn và sao chép số tài khoản trên màn hình.'));});
    document.body.appendChild(ov);document.addEventListener('keydown',giftClose);$('.gift-close',ov).focus();
  }
  $$('[data-gift]').forEach(b=>b.addEventListener('click',gift));
})();

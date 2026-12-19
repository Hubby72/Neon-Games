/* Neon Games — CRT toggle, lightbox, giscus loader, feedback form */
(function(){
  var t = function(k){ return window.NG_I18N ? NG_I18N.t(k) : k; };
  var root = document.documentElement;
  /* CRT toggle */
  var crt = document.getElementById('crt-toggle');
  function syncCrt(){ if(!crt) return; var on = root.classList.contains('crt'); crt.setAttribute('aria-pressed', String(on)); crt.querySelector('.state').textContent = on ? 'ON' : 'OFF'; }
  if(crt){ crt.addEventListener('click', function(){ root.classList.toggle('crt'); try{ localStorage.setItem('ng-crt', root.classList.contains('crt') ? 'on' : 'off'); }catch(e){} syncCrt(); }); syncCrt(); }

  /* Lightbox */
  var lb = document.getElementById('lightbox');
  if(lb){
    var items = Array.prototype.slice.call(document.querySelectorAll('.shot button[data-full]'));
    var img = lb.querySelector('img'), cap = lb.querySelector('.cap'), idx = 0, last = null;
    function show(i){ idx = (i + items.length) % items.length; var b = items[idx], fig = b.closest('figure');
      img.src = b.getAttribute('data-full'); img.alt = b.querySelector('img').alt;
      cap.innerHTML = fig.querySelector('figcaption').innerHTML; }
    function open(i){ last = document.activeElement; show(i); lb.classList.add('open'); document.body.style.overflow='hidden'; lb.querySelector('.close').focus(); }
    function close(){ lb.classList.remove('open'); document.body.style.overflow=''; if(last) last.focus(); }
    items.forEach(function(b,i){ b.addEventListener('click', function(){ open(i); }); });
    lb.querySelector('.close').addEventListener('click', close);
    lb.querySelector('.prev').addEventListener('click', function(){ show(idx-1); });
    lb.querySelector('.next').addEventListener('click', function(){ show(idx+1); });
    lb.addEventListener('click', function(e){ if(e.target===lb) close(); });
    document.addEventListener('keydown', function(e){ if(!lb.classList.contains('open')) return;
      if(e.key==='Escape') close(); else if(e.key==='ArrowLeft') show(idx-1); else if(e.key==='ArrowRight') show(idx+1); });
  }

  /* giscus: only loads once repo-id + category-id are filled in (prevents a broken iframe during preview) */
  var g = document.getElementById('giscus-container');
  if(g && g.dataset.repoId && g.dataset.categoryId){
    var s = document.createElement('script'); s.src = 'https://giscus.app/client.js'; s.async = true; s.crossOrigin = 'anonymous';
    ['repo','repoId','category','categoryId','mapping','strict','reactionsEnabled','emitMetadata','inputPosition','theme','loading'].forEach(function(k){
      s.setAttribute('data-' + k.replace(/[A-Z]/g, function(c){ return '-' + c.toLowerCase(); }), g.dataset[k]); });
    s.setAttribute('data-lang', (window.NG_I18N && NG_I18N.lang()==='de') ? 'de' : 'en');
    g.innerHTML = ''; g.appendChild(s);
  }

  /* Feedback form: Web3Forms when an access key is set, otherwise a pre-filled GitHub issue */
  var form = document.getElementById('feedback-form');
  if(form){
    var status = document.getElementById('form-status'), note = document.getElementById('form-note');
    var key = form.querySelector('[name=access_key]').value.trim();
    if(key && note) note.hidden = true;
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var fd = new FormData(form), msg = (fd.get('message')||'').toString().trim();
      if(!msg){ status.textContent = t('js.msgReq'); form.querySelector('textarea').focus(); return; }
      if(fd.get('botcheck')) return;
      if(key){
        status.textContent = t('js.sending');
        fd.set('subject', 'Neon Irata v1.0 · ' + fd.get('category') + ' · ' + fd.get('platform'));
        fetch(form.action, {method:'POST', body:fd, headers:{Accept:'application/json'}})
          .then(function(r){ return r.json(); })
          .then(function(j){ if(j.success){ status.textContent = t('js.ok'); form.reset(); } else { status.textContent = t('js.err'); } })
          .catch(function(){ status.textContent = t('js.err'); });
        return;
      }
      var cat = fd.get('category'), isBug = cat === 'Bug';
      var body = '**Game:** ' + fd.get('game') + '\n**Category:** ' + cat + '\n**Platform:** ' + fd.get('platform') + (fd.get('name') ? '\n**From:** ' + fd.get('name') : '') + '\n\n' + msg;
      var url = 'https://github.com/Hubby72/Neon-Games/issues/new?labels=' + encodeURIComponent('neon-irata,' + (isBug ? 'bug' : 'feedback')) +
        '&title=' + encodeURIComponent('[Neon Irata] ' + cat + ': ' + msg.slice(0, 60)) + '&body=' + encodeURIComponent(body);
      window.open(url, '_blank', 'noopener'); status.textContent = t('js.gh');
    });
  }
})();

/* Games dropdown + burger */
(function(){
  var dd=document.querySelector('.nav-dd'); if(!dd) return;
  var btn=dd.querySelector('.nav-dd-btn'), links=document.getElementById('nav-links'), burger=document.querySelector('.nav-burger');
  function set(o){ dd.classList.toggle('open',o); btn.setAttribute('aria-expanded',String(o)); }
  btn.addEventListener('click',function(e){ e.stopPropagation(); set(!dd.classList.contains('open')); });
  document.addEventListener('click',function(e){ if(!dd.contains(e.target)) set(false); if(burger&&links&&!links.contains(e.target)&&!burger.contains(e.target)){links.classList.remove('open');burger.setAttribute('aria-expanded','false');} });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ if(dd.classList.contains('open')){set(false);btn.focus();} if(links) links.classList.remove('open'); if(burger) burger.setAttribute('aria-expanded','false'); } });
  dd.addEventListener('focusout',function(e){ if(!dd.contains(e.relatedTarget)) set(false); });
  if(burger&&links) burger.addEventListener('click',function(e){ e.stopPropagation(); var o=!links.classList.contains('open'); links.classList.toggle('open',o); burger.setAttribute('aria-expanded',String(o)); });
  links&&links.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',function(){ set(false); links.classList.remove('open'); if(burger) burger.setAttribute('aria-expanded','false'); }); });
})();

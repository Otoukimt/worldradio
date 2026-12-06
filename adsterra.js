/* LiveRadio — Adsterra trial loader (banner + native ONLY; no popunder/smartlink/social bar).
   Kill switch: set "enabled": false in adsterra.json and every unit disappears.
   Full removal before any AdSense application = delete this file, adsterra.json,
   the <script src="/adsterra.js"> tags (index.html, templates, article files)
   and the data-adx markers in index.html.
   NOTE: the app shell strips a loaded page's <main> tag and injects only its
   innerHTML into #page, so in-shell content is scanned structurally and via
   the explicit lrAdx.scan(pageEl, inType) hook in loadPage(). */
(function(){
  if(window.lrAdx)return;
  var CFG=null,io=null;
  var base=document.querySelector('base');
  var ROOT=base?base.href:(location.origin+'/');

  function lang(){return (document.documentElement.lang||'').indexOf('ar')===0?'ar':'en';}

  function css(){
    var st=document.createElement('style');
    st.textContent=
      '.adx{display:block;margin:22px auto;text-align:center;max-width:100%}' +
      '.adx .adxl{font-size:11px;color:#8a94a8;margin-bottom:6px;letter-spacing:.02em}' +
      '.adx iframe{display:block;margin:0 auto;max-width:100%}';
    document.head.appendChild(st);
  }
  function wrap(minH){
    var w=document.createElement('div');w.className='adx';
    if(minH)w.style.minHeight=minH+'px';
    var l=document.createElement('div');l.className='adxl';
    l.textContent=lang()==='ar'?(CFG.labelAr||'إعلان'):(CFG.labelEn||'Advertisement');
    w.appendChild(l);
    return w;
  }
  function banner(holder,key,w,h){
    window.atOptions={'key':key,'format':'iframe','height':h,'width':w,'params':{}};
    var s=document.createElement('script');
    s.setAttribute('data-cfasync','false');s.async=false;
    s.src='https://bauval.org/22/'+key;
    holder.appendChild(s);
  }
  function fillBanner(slot){
    var kind=slot.getAttribute('data-adx');
    var key,w,h;
    if(kind==='leaderboard'){
      if(window.innerWidth>=768){key=CFG.units.b728;w=728;h=90;}
      else{key=CFG.units.b320;w=320;h=50;}
    }else{key=CFG.units.b300;w=300;h=250;}
    if(!key)return;
    var box=wrap(h);slot.appendChild(box);banner(box,key,w,h);
  }
  function fillNative(slot){
    var key=CFG.units.native;if(!key)return;
    var box=wrap(120);slot.appendChild(box);
    var s=document.createElement('script');
    s.async=true;s.setAttribute('data-cfasync','false');s.setAttribute('fetchpriority','high');
    s.src='https://bauval.org/21/'+key;
    var d=document.createElement('div');d.id='container-'+key;
    box.appendChild(s);box.appendChild(d);
    /* If Adsterra serves no native creative, fall back to the square banner
       instead of leaving a labelled empty space. */
    setTimeout(function(){
      if(!document.body.contains(box))return;
      var filled=d.children.length>0||d.offsetHeight>4;
      if(filled)return;
      while(box.firstChild)box.removeChild(box.firstChild);
      var l=document.createElement('div');l.className='adxl';
      l.textContent=lang()==='ar'?(CFG.labelAr||'إعلان'):(CFG.labelEn||'Advertisement');
      box.appendChild(l);box.style.minHeight='250px';
      banner(box,CFG.units.b300,300,250);
    },6000);
  }
  function fill(slot){
    if(slot.dataset.adxDone)return;slot.dataset.adxDone='1';
    if(slot.getAttribute('data-adx')==='native')fillNative(slot);else fillBanner(slot);
  }
  function watch(slot){
    if(io)io.observe(slot);else fill(slot);
  }
  function makeSlot(kind){
    var d=document.createElement('div');d.setAttribute('data-adx',kind);return d;
  }
  /* Responsive leaderboard at the top of a page's content (after a back row if present). */
  function topBanner(root){
    var b=makeSlot('leaderboard');
    var first=root.firstElementChild;
    if(first&&(first.className||'').indexOf('navrow')>=0&&first.nextSibling)
      root.insertBefore(b,first.nextSibling);
    else if(first)root.insertBefore(b,first.nextSibling||null);
    else root.appendChild(b);
    watch(b);
  }
  /* Works on a real <main> (standalone page) or on #page (shell: main stripped). */
  function scanContent(root,type){
    if(!root||root.querySelector('[data-adx]'))return;
    if(type==='article'){
      var hero=null,kids=root.children;
      for(var ci=0;ci<kids.length;ci++){
        var cn=(kids[ci].className||'');
        if(cn.indexOf('hero')>=0||kids[ci].querySelector('img.heroimg')){hero=kids[ci];break;}
      }
      if(!hero)for(var cj=0;cj<kids.length;cj++){
        if(kids[cj].tagName==='IMG'||kids[cj].tagName==='FIGURE'){hero=kids[cj];break;}
      }
      var fp=root.querySelector(':scope > p');
      var tb=makeSlot('leaderboard');
      if(hero&&hero.nextSibling)root.insertBefore(tb,hero.nextSibling);
      else if(fp&&fp.nextSibling)root.insertBefore(tb,fp.nextSibling);
      else root.insertBefore(tb,root.firstChild);
      watch(tb);
      var ps=root.querySelectorAll(':scope > p');
      if(ps.length>=6){var mid=Math.min(ps.length-1,Math.max(2,Math.floor(ps.length/2)));var r=makeSlot('rect');ps[mid].parentNode.insertBefore(r,ps[mid].nextSibling);watch(r);}
      var n=makeSlot('native');
      var sr=root.querySelector('.sharerow');
      var h2s=root.querySelectorAll(':scope > h2');
      if(sr)sr.parentNode.insertBefore(n,sr);
      else if(h2s.length)h2s[h2s.length-1].parentNode.insertBefore(n,h2s[h2s.length-1]);
      else root.appendChild(n);
      watch(n);
    }else if(type==='country'){
      topBanner(root);
      var ab=root.querySelector('#aboutSec');
      if(ab){var r2=makeSlot('rect');ab.parentNode.insertBefore(r2,ab);watch(r2);}
    }else if(type==='station'){
      topBanner(root);
      var fq=root.querySelector('#faqSec');
      var r3=makeSlot('rect');
      if(fq)fq.parentNode.insertBefore(r3,fq);else root.appendChild(r3);
      watch(r3);
    }else if(type==='landing'||type==='magazine'){
      topBanner(root);
      var n2=makeSlot('native');root.appendChild(n2);watch(n2);
    }
  }
  function scanRoot(root){
    if(!root||!root.querySelectorAll)return;
    var mains=root.querySelectorAll('main');
    if(mains.length){
      for(var i=0;i<mains.length;i++){
        if(mains[i].dataset.adxDone)continue;
        mains[i].dataset.adxDone='1';
        scanContent(mains[i],mains[i].getAttribute('data-type')||'');
      }
      return;
    }
    /* shell #page: no <main> inside — detect the page kind by its landmarks */
    var type='';
    if(root.querySelector('#aboutSec'))type='country';
    else if(root.querySelector('.sharerow'))type='article';
    else if(root.querySelector('#faqSec'))type='station';
    else if(root.querySelector('#allSec'))type='magazine';
    if(type)scanContent(root,type);
  }
  function start(){
    css();
    if('IntersectionObserver' in window){
      io=new IntersectionObserver(function(es){
        es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);fill(e.target);}});
      },{rootMargin:'400px 0px'});
    }
    var marks=document.querySelectorAll('[data-adx]');
    for(var i=0;i<marks.length;i++)watch(marks[i]);
    var page=document.getElementById('page');
    if(page){
      scanRoot(page);
      var t=null;
      new MutationObserver(function(){
        if(t)return;
        t=setTimeout(function(){t=null;scanRoot(page);},350);
      }).observe(page,{childList:true});
    }else{
      scanRoot(document);
    }
  }
  window.lrAdx={scan:function(root,type){
    if(!CFG)return;
    if(type)scanContent(root,type);else scanRoot(root||document);
  }};
  fetch(ROOT+'adsterra.json',{cache:'no-cache'})
    .then(function(r){return r.ok?r.json():null;})
    .then(function(d){
      if(!d||d.enabled!==true||!d.units)return;
      CFG=d;
      if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
    }).catch(function(){});
})();

/* LiveRadio — موافقة ملفات تعريف الارتباط (Google Consent Mode v2).
   الافتراضي عند جوجل مضبوط في وسم الصفحة على «مرفوض» حتى يختار الزائر هنا.
   الاختيار يُحفظ محليًا فلا يظهر البانر ثانية، ويُفتح من جديد عبر
   window.lrConsentOpen() (لرابط «إعدادات الكوكيز» في التذييل لاحقًا). */
(function () {
  var KEY = 'lr_consent';
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function apply(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    if (window.gtag) gtag('consent', 'update', {
      ad_storage: v, analytics_storage: v, ad_user_data: v, ad_personalization: v
    });
  }
  var bar = null;
  function show() {
    if (bar) { bar.style.display = 'flex'; return; }
    var ar = false;
    try { ar = (localStorage.getItem('lr_lang') || document.documentElement.lang || '').indexOf('ar') === 0; } catch (e) {}
    var T = ar
      ? { msg: 'نستخدم ملفات تعريف الارتباط لقياس الزيارات وعرض الإعلانات. لا يُفعَّل أي تتبّع قبل أن تختار.', ok: 'قبول الكل', no: 'الرفض', pol: 'سياسة الخصوصية' }
      : { msg: 'We use cookies to measure visits and show ads. Nothing is tracked until you choose.', ok: 'Accept all', no: 'Reject', pol: 'Privacy policy' };
    bar = document.createElement('div');
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', 'Cookies');
    bar.style.cssText = 'position:fixed;left:12px;right:12px;bottom:calc(var(--pH,0px) + 12px);z-index:9999;' +
      'max-width:680px;margin:0 auto;display:flex;flex-wrap:wrap;gap:10px;align-items:center;' +
      'background:#161d31;color:#eef2ff;border:1px solid #232c45;border-radius:14px;padding:14px 16px;' +
      'box-shadow:0 12px 40px rgba(0,0,0,.45);font:400 14px/1.55 Outfit,Cairo,system-ui,sans-serif';
    var p = document.createElement('p');
    p.style.cssText = 'margin:0;flex:1 1 260px';
    p.textContent = T.msg + ' ';
    var a = document.createElement('a');
    a.href = '/privacy.html'; a.textContent = T.pol; a.style.cssText = 'color:#22d3a6';
    p.appendChild(a);
    var ok = document.createElement('button');
    ok.textContent = T.ok;
    ok.style.cssText = 'background:#22d3a6;color:#06281e;border:0;border-radius:999px;padding:9px 18px;font-weight:700;cursor:pointer;font-family:inherit';
    var no = document.createElement('button');
    no.textContent = T.no;
    no.style.cssText = 'background:transparent;color:#eef2ff;border:1px solid #232c45;border-radius:999px;padding:9px 18px;font-weight:600;cursor:pointer;font-family:inherit';
    function done(v) { apply(v); bar.style.display = 'none'; }
    ok.onclick = function () { done('granted'); };
    no.onclick = function () { done('denied'); };
    bar.appendChild(p); bar.appendChild(ok); bar.appendChild(no);
    document.body.appendChild(bar);
  }
  window.lrConsentOpen = show;
  var cur = stored();
  if (cur) { apply(cur); return; }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show);
  else show();
})();

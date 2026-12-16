(function(){
  var cur=(location.pathname.split('/').pop()||'').replace('.html','');
  var css='.mk-sw{position:fixed;left:16px;bottom:16px;z-index:2147483000;display:flex;gap:4px;align-items:center;background:rgba(20,28,40,.88);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-radius:999px;padding:5px;font-family:"Pretendard Variable",Pretendard,system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25)}'+
  '.mk-sw a{color:#fff;font-size:12px;font-weight:600;text-decoration:none;padding:7px 11px;border-radius:999px;opacity:.75;line-height:1}'+
  '.mk-sw a:hover{opacity:1}.mk-sw a.mk-on{background:#fff;color:#1D3454;opacity:1}'+
  '@media (max-width:760px){.mk-sw{left:50%;transform:translateX(-50%);top:auto;bottom:84px}}';
  var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
  var d=document.createElement('nav');d.className='mk-sw';d.setAttribute('aria-label','시안 전환');
  [['index','목록'],['a','A안'],['b','B안'],['d','D안'],['e','통합안']].forEach(function(x){var a=document.createElement('a');a.href=x[0]+'.html';a.textContent=x[1];if(x[0]===cur)a.className='mk-on';d.appendChild(a);});
  document.addEventListener('DOMContentLoaded',function(){document.body.appendChild(d);});
  if(document.readyState!=='loading')document.body.appendChild(d);
})();

// Turn plain text links in homepage sections into buttons.
(() => {
  const skip = /bg-gold|bg-\[|border-white|rrff-fp-primary|rounded-full/;
  function lum(el){ for(;el;el=el.parentElement){const c=getComputedStyle(el).backgroundColor.match(/[\d.]+/g); if(c&&(c[3]===undefined||+c[3]>0.5)) return (+c[0]*.3+ +c[1]*.59+ +c[2]*.11);} return 255; }
  function run(){
    document.querySelectorAll('main a[href]').forEach(a=>{
      if (a.classList.contains('rrff-btn') || skip.test(a.className) || a.closest('h1,h2,h3,nav,footer')) return;
      if (a.querySelector('img') || !a.textContent.trim()) return;
      if (a.closest('p') && a.closest('p').textContent.trim() !== a.textContent.trim()) return; // inline sentence link
      a.classList.add('rrff-btn', lum(a.parentElement) < 90 ? 'on-dark' : 'on-light');
    });
  }
  new MutationObserver(run).observe(document.documentElement,{childList:true,subtree:true});
  addEventListener('load',run); run();
})();

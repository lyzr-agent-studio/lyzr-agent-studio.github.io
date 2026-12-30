(function(){
  var cards=[].slice.call(document.querySelectorAll('.card')),bar=document.querySelector('.filters'),empty=document.querySelector('.empty'),status=document.getElementById('count');
  var cats=['Sales','Marketing','Finance','Retail','Customer support','Research','Procurement'];
  var slug=function(s){return s.toLowerCase().replace(/\s+/g,'-')};
  var has=function(c,k){return k==='all'||c.dataset.category.split(' ').indexOf(k)>-1};
  ['All'].concat(cats).forEach(function(n){
    var k=slug(n),b=document.createElement('button'),s=document.createElement('span');
    s.textContent=cards.filter(function(c){return has(c,k)}).length;b.type='button';b.dataset.k=k;if(k!=='all'){var g=document.createElement('i');g.innerHTML='<svg aria-hidden="true"><use href="#i-'+k+'"/></svg>';b.append(g.firstChild)}b.append(n,s);
    b.onclick=function(){history.replaceState(null,'',k==='all'?location.pathname:'#'+k);show(k)};bar.append(b);
  });
  function show(k){
    if(!bar.querySelector('[data-k="'+CSS.escape(k)+'"]'))k='all';
    var n=0;cards.forEach(function(c){c.hidden=!has(c,k);if(!c.hidden)n++});
    bar.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===k)});
    empty.hidden=n>0;status.textContent=n+(n===1?' co-build shown':' co-builds shown');
  }
  addEventListener('hashchange',function(){show(location.hash.slice(1)||'all')});
  show(location.hash.slice(1)||'all');
})();

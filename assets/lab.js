/* Loads content/manifest.json, then one HTML fragment per step. */
(function(){
  var main=document.querySelector('.step'),list=document.querySelector('.side ol'),pn=document.querySelector('.pn'),bar=document.querySelector('.prog progress'),pct=document.querySelector('.prog span'),fin=document.querySelector('.finish');
  var M,done={},cur=-1,cache={};
  var id=function(s){return s.file.replace(/^\d+-|\.html$/g,'')};
  var save=function(){try{localStorage.setItem(M.progressKey,JSON.stringify(Object.keys(done)))}catch(e){}};
  function paint(){
    var n=M.steps.filter(function(s){return done[id(s)]}).length,p=Math.round(n/M.steps.length*100);
    bar.value=p;pct.textContent=p+'% complete';
    [].forEach.call(list.children,function(li,i){
      var d=done[id(M.steps[i])],a=li.firstChild;li.className=d?'done':'';a.firstChild.textContent=d?'✓':i+1;
      if(i===cur)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current');
    });
  }
  function get(f){return cache[f]=cache[f]||fetch('content/'+f).then(function(r){if(!r.ok)throw Error(r.status);return r.text()}).catch(function(e){delete cache[f];throw e})}
  function button(t,cls,i,finish){var b=document.createElement('button');b.className='btn '+cls;b.textContent=t;b.onclick=function(){if(finish!==undefined)done[id(M.steps[cur])]=1,save();if(finish){paint();fin.hidden=false;fin.scrollIntoView({block:'center'})}else location.hash=id(M.steps[i])};pn.append(b)}
  function go(first){
    var h=location.hash.slice(1),i=Math.max(0,M.steps.findIndex(function(s){return id(s)===h}));
    if(i===cur)return;cur=i;fin.hidden=true;var s=M.steps[i];paint();
    get(s.file).then(function(t){
      if(i!==cur)return;main.innerHTML=t;document.title=s.title+' | '+M.title;pn.innerHTML='';
      if(i)button('Previous','ghost',i-1);
      if(i<M.steps.length-1)button('Next: '+M.steps[i+1].title,'',i+1,false);else button('Finish co-build','orange',0,true);
      main.querySelectorAll('.flow').forEach(function(f){window.Flow(f)});
      if(!first){scrollTo(0,0);main.focus({preventScroll:true})}
      var a=list.children[i];if(list.scrollWidth>list.clientWidth)list.scrollLeft=a.offsetLeft-list.offsetLeft-20;
    }).catch(function(){main.innerHTML='<div class="fail"><h2 style="margin-top:0">This step did not load</h2><p>Check your connection, then reload the page. If you opened the file from disk, start a local server as described in the README.</p></div>'});
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-copy]');if(!b)return;var t=b.closest('.code').querySelector('pre').textContent;
    var ok=function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1600)},no=function(){var r=document.createRange();r.selectNodeContents(b.closest('.code').querySelector('pre'));var s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Selected'};
    navigator.clipboard?navigator.clipboard.writeText(t).then(ok,no):no();
  });
  document.getElementById('reset').onclick=function(){done={};save();fin.hidden=true;paint();location.hash=id(M.steps[0])};
  get('manifest.json').then(function(t){
    M=JSON.parse(t);try{JSON.parse(localStorage.getItem(M.progressKey)||'[]').forEach(function(k){done[k]=1})}catch(e){}
    M.steps.forEach(function(s,i){var li=document.createElement('li'),a=document.createElement('a'),n=document.createElement('i');a.href='#'+id(s);a.append(n,s.title);li.append(a);list.append(li)});
    addEventListener('hashchange',function(){go()});go(true);
  }).catch(function(){main.innerHTML='<div class="fail"><h2 style="margin-top:0">This co-build did not load</h2><p>Reload the page. If you opened the file from disk, start a local server as described in the README.</p></div>'});
})();

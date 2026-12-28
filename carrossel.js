/* Carrosseis no celular: a linha de baixo acompanha o arrasto e leva ao slide quando tocada */
(function(){
  var mob=window.matchMedia('(max-width:820px)'),calm=window.matchMedia('(prefers-reduced-motion:reduce)');
  [].forEach.call(document.querySelectorAll('.cc'),function(c){
    var w=c.querySelector('.cc-w'),s=c.querySelectorAll('.cc-s'),r=c.querySelectorAll('.cc-r'),t=0,lock=0;
    if(!w||s.length<2||r.length!==s.length)return;
    function left(i){return s[i].getBoundingClientRect().left-s[0].getBoundingClientRect().left}
    function sync(){t=0;if(!mob.matches||Date.now()<lock)return;
      var x=w.scrollLeft,k=0,d=1/0;
      if(x>=w.scrollWidth-w.clientWidth-4)k=s.length-1;
      else for(var i=0;i<s.length;i++){var e=Math.abs(left(i)-x);if(e<d){d=e;k=i}}
      if(!r[k].checked)r[k].checked=true}
    w.addEventListener('scroll',function(){if(!t)t=requestAnimationFrame(sync)},{passive:true});
    [].forEach.call(r,function(q,i){q.addEventListener('change',function(){if(!mob.matches)return;
      lock=Date.now()+700;w.scrollTo({left:left(i),behavior:calm.matches?'auto':'smooth'})})});
  });
})();
/* Jornadas no celular: mesma linha dos sliders */
(function(){
  var mob=window.matchMedia('(max-width:820px)'),calm=window.matchMedia('(prefers-reduced-motion:reduce)'),en=document.documentElement.lang.slice(0,2)==='en';
  [].forEach.call(document.querySelectorAll('.jr-g'),function(g){
    var s=g.children,card=g.closest('.jr'),b=document.createElement('div'),t=0,lock=0;
    if(!card||s.length<2)return;
    b.className='jr-b';b.setAttribute('role','group');b.setAttribute('aria-label',en?'Journey stages':'Etapas da jornada');
    function left(i){return s[i].getBoundingClientRect().left-s[0].getBoundingClientRect().left}
    function mark(k){[].forEach.call(b.children,function(q,i){if(i===k)q.setAttribute('aria-current','true');else q.removeAttribute('aria-current')})}
    function sync(){t=0;if(!mob.matches||Date.now()<lock)return;
      var x=g.scrollLeft,k=0,d=1/0;
      if(x>=g.scrollWidth-g.clientWidth-4)k=s.length-1;
      else for(var i=0;i<s.length;i++){var e=Math.abs(left(i)-x);if(e<d){d=e;k=i}}
      mark(k)}
    [].forEach.call(s,function(q,i){var a=document.createElement('button');a.type='button';a.innerHTML='<span></span>';a.setAttribute('aria-label',(en?'Stage: ':'Etapa: ')+q.textContent.trim());
      a.addEventListener('click',function(){lock=Date.now()+700;mark(i);g.scrollTo({left:left(i),behavior:calm.matches?'auto':'smooth'})});b.appendChild(a)});
    mark(0);card.parentNode.insertBefore(b,card.nextSibling);
    g.addEventListener('scroll',function(){if(!t)t=requestAnimationFrame(sync)},{passive:true});
  });
})();

/* Home no celular: linha embaixo dos cases e dos servicos, um traco por cartao */
(function(){
[['#work .v2-grid',':scope>div>a','.er-ttl','Projetos','Projects'],['#services .v2-svcs',':scope>a','h3','Como posso ajudar','How I can help']].forEach(function(c){
  var g=document.querySelector(c[0]);if(!g)return;
  var mob=window.matchMedia('(max-width:820px)'),calm=window.matchMedia('(prefers-reduced-motion:reduce)'),en=document.documentElement.lang.slice(0,2)==='en';
  var s=[].slice.call(g.querySelectorAll(c[1])).sort(function(a,b){return (+getComputedStyle(a).order)-(+getComputedStyle(b).order)}),b=document.createElement('div'),t=0,lock=0;
  if(s.length<2)return;
  b.className='hm-b';b.setAttribute('role','group');b.setAttribute('aria-label',en?c[4]:c[3]);
  function left(i){return s[i].getBoundingClientRect().left-s[0].getBoundingClientRect().left}
  function mark(k){[].forEach.call(b.children,function(q,i){if(i===k)q.setAttribute('aria-current','true');else q.removeAttribute('aria-current')})}
  function sync(){t=0;if(!mob.matches||Date.now()<lock)return;
    var x=g.scrollLeft,k=0,d=1/0;
    if(x>=g.scrollWidth-g.clientWidth-4)k=s.length-1;
    else for(var i=0;i<s.length;i++){var e=Math.abs(left(i)-x);if(e<d){d=e;k=i}}
    mark(k)}
  s.forEach(function(q,i){var a=document.createElement('button'),h=q.querySelector(c[2]);a.type='button';a.innerHTML='<span></span>';a.setAttribute('aria-label',h?h.innerText.replace(/\s+/g,' ').trim():String(i+1));
    a.addEventListener('click',function(){lock=Date.now()+700;mark(i);g.scrollTo({left:left(i),behavior:calm.matches?'auto':'smooth'})});b.appendChild(a)});
  mark(0);g.parentNode.insertBefore(b,g.nextSibling);
  g.addEventListener('scroll',function(){if(!t)t=requestAnimationFrame(sync)},{passive:true});
});
})();

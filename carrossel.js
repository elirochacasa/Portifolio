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

(()=>{
 const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
 all('[data-year]').forEach(b=>b.onclick=()=>{
   all('[data-year]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
   all('[data-yr]').forEach(t=>t.hidden=b.dataset.year!=='0'&&b.dataset.year!==t.dataset.yr);
 });
 const d=$('#peek'),stack=[];
 if(d&&d.showModal){
  function show(id){
    $('#inside').replaceChildren($('#ref-'+id).content.cloneNode(true));
    $('#full').href='./is-courses.html#'+id;
    $('#prev').hidden=stack.length<2;
    if(!d.open)d.showModal();
    d.scrollTop=0;
    $('.dialog-close').focus({preventScroll:true});
  }
  document.addEventListener('click',ev=>{
   const a=ev.target.closest('a[data-course]');
   if(!a||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;
   ev.preventDefault();stack.push(a.dataset.course);show(a.dataset.course);
  });
  $('#prev').onclick=()=>{stack.pop();show(stack.at(-1))};
  $('.dialog-close').onclick=()=>d.close();
  d.onclose=()=>stack.length=0;
  d.onclick=e=>{if(e.target===d&&e.clientX<d.getBoundingClientRect().left||e.target===d&&e.clientX>d.getBoundingClientRect().right)d.close()};
 }
 const f=$('#find');
 if(f){
  const list=all('.ispec'),norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
  const filter=()=>{
    list.forEach(x=>x.hidden=!norm(x.dataset.title).includes(norm(f.value)));
    const n=list.filter(x=>!x.hidden).length;
    $('#found').textContent=n+' of '+list.length+' courses';
  };
  f.oninput=filter;filter();
  const go=()=>{let x=document.getElementById(location.hash.slice(1));if(x&&x.classList.contains('ispec')){f.value='';filter();x.scrollIntoView()}};
  window.addEventListener('hashchange',go);
  document.addEventListener('click',e=>{if(e.target.closest('a[data-course]')){f.value='';filter()}});
  go();
 }
})();

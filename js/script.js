(() => {
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const sections=$$('.slide-section'), nav=$$('[data-nav]'), counter=$('#counter'), progress=$('#progress');
 const notes={
  5:{tag:'SPECIMEN / 001',title:'DIONAEA — FORM & RESPONSE',text:'식충식물의 포획 구조와 가장자리의 섬모를 관찰한다. 식물의 형태는 정적인 이미지가 아니라 자극에 반응하는 구조적 시스템이다.'},
  8:{tag:'MATERIAL STUDY / 004',title:'ORGANIC × MECHANICAL',text:'유기적인 식물의 곡선과 금속의 단단한 기하학을 결합해 새로운 조형적 가능성을 탐색한다. 서로 다른 질감과 구조가 하나의 생명체처럼 통합된다.'},
  11:{tag:'OBJECT / ALIEN FLOWER 01',title:'REIMAGINED NATURE',text:'익숙한 식물의 형태에서 출발한 상상은 인공적인 구조와 만나 새로운 생명체의 모습으로 완성된다. 자연과 기술의 경계를 넘나들며 식물은 또 다른 형태의 예술로 재탄생한다.'}
 };
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
   if(e.isIntersecting){
    e.target.classList.add('active');
    const n=Number(e.target.dataset.slide);
    counter.textContent=`${String(n).padStart(2,'0')} / 13`;
    nav.forEach(a=>a.classList.toggle('active',Number(a.dataset.nav)===n));
   }
  });
 },{threshold:.32});
 sections.forEach(s=>observer.observe(s));
 function update(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=`${max>0?scrollY/max*100:0}%`}
 addEventListener('scroll',update,{passive:true});update();
 const modal=$('#infoModal');
 $$('.inspect').forEach(btn=>btn.addEventListener('click',()=>{
  const d=notes[Number(btn.dataset.info)];$('#modalTag').textContent=d.tag;$('#modalTitle').textContent=d.title;$('#modalText').textContent=d.text;modal.classList.add('open');modal.setAttribute('aria-hidden','false');
 }));
 function close(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}
 $('#modalClose').addEventListener('click',close);
 modal.addEventListener('click',e=>{if(e.target===modal)close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
})();

(function(){
 const saved=localStorage.getItem('gyansansar-theme');
 if(saved==='dark')document.body.classList.add('dark');
 window.toggleTheme=function(){document.body.classList.toggle('dark');localStorage.setItem('gyansansar-theme',document.body.classList.contains('dark')?'dark':'light')};
 window.gradeTest=function(){
  const form=document.getElementById('quiz-form'); if(!form)return;
  const qs=[...form.querySelectorAll('.question')];let score=0,answered=0;
  qs.forEach(q=>{const chosen=q.querySelector('input:checked');const correct=q.dataset.answer;
   q.querySelectorAll('label').forEach(l=>l.style.outline='');
   if(chosen){answered++;if(chosen.value===correct){score++;chosen.closest('label').style.outline='2px solid #16a34a'}else{chosen.closest('label').style.outline='2px solid #dc5b4f';const right=q.querySelector('input[value="'+correct+'"]');if(right)right.closest('label').style.outline='2px solid #16a34a'}}
  });
  const out=document.getElementById('test-result');
  out.className='result '+(score>=Math.ceil(qs.length*.6)?'good':'bad');
  out.innerHTML='नतिजा: '+score+' / '+qs.length+' सही। '+answered+' प्रश्नको उत्तर दिनुभयो। '+(score===qs.length?'उत्कृष्ट!':score>=Math.ceil(qs.length*.6)?'राम्रो प्रयास! गलत भएका प्रश्न पुनः पढ्नुहोस्।':'अध्याय दोहोर्‍याएर फेरि प्रयास गर्नुहोस्।');
  out.scrollIntoView({behavior:'smooth',block:'center'});
 };
 window.resetTest=function(){document.getElementById('quiz-form')?.reset();const o=document.getElementById('test-result');if(o){o.className='result';o.textContent='उत्तर दिएपछि नतिजा यहाँ देखिन्छ।'}document.querySelectorAll('.question label').forEach(l=>l.style.outline='')};
})();

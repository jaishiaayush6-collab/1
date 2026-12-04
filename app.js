
(function(){
 const saved=localStorage.getItem('gyansansar-theme');
 if(saved==='dark') document.body.classList.add('dark');
 window.toggleTheme=function(){
  document.body.classList.toggle('dark');
  localStorage.setItem('gyansansar-theme',document.body.classList.contains('dark')?'dark':'light');
 };
 window.checkAnswer=function(id,answer){
  const el=document.getElementById(id),out=document.getElementById(id+'-out');
  if(!el||!out)return;
  out.textContent=(el.value.trim().toLowerCase()===answer.toLowerCase())
   ?'सही उत्तर! उत्कृष्ट।':'फेरि प्रयास गर्नुहोस्। पाठको समाधान हेरेर मिलाउनुहोस्।';
 };
 let installPrompt=null;
 window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault(); installPrompt=e;
  document.querySelectorAll('.install-app').forEach(b=>b.hidden=false);
 });
 window.installGyanSansar=async function(){
  if(!installPrompt){
   alert('Install विकल्प ब्राउजर मेनुमा उपलब्ध हुन सक्छ। Chrome मा ⋮ खोल्नुहोस् र “Install app” वा “Add to Home screen” छान्नुहोस्।');
   return;
  }
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt=null;
  document.querySelectorAll('.install-app').forEach(b=>b.hidden=true);
 };
 window.addEventListener('appinstalled',()=>{
  document.querySelectorAll('.install-app').forEach(b=>b.hidden=true);
 });
 if('serviceWorker' in navigator && location.protocol!=='file:'){
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(err=>console.warn('Offline support:',err)));
 }
})();

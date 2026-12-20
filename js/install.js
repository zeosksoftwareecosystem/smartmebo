const installBtn=document.getElementById('install');
const installHelp=document.getElementById('installHelp');
let installPrompt;
const standalone=matchMedia('(display-mode: standalone)');
function syncInstall(){installBtn.hidden=standalone.matches||!!navigator.standalone}
syncInstall();
standalone.addEventListener('change',syncInstall);
window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault();
  installPrompt=event;
});
window.addEventListener('appinstalled',()=>{
  installBtn.hidden=true;
  installPrompt=null;
  installHelp.close();
});
installBtn.onclick=async()=>{
  if(installPrompt){
    const prompt=installPrompt;
    installPrompt=null;
    try{await prompt.prompt();return}catch{}
  }
  const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const ios='iPhone və iPad-də saytı Safari-də açın. Paylaş düyməsinə toxunun, “Ana ekrana əlavə et” seçin və “Əlavə et” ilə təsdiqləyin.';
  const android='Android-də Chrome menyusunu (⋮) açın. “Ana ekrana əlavə et” seçin və quraşdırmanı və ya qısayol yaratmağı təsdiqləyin.';
  installHelp.querySelector('p').textContent=apple?ios:/Android/.test(navigator.userAgent)?android:android+'\n\n'+ios;
  installHelp.showModal();
};

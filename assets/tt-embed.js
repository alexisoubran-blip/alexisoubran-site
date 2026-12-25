// Carga el reproductor de TikTok solo cuando la persona toca el video.
document.addEventListener('click',function(e){
  var a=e.target.closest('a[data-tt-video]');
  if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;
  e.preventDefault();
  var d=document.createElement('div'),f=document.createElement('iframe');
  d.className='tv-f';
  f.src='https://www.tiktok.com/player/v1/'+a.dataset.ttVideo+'?autoplay=1&rel=0&description=0&music_info=0';
  f.title=a.dataset.ttTitle;f.allow='autoplay; fullscreen; encrypted-media';f.allowFullscreen=true;
  d.appendChild(f);a.replaceWith(d);f.focus();
});

(() => {
const m=document.getElementById('menuBtn'),n=document.getElementById('navLinks');m.addEventListener('click',()=>{const is=n.classList.toggle('open');m.setAttribute('aria-expanded',String(is))});n.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{n.classList.remove('open');m.setAttribute('aria-expanded','false')}));
const music = new Audio('assets/frontmine-menu.ogg');
music.loop = true;
music.volume = 0.28;
music.preload = 'none';
const sound = document.getElementById('soundToggle');
sound.addEventListener('click', async () => {
 if (music.paused) {
  try { await music.play(); } catch { return; }
 } else { music.pause(); }
});
function showSound() {
 sound.setAttribute('aria-pressed', String(!music.paused));
 sound.title = music.paused ? 'Ativar música' : 'Silenciar música';
}
music.addEventListener('playing', showSound);
music.addEventListener('pause', showSound);

})();

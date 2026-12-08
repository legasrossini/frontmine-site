(() => {
const m=document.getElementById('menuBtn'),n=document.getElementById('navLinks');m.addEventListener('click',()=>{const is=n.classList.toggle('open');m.setAttribute('aria-expanded',String(is))});n.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{n.classList.remove('open');m.setAttribute('aria-expanded','false')}));
const music = new Audio('assets/frontmine-menu.ogg');
music.loop = true;
music.volume = 0.28;
music.preload = 'none';
let mutedByPlayer = false;
const sound = document.getElementById('soundToggle');
sound.addEventListener('click', async () => {
 if (music.paused) {
  try { await music.play(); } catch { return; }
 } else { music.pause(); mutedByPlayer = true; }
});
function showSound() {
 sound.setAttribute('aria-pressed', String(!music.paused));
 sound.title = music.paused ? 'Ativar música' : 'Silenciar música';
}
music.addEventListener('playing', () => { mutedByPlayer = false; showSound(); });
music.addEventListener('pause', showSound);

const playLink = document.querySelector('.play-nav');
const voice = new Audio('assets/radio-lets-go.ogg');
voice.preload = 'auto';
voice.volume = 0.65;
let openingGuide = false;
playLink.addEventListener('click', event => {
 if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
     event.shiftKey || event.altKey || mutedByPlayer) return;
 event.preventDefault();
 if (openingGuide) return;
 openingGuide = true;
 const finish = () => {
  if (!openingGuide) return;
  openingGuide = false;
  clearTimeout(timeout);
  window.location.assign(playLink.href);
 };
 const timeout = setTimeout(finish, 3000);
 voice.onended = finish;
 voice.onerror = finish;
 voice.play().catch(finish);
});
})();

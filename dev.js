'use strict';
const d=window.FRONTMINE, $=id=>document.getElementById(id), pct=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:1})+'%';
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
const append=(p,...children)=>{p.append(...children);return p};
const status=s=>el('span','state '+(s==='Planejado'||s==='A seguir'?'future':s==='Avançado'||s==='Concluído'?'good':''),s);
$('phase').textContent=d.phase;$('updated').textContent='Atualizado em '+d.updated;
const m=d.military, absent=m.total-m.implemented-m.partial, percent=n=>m.total?100*n/m.total:0;
$('militaryPercent').textContent=pct(percent(m.implemented));$('militaryCount').textContent=`${m.implemented} de ${m.total} requisitos implementados integralmente`;
for(const [name,count,cls] of [['Implementados',m.implemented,'complete'],['Parciais',m.partial,'partial'],['Ausentes',absent,'absent']]){const b=el('span',cls);b.style.width=percent(count)+'%';$('militaryBar').append(b);const l=el('span');append(l,el('i',cls),document.createTextNode(`${count} ${name.toLowerCase()}`));$('legend').append(l)}
$('militaryBar').setAttribute('aria-label',`${m.implemented} implementados, ${m.partial} parciais, ${absent} ausentes`);
$('qaCount').textContent=`${m.validated} de ${m.total} requisitos · ${pct(percent(m.validated))}`;const q=el('span','complete');q.style.width=percent(m.validated)+'%';$('qaBar').append(q);$('qaBar').setAttribute('aria-label',$('qaCount').textContent);
$('versions').textContent='Client e Server 0.6.1 · Minecraft Java 1.20.1 · Forge 47.4.28';
for(const [name,state,desc,next] of d.modules){$('modules').append(append(el('article','card module'),status(state),el('h3','',name),el('p','',desc)))}
for(const [step,title,state,desc] of d.roadmap){const a=append(el('article'),status(state),el('h3','',title),el('p','',desc));a.dataset.step=step;$('road').append(a)}
for(const [title,desc] of d.backlog){$('future').append(append(el('article'),el('h3','',title),el('p','',desc)))}
for(const u of d.updates){const a=el('article','note');a.dataset.group=u.group;const list=el('ul');for(const item of u.items)list.append(el('li','',item));append(a,append(el('div','note-top'),el('span','version',u.version),el('span','date',u.date)),el('h3','',u.title),el('p','',u.summary),list);if(u.pending)a.append(el('p','pending','Pendente: '+u.pending));$('updates').append(a)}
function filter(group){let count=0;for(const a of $('updates').children){a.hidden=group!=='all'&&a.dataset.group!==group;if(!a.hidden)count++}for(const b of $('filters').children)b.setAttribute('aria-pressed',String(b.dataset.group===group));$('filterCount').textContent=`${count} atualização(ões)`}
$('filters').addEventListener('click',e=>{const b=e.target.closest('button[data-group]');if(b)filter(b.dataset.group)});filter('all');
$('accessState').textContent=d.access.public?'Testes disponíveis':'Testes públicos ainda não abertos';$('accessMessage').textContent=d.access.message;
for(const [key,label] of [['download','Download oficial'],['community','Canal da comunidade']]){if(d.access[key]){try{const url=new URL(d.access[key]);if(!['https:','http:'].includes(url.protocol))continue;const a=el('a','',label);a.href=url.href;a.rel='noopener';$('accessLinks').append(append(el('div','linkbox'),a))}catch{}}}if(d.access.server)$('accessLinks').append(el('p','linkbox','Servidor: '+d.access.server));
$('report').addEventListener('click',()=>{const fields=['version','steps','expected','actual'];if(fields.some(id=>!$(id).value.trim())){$('reportStatus').textContent='Preencha versão, passos e resultados antes de gerar o relato.';return}const content=`FRONTMINE — RELATO DE BUG\nVersão: ${$('version').value}\nSistema: ${$('area').value}\n\nPassos:\n${$('steps').value}\n\nEsperado:\n${$('expected').value}\n\nObservado:\n${$('actual').value}\n`;const subject = 'FrontMine — Relato de problema · ' + $('version').value.trim();
const mailto = 'mailto:dlegasr@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(content);
$('reportStatus').textContent = 'Conclua o envio no seu aplicativo de e-mail. Se ele não abrir, escreva para dlegasr@gmail.com.';
window.location.href = mailto;
});

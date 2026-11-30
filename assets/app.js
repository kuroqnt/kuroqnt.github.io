(function(){
var R=document.documentElement,$=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var th=localStorage.getItem('gl-theme');if(th)R.setAttribute('data-theme',th);
$$('[data-theme-toggle]').forEach(function(b){b.addEventListener('click',function(){var n=R.getAttribute('data-theme')==='light'?'dark':'light';R.setAttribute('data-theme',n);localStorage.setItem('gl-theme',n);b.textContent=n==='light'?'Dark':'Light'});b.textContent=R.getAttribute('data-theme')==='light'?'Dark':'Light'});
var saved=JSON.parse(localStorage.getItem('gl-saved')||'[]');
function persist(){localStorage.setItem('gl-saved',JSON.stringify(saved))}
$$('[data-save]').forEach(function(b){var k=b.getAttribute('data-save');function r(){b.setAttribute('aria-pressed',saved.indexOf(k)>-1);b.querySelector('svg').classList.toggle('fill',saved.indexOf(k)>-1)}r();b.addEventListener('click',function(){var i=saved.indexOf(k);if(i>-1)saved.splice(i,1);else saved.push(k);persist();r()})});
$$('[data-copy]').forEach(function(b){b.addEventListener('click',function(){var l=b.querySelector('span'),o=l.textContent;(navigator.clipboard?navigator.clipboard.writeText(b.getAttribute('data-copy')):Promise.reject()).catch(function(){}).then(function(){l.textContent='Copied';setTimeout(function(){l.textContent=o},1200)})})});
$$('[data-more]').forEach(function(b){b.addEventListener('click',function(){var p=b.closest('.entry').querySelector('.more');p.hidden=!p.hidden;b.setAttribute('aria-expanded',!p.hidden)})});
/* list filter */
var list=$('[data-list]');
if(list){var es=$$('.entry',list),q='',cat='all',tier='all',cur=-1;
var inp=$('[data-filter]'),show=$('[data-show]'),sort=$('[data-sort]');
function vis(){return es.filter(function(e){return!e.hidden})}
function apply(){var n=0;es.forEach(function(e){var ok=(!q||e.getAttribute('data-hay').indexOf(q)>-1)&&(cat==='all'||e.getAttribute('data-cat')===cat)&&(tier==='all'||(tier==='free'?e.getAttribute('data-tier')==='free':true));e.hidden=!ok;if(ok)n++});
 var v=vis();v.forEach(function(e,i){$('[data-no]',e).textContent=(i+1<10?'0':'')+(i+1)});
 show.textContent='Showing '+n+' of '+es.length;$('[data-empty]').hidden=n>0}
inp.addEventListener('input',function(){q=inp.value.trim().toLowerCase();apply()});
$$('[data-chip]').forEach(function(c){c.addEventListener('click',function(){$$('[data-chip]').forEach(function(x){x.setAttribute('aria-pressed','false')});c.setAttribute('aria-pressed','true');cat=c.getAttribute('data-chip');apply()})});
$$('[data-tier]').forEach(function(c){c.addEventListener('click',function(){$$('[data-tier]').forEach(function(x){x.setAttribute('aria-pressed','false')});c.setAttribute('aria-pressed','true');tier=c.getAttribute('data-tier');apply()})});
sort.addEventListener('change',function(){var m=sort.value,arr=es.slice();if(m==='name')arr.sort(function(a,b){return a.getAttribute('data-name')<b.getAttribute('data-name')?-1:1});else if(m==='free')arr.sort(function(a,b){return(b.getAttribute('data-tier')==='free')-(a.getAttribute('data-tier')==='free')||a.getAttribute('data-order')-b.getAttribute('data-order')});else arr.sort(function(a,b){return a.getAttribute('data-order')-b.getAttribute('data-order')});arr.forEach(function(e){list.appendChild(e)});es=arr;apply()});
var rnd=$('[data-random]');if(rnd)rnd.addEventListener('click',function(){var v=vis();if(!v.length)return;var e=v[Math.floor(Math.random()*v.length)];es.forEach(function(x){x.classList.remove('pick')});e.classList.add('pick');e.scrollIntoView({behavior:'smooth',block:'center'})});
function move(d){var v=vis();if(!v.length)return;cur=Math.max(0,Math.min(v.length-1,cur+d));es.forEach(function(x){x.classList.remove('cur')});v[cur].classList.add('cur');v[cur].scrollIntoView({block:'center',behavior:'smooth'})}
document.addEventListener('keydown',function(ev){var t=ev.target.tagName;if(t==='INPUT'||t==='SELECT'||ev.metaKey||ev.ctrlKey)return;var v=vis(),e=v[cur];if(ev.key==='j')move(1);else if(ev.key==='k')move(-1);else if(ev.key==='o'&&e){$('[data-more]',e).click()}else if(ev.key==='Enter'&&e){window.open($('h2 a',e).href,'_blank','noopener')}else if(ev.key==='/'){ev.preventDefault();inp.focus()}});
document.addEventListener('keydown',function(ev){if((ev.ctrlKey||ev.metaKey)&&ev.key==='k'){ev.preventDefault();inp.focus()}});
$$('[data-open-search]').forEach(function(b){b.addEventListener('click',function(){inp.focus();inp.scrollIntoView({block:'center'})})});
apply()}
/* home search + deal */
var hs=$('[data-home-search]');
if(hs){var res=$('[data-results]'),idx=null,dirs=$$('[data-dirs] .dcard'),stat=$('[data-sstat]'),base0=stat?stat.textContent:'';
function load(cb){if(idx)return cb();fetch('/search.json').then(function(r){return r.json()}).then(function(j){idx=j;cb()}).catch(function(){})}
function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
hs.addEventListener('input',function(){var q=hs.value.trim().toLowerCase();dirs.forEach(function(d){d.hidden=!!q&&d.getAttribute('data-hay').indexOf(q)<0});if(!q){res.innerHTML='';if(stat)stat.textContent=base0;return}
 load(function(){var seen={},out=idx.filter(function(e){if(e.h.indexOf(q)<0||seen[e.u])return false;seen[e.u]=1;return true});if(stat)stat.textContent=out.length+' links match, '+dirs.filter(function(d){return!d.hidden}).length+' directories';res.innerHTML=out.length?out.slice(0,40).map(function(e){return'<a href="'+e.p+'#'+e.i+'"><b>'+esc(e.n)+'</b><span>'+esc(e.c)+' &middot; '+esc(e.pn)+'</span></a>'}).join(''):'<p class="empty">Nothing yet. Try another word.</p>'})});
$$('[data-open-search]').forEach(function(b){b.addEventListener('click',function(){hs.focus();hs.scrollIntoView({block:'center'})})});
document.addEventListener('keydown',function(ev){if((ev.ctrlKey||ev.metaKey)&&ev.key==='k'){ev.preventDefault();hs.focus()}});
var dn=$('[data-deal-name]');
if(dn){var cur=null;function deal(){load(function(){var seen={},pool=idx.filter(function(e){if(seen[e.u])return false;seen[e.u]=1;return true});cur=pool[Math.floor(Math.random()*pool.length)];dn.textContent=cur.n;$('[data-deal-desc]').textContent=cur.d;$('[data-deal-meta]').textContent=(cur.t==='free'?'FREE':'FREE TIER')+' \u00b7 '+cur.c.toUpperCase()+' \u00b7 /'+cur.p.replace(/^\//,'');$('[data-deal-open]').href=cur.u;$('[data-deal-list]').href=cur.p+'#'+cur.i})}
 $('[data-deal-next]').addEventListener('click',deal);deal()}}
/* terminal */
var term=$('[data-term]');
if(term){var log=$('.log',term),sp=$('.spark',term),vals=[],ev=[['ADDED','Cline','agent · free · bring your own model','ok'],['ADDED','Aider','terminal · git diff per edit','ok'],['ADDED','Ollama','local models · $0 per token','ok'],['CHECK','Jupiter','read the fee line first','ac'],['ADDED','Freqtrade','dry-run before live','ok'],['SKIP','paid alpha','public data, do the reading','no'],['ADDED','Dune','SQL over chain data','ok'],['ADDED','FRED','primary source macro series','ok'],['CHECK','labels','a tag is an opinion','ac'],['ADDED','Zed','fast editor + agent panel','ok'],['SKIP','shared logins','never. not here.','no']],i=0,bars='▁▂▃▄▅▆▇█';
for(var k=0;k<34;k++)vals.push(Math.random()*3);
function draw(){sp.textContent=vals.map(function(v){return bars[Math.max(0,Math.min(7,Math.round(v)))]}).join('')}
function tick(){var e=ev[i%ev.length];i++;var d=document.createElement('div');d.innerHTML='<span class="mu">'+e[0]+'</span>  <span class="'+e[3]+'">'+e[1]+'</span>  '+e[2];log.appendChild(d);while(log.children.length>9)log.removeChild(log.firstChild);var last=vals[vals.length-1];vals.push(Math.max(0,Math.min(7,last+(e[3]==='no'?-1.2:e[3]==='mu'?0.3:1.1)+(Math.random()-.4))));vals.shift();draw()}
draw();for(var j=0;j<6;j++)tick();setInterval(tick,1300)}
})();

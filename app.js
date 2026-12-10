// Mon Carnet. Page générée par outils/build-site.js.
if (window.top !== window.self) { // affiché à l'intérieur d'un autre site : on refuse (piège possible)
  document.documentElement.textContent = '';
  throw new Error('Mon Carnet ne s’affiche pas dans un autre site.');
}
{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-4);
const clone=o=>JSON.parse(JSON.stringify(o));
const PAL=['#ffe14d','#ff8fb1','#7ee0a1','#7cc7ff','#ffb066','#c3a6ff','#5fe0d6','#ff7a7a','#f7a8e0','#b8c4d6','#a0e7ff','#d4e157'];
const DAYS=['Lundi','Mardi','Mercredi','Jeudi','Vendredi'];
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const pd=s=>{const p=String(s).split('-').map(Number);return new Date(p[0]||2000,(p[1]||1)-1,p[2]||1)};
const day0=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const addD=n=>{const d=day0();d.setDate(d.getDate()+n);return ymd(d)};
const mins=t=>{const p=String(t).split(':').map(Number);return (p[0]||0)*60+(p[1]||0)};
const fmt=(n,min=0)=>n.toLocaleString('fr-FR',{minimumFractionDigits:min,maximumFractionDigits:min?Math.max(1,min):2});
const short=s=>pd(s).toLocaleDateString('fr-FR',{day:'numeric',month:'short'});
const diffDays=s=>Math.round((pd(s)-day0())/864e5);

/* ---------- example data (shown once, clearly marked) ---------- */
const SUBJ=[['fr','Français','#ff8fb1'],['ma','Maths','#7cc7ff'],['hg','Histoire-Géo','#ffb066'],['an','Anglais','#c3a6ff'],['sv','SVT','#7ee0a1'],['pc','Physique-Chimie','#5fe0d6'],['es','Espagnol','#ffe14d'],['ep','EPS','#ff7a7a'],['te','Technologie','#b8c4d6'],['ar','Arts plastiques','#f7a8e0'],['mu','Musique','#a0e7ff']];
function demo(){
  const edt=('0 08:00 09:00 ma S12|0 09:00 10:00 fr S08|0 10:15 11:15 hg S21|0 11:15 12:15 an S05|0 13:30 14:30 sv Labo 2|0 14:30 15:30 te S30|0 15:45 16:45 ep Gymnase|'+
   '1 08:00 09:00 fr S08|1 09:00 10:00 pc Labo 1|1 10:15 11:15 ma S12|1 11:15 12:15 es S04|1 13:30 15:30 ep Gymnase|1 15:45 16:45 mu S15|'+
   '2 08:00 09:00 an S05|2 09:00 10:00 hg S21|2 10:15 11:15 ma S12|2 11:15 12:15 fr S08|'+
   '3 08:00 09:00 sv Labo 2|3 09:00 10:00 ma S12|3 10:15 11:15 ar S16|3 11:15 12:15 hg S21|3 13:30 14:30 fr S08|3 14:30 15:30 es S04|3 15:45 16:45 an S05|'+
   '4 08:00 09:00 pc Labo 1|4 09:00 10:00 fr S08|4 10:15 11:15 an S05|4 11:15 12:15 ma S12|4 13:30 14:30 hg S21|4 14:30 15:30 te S30')
   .split('|').map(s=>{const [d,a,b,sj,...r]=s.split(' ');return{id:uid(),day:+d,start:a,end:b,subj:sj,room:r.join(' ')}});
  const notes=('ma|15|20|2|20|Contrôle : fractions;ma|12.5|20|1|9|Interro calcul littéral;ma|17|20|1|3|Devoir maison;fr|14|20|2|15|Rédaction;fr|11|20|1|6|Dictée;hg|16|20|2|12|Contrôle : la Révolution;hg|13|20|1|4|Croquis;'+
   'an|18|20|1|14|Oral;an|15.5|20|2|5|Compréhension écrite;sv|13|20|2|11|Contrôle : la digestion;sv|8|10|1|2|QCM;pc|11|20|2|8|Contrôle : les atomes;es|16|20|1|10|Vocabulaire;te|15|20|1|16|Projet;'+
   'ma|13|20|2|40|Contrôle : nombres relatifs|T1;fr|12|20|1|45|Grammaire|T1;hg|14|20|1|50|Contrôle : les Lumières|T1;an|16|20|1|38|Oral|T1;sv|12|20|1|42|Contrôle : la respiration|T1;'+
   'fr|68|100|1|25|Brevet blanc : français|BB1;ma|74|100|1|25|Brevet blanc : maths|BB1;hg|36|50|1|24|Brevet blanc : histoire-géo|BB1;sv|38|50|1|24|Brevet blanc : sciences|BB1')
   .split(';').map(s=>{const [sj,v,m,c,ago,t,per]=s.split('|');return{id:uid(),subj:sj,value:+v,max:+m,coef:+c,date:addD(-ago),title:t,...(per?{per}:{})}});
  const devoirs=[['ma',1,0,'Exercices 12 et 14 page 87'],['fr',2,0,'Apprendre les deux premières strophes de la poésie'],['hg',3,0,'Réviser le chapitre 3 pour le contrôle'],['an',1,1,'Fiche de vocabulaire « Food »'],['sv',-1,0,'Finir le schéma de la digestion'],['es',6,0,'Lire le texte page 42']]
   .map(([sj,o,d,t])=>({id:uid(),subj:sj,due:addD(o),done:!!d,text:t}));
  return{v:1,demo:true,me:{name:'',cls:'',school:''},prefs:{rappels:true,avance:1,per:'',font:'nunito',nfont:''},ed:{linked:false,edt:false,last:0},subjects:SUBJ.map(([id,name,color])=>({id,name,color})),edt,notes,devoirs};
}
function demoF(){return[{id:'demo-revo',demo:true,ts:Date.now(),date:addD(-2),subj:'hg',niv:'4e',mode:'ia',titre:'La Révolution française (1789-1799)',fiches:[
  {titre:'1789 : la fin de l’Ancien Régime',essentiel:['En 1789, le royaume manque d’argent et le pain coûte très cher.','Le 5 mai 1789, Louis XVI réunit les États généraux.','Le 17 juin, les députés du tiers état se proclament Assemblée nationale.','Le 14 juillet 1789, les Parisiens prennent la Bastille.','Dans la nuit du 4 août, les privilèges sont abolis.'],
   vocabulaire:[{mot:'Ancien Régime',def:'la société d’avant 1789, divisée en trois ordres : clergé, noblesse et tiers état'},{mot:'Privilège',def:'un droit réservé à certains, comme ne pas payer certains impôts'}],
   retenir:'1789 marque la fin de la monarchie absolue et de la société des privilèges.',quiz:[{q:'Que se passe-t-il le 14 juillet 1789 ?',r:'La prise de la Bastille.'},{q:'Qu’est-ce qui est aboli dans la nuit du 4 août ?',r:'Les privilèges.'}]},
  {titre:'La Déclaration des droits de l’homme et du citoyen',essentiel:['Elle est adoptée le 26 août 1789.','Article 1 : « Les hommes naissent et demeurent libres et égaux en droits. »','Le pouvoir appartient désormais à la nation, plus au roi seul.','Elle garantit la liberté d’expression et la liberté de religion.'],
   vocabulaire:[{mot:'Souveraineté nationale',def:'le pouvoir vient de la nation, c’est-à-dire de l’ensemble des citoyens'},{mot:'Les Lumières',def:'des philosophes du XVIIIe siècle qui défendent la raison, la liberté et l’égalité'}],
   retenir:'La Déclaration affirme la liberté et l’égalité de tous devant la loi.',quiz:[{q:'Quand la Déclaration est-elle adoptée ?',r:'Le 26 août 1789.'},{q:'Que dit l’article 1 ?',r:'Les hommes naissent et demeurent libres et égaux en droits.'}]},
  {titre:'De la monarchie à la République',essentiel:['En 1791, la France devient une monarchie constitutionnelle.','En juin 1791, le roi tente de fuir et il est arrêté à Varennes.','Le 10 août 1792, la monarchie est renversée.','En septembre 1792, la Ire République est proclamée.','Le 21 janvier 1793, Louis XVI est exécuté.'],
   vocabulaire:[{mot:'Monarchie constitutionnelle',def:'le roi garde le pouvoir mais doit respecter une constitution'},{mot:'République',def:'un régime sans roi, où les dirigeants sont élus'}],
   retenir:'En 1792, la France devient une République et le roi est exécuté en 1793.',quiz:[{q:'Où le roi est-il arrêté en 1791 ?',r:'À Varennes.'},{q:'Quand la Ire République est-elle proclamée ?',r:'En septembre 1792.'},{q:'Qu’est-ce qu’une république ?',r:'Un régime sans roi, où les dirigeants sont élus.'}]}]}]}

/* ---------- storage: browser always, Claude account when allowed ---------- */
const LK='carnet-main-v1',LF='carnet-fiches-v1';
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const arr=v=>Array.isArray(v)?v:[];
function normGame(o){
  o=o&&typeof o==='object'?o:{};const n=k=>typeof o[k]==='number'&&isFinite(o[k])&&o[k]>=0?Math.min(1e6,Math.floor(o[k])):0,l=(k,m)=>Array.isArray(o[k])?o[k].map(x=>String(x).slice(0,30)).slice(-m):[];
  return{xp:n('xp'),hw:n('hw'),qz:n('qz'),qok:n('qok'),pf:n('pf'),fo:n('fo'),tb:n('tb'),hwx:l('hwx',400),days:l('days',150),bad:l('bad',40)};
}
function normBrv(o){const r={};if(o&&typeof o==='object')for(const k of ['cc','fr','ma','hg','em','sc','or'])if(typeof o[k]==='number'&&o[k]>=0&&o[k]<=20)r[k]=o[k];return r}
const FONT_KEYS=['nunito','caveat','minecraft','lexend','atkinson','andika','comic','patrick','fredoka','orbitron','merri','retro','bangers','marker'];
function norm(o){
  if(!o||typeof o!=='object'||!Array.isArray(o.subjects))return null;
  return{v:1,demo:!!o.demo,me:{name:String(o.me?.name||''),cls:String(o.me?.cls||''),school:String(o.me?.school||''),zone:['A','B','C'].includes(o.me?.zone)?o.me.zone:'',stk:/^[a-z]{1,12}$/.test(o.me?.stk)?o.me.stk:''},
    prefs:{rappels:o.prefs?.rappels!==false,avance:[1,2,3].includes(o.prefs?.avance)?o.prefs.avance:1,
      per:['T1','T2','T3','BB1','BB2','Y'].includes(o.prefs?.per)?o.prefs.per:'',
      font:FONT_KEYS.includes(o.prefs?.font)?o.prefs.font:'nunito',nfont:FONT_KEYS.includes(o.prefs?.nfont)&&(o.prefs.nset||o.prefs.nfont!=='caveat')?o.prefs.nfont:'',nset:!!o.prefs?.nset,neige:o.prefs?.neige!==false,cov:/^[a-z]{1,12}$/.test(o.prefs?.cov)?o.prefs.cov:''},
    bag:/^\d{4}-\d{2}-\d{2}$/.test(o.bag?.d)?{d:o.bag.d,ok:arr(o.bag.ok).map(String).slice(0,30),x:!!o.bag.x}:null,
    game:normGame(o.game),memo:String(o.memo||'').slice(0,8000),brv:normBrv(o.brv),
    ev:arr(o.ev).filter(x=>x&&x.id&&/^\d{4}-\d{2}-\d{2}$/.test(x.date)).slice(0,500).map(x=>({id:String(x.id),date:x.date,t:String(x.t||'').slice(0,60)})),
    ed:{linked:!!o.ed?.linked,edt:!!o.ed?.edt,last:+o.ed?.last||0,who:String(o.ed?.who||'').slice(0,80)},
    edPer:normEdPer(o.edPer),
    subjects:arr(o.subjects).filter(s=>s&&s.id).map(s=>({id:String(s.id),name:String(s.name||'Matière'),color:PAL.includes(s.color)?s.color:PAL[0]})),
    edt:arr(o.edt).filter(c=>c&&c.id),notes:arr(o.notes).filter(n=>n&&n.id&&isFinite(n.value)&&n.max>0),devoirs:arr(o.devoirs).filter(h=>h&&h.id)};
}
const normF=v=>Array.isArray(v)?v.filter(x=>x&&x.id&&Array.isArray(x.fiches)):null;
/* official École Directe periods: dates + averages ({T1:{label,debut,fin,moy,subj:[{matiere,moy,coef}]},...,Y:{...}}) */
function normEdPer(v){
  const out={};if(!v||typeof v!=='object')return out;
  const d=x=>/^\d{4}-\d{2}-\d{2}$/.test(String(x))?String(x):'';const n=x=>typeof x==='number'&&isFinite(x)?x:null;
  for(const k of ['T1','T2','T3','BB1','BB2','Y']){const q=v[k];if(!q||typeof q!=='object')continue;
    out[k]={label:String(q.label||'').slice(0,40),debut:d(q.debut),fin:d(q.fin),moy:n(q.moy),subj:(Array.isArray(q.subj)?q.subj:[]).filter(s=>s&&typeof s.matiere==='string'&&n(s.moy)!=null).slice(0,40).map(s=>({matiere:s.matiere.slice(0,60),moy:s.moy,coef:n(s.coef)}))}}
  return out;
}
let S=norm(lsGet(LK))||demo();
let F=normF(lsGet(LF))??(S.demo?demoF():[]);
let ref=null,fcol=null,q=Promise.resolve(),tm=0;
function syncTxt(msg){const e=$('#sync');e.textContent=msg||(ref?'Synchronisé avec ton compte':'Enregistré sur cet appareil');e.classList.toggle('on',!!ref&&!msg);
  $('#dataWhere').textContent=ref?'Tes données sont gardées dans ton compte Claude : tu les retrouves sur tous tes appareils.':'Tes données sont gardées dans ce navigateur. Pour les passer sur un autre appareil, copie-les puis importe-les là-bas.'}
function dbFail(e){const c=e&&e.code;if(c==='unavailable')return;if(c==='quota_exceeded'){toast('Plus de place pour enregistrer : supprime quelques fiches.');return}ref=null;fcol=null;syncTxt()}
function writeMain(){if(!ref)return q;const body={v:1,state:clone(S)};q=q.then(()=>ref&&ref.set(body)).catch(dbFail);return q}
function saveMain(){lsSet(LK,S);clearTimeout(tm);tm=setTimeout(writeMain,600)}
function saveF(set,del){lsSet(LF,F);if(!fcol)return;const r=fcol.doc(set.id);q=q.then(()=>del?r.delete():r.set(clone(set))).catch(dbFail)}
async function connect(){
  if(!window.claude?.use)return;
  try{
    const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);
    if(!db||!user)return;
    const id=await user.id();if(!id)return;
    const r=db.doc('data/users/'+id+'/carnet'),fc=r.collection('fiches');
    const timer=setTimeout(()=>syncTxt('Compte injoignable pour l’instant'),10000);
    const [snap,fs]=await Promise.all([r.get(),fc.get()]);
    clearTimeout(timer);ref=r;fcol=fc;
    const remote=snap.exists?norm(clone(snap.data()?.state)):null;
    if(remote){S=remote;lsSet(LK,S)}else if(!S.demo){await writeMain()}
    if(!fs.empty){F=normF(fs.docs.map(d=>clone(d.data()))).sort((a,b)=>(b.ts||0)-(a.ts||0));lsSet(LF,F)}
    else if(!S.demo){for(const f of F)saveF(f)}
    syncTxt();fillSelects();route();
  }catch(e){ref=null;fcol=null;syncTxt()}
}

/* ---------- helpers ---------- */
const sub=id=>S.subjects.find(s=>s.id===id)||{id,name:'Autre',color:'#b8c4d6'};
const chip=id=>{const s=sub(id);return`<span class="chip" style="--c:${esc(s.color)}">${esc(s.name)}</span>`};
const dueTxt=s=>{const n=diffDays(s);if(n<0)return n===-1?'En retard (hier)':'En retard ('+short(s)+')';if(n===0)return'Pour aujourd’hui';if(n===1)return'Pour demain';if(n<7)return'Pour '+pd(s).toLocaleDateString('fr-FR',{weekday:'long'});return'Pour le '+short(s)};
const mark=n=>`<button class="mk" type="button" data-edit="notes:${esc(n.id)}" title="${esc((n.title||'Note')+' · '+short(n.date)+' · coef '+fmt(n.coef))}">${esc(fmt(n.value))}<small>/${esc(fmt(n.max))}</small>${n.coef!==1?`<sup>×${esc(fmt(n.coef))}</sup>`:''}</button>`;
const dayItems=d=>S.edt.filter(c=>c.day===d).sort((a,b)=>mins(a.start)-mins(b.start));
/* periods: trimesters + mock exams ("brevet blanc"); "Y" = the year (the 3 trimesters) */
const PERS=[['T1','Trimestre 1'],['T2','Trimestre 2'],['T3','Trimestre 3'],['BB1','Brevet blanc 1'],['BB2','Brevet blanc 2'],['Y','Année']];
const PER_OK=['T1','T2','T3','BB1','BB2'];
const perFromDate=s=>{
  const P=S&&S.edPer;
  if(P&&/^\d{4}-\d{2}-\d{2}$/.test(String(s))){let best='';for(const k of ['T1','T2','T3']){const q=P[k];if(q&&q.debut&&s>=q.debut)best=k}if(best)return best}
  const m=pd(s).getMonth()+1;return m>=9&&m<=11?'T1':(m===12||m<=2)?'T2':'T3';
};
/* École Directe's "moyenneGenerale" field can hold something else entirely (seen: 7 for a period with no subject average,
   2 for a future mock exam), so it is never shown. The general average comes from the official SUBJECT averages
   (weighted by their coefficients) when École Directe gives them, otherwise from the notes. */
const offAvg=p=>{const q=S.edPer&&S.edPer[p];if(!q||!q.subj||!q.subj.length)return null;let a=0,c=0;for(const s of q.subj){const k=s.coef!=null&&s.coef>0?s.coef:1;a+=s.moy*k;c+=k}return c?a/c:null};
const offSubj=(p,s)=>{const q=S.edPer&&S.edPer[p];if(!q)return null;const d=q.subj.find(x=>{const f=findSubj(x.matiere);return f&&f.id===s.id});return d?d.moy:null};
const perOf=n=>PER_OK.includes(n.per)?n.per:perFromDate(n.date);
const perLabel=p=>(PERS.find(x=>x[0]===p)||['',''])[1];
const curTri=()=>perFromDate(addD(0));
const selPer=()=>S.prefs.per||curTri();
const inPer=(n,p)=>p==='Y'?perOf(n).startsWith('T'):perOf(n)===p;
function avgs(p){
  const list=[];
  for(const s of S.subjects){const ns=S.notes.filter(n=>n.subj===s.id&&inPer(n,p));if(!ns.length)continue;let a=0,c=0;for(const n of ns){a+=n.value/n.max*20*n.coef;c+=n.coef}if(c>0)list.push({s,avg:a/c,ns})}
  return{list,g:list.length?list.reduce((t,o)=>t+o.avg,0)/list.length:null};
}
let tt=0;
function toast(msg,fn,label){const t=$('#toast');t.innerHTML=`<span>${esc(msg)}</span>`+(fn?`<button type="button" id="tUndo">${esc(label||'Annuler')}</button>`:'');t.classList.add('on');if(fn)$('#tUndo').onclick=()=>{fn();t.classList.remove('on')};clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),fn?7000:5000)}
function modal(html,init,cls){const m=$('#modal');m.innerHTML=`<div class="mb ${cls||''}" role="dialog" aria-modal="true">${html}</div>`;m.hidden=false;init&&init(m)}
const closeModal=()=>{$('#modal').hidden=true};
function ask(msg,ok,fn){modal(`<p>${esc(msg)}</p><div class="row"><button class="btn danger" type="button" id="mOk">${esc(ok)}</button><button class="btn ghost" type="button" id="mNo">Annuler</button></div>`,()=>{$('#mOk').focus();$('#mOk').onclick=()=>{closeModal();fn()};$('#mNo').onclick=closeModal})}
async function copy(text){try{await navigator.clipboard.writeText(text);toast('Copié !')}catch(e){modal(`<h2>Copie ce texte</h2><textarea readonly id="mTxt"></textarea><button class="btn" type="button" id="mNo">Fermer</button>`,()=>{const t=$('#mTxt');t.value=text;t.select();$('#mNo').onclick=closeModal})}}

/* ---------- header + selects ---------- */
function renderHeader(){
  const n=S.me.name.trim();$('#labK').textContent=n?'Carnet de':'';$('#labN').textContent=n||'Mon carnet';
  $('#labC').textContent=[S.me.cls,S.me.school].map(s=>s.trim()).filter(Boolean).join(' · ')||'Touche ici pour écrire ton prénom';
  $('#todayTxt').textContent=new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
  $('#demo').hidden=!S.demo;
  applyFont();applyCov();
  const l=S.prefs.rappels?dueSoon():[];
  $('#bellN').hidden=!l.length;$('#bellN').textContent=l.length;
  $('#bell').setAttribute('aria-label',l.length?'Rappels : '+remindTxt(l):'Rappels de devoirs');
  $('#remind').hidden=!l.length||lsGet('carnet-remind')===ymd(new Date());
  $('#remindTxt').textContent=l.length?'Rappel : '+remindTxt(l)+'.':'';
}

/* ---------- fonts (Réglages) ---------- */
/* n: name, d: description, f: family, g: Google Fonts query, s: size of the marks and the name (Caveat = 1), w: their weight,
   t:0 = only for the marks and the name (hard to read as body text) */
const FONTS={
  nunito:{n:'Nunito',d:'Ronde et douce',f:'Nunito',g:'',s:.8,w:800},
  caveat:{n:'Caveat',d:'Le stylo rouge du prof',f:'Caveat',g:'',s:1,w:700,t:0},
  minecraft:{n:'Minecraft',d:'En pixels, comme dans le jeu',f:'Monocraft',g:'',s:.8,w:700},
  lexend:{n:'Lexend',d:'Facile à lire',f:'Lexend',g:'Lexend:wght@400;600;700',s:.74,w:700},
  atkinson:{n:'Atkinson Hyperlegible',d:'Très lisible',f:'Atkinson Hyperlegible',g:'Atkinson+Hyperlegible:wght@400;700',s:.8,w:700},
  andika:{n:'Andika',d:'Aide pour la dyslexie',f:'Andika',g:'Andika:wght@400;700',s:.76,w:700},
  comic:{n:'Comic Neue',d:'Arrondie et fun',f:'Comic Neue',g:'Comic+Neue:wght@400;700',s:.84,w:700},
  patrick:{n:'Patrick Hand',d:'Écrite à la main',f:'Patrick Hand',g:'Patrick+Hand',s:.95,w:400},
  fredoka:{n:'Fredoka',d:'Dessin animé',f:'Fredoka',g:'Fredoka:wght@400;600;700',s:.82,w:700},
  orbitron:{n:'Orbitron',d:'Futuriste',f:'Orbitron',g:'Orbitron:wght@400;700',s:.66,a:.8,w:700,t:0},
  merri:{n:'Merriweather',d:'Comme un livre',f:'Merriweather',g:'Merriweather:wght@400;700',s:.74,w:700},
  retro:{n:'Jeu rétro',d:'Vieux jeux d’arcade',f:'Press Start 2P',g:'Press+Start+2P',s:.58,a:.5,w:400,t:0},
  bangers:{n:'Bangers',d:'BD et manga',f:'Bangers',g:'Bangers',s:.98,w:400,t:0},
  marker:{n:'Marqueur',d:'Gros feutre',f:'Permanent Marker',g:'Permanent+Marker',s:.82,w:400,t:0}
};
const fontsLoaded=new Set(['nunito','caveat','minecraft']);
let fontFor='font'; /* which choice the list in Réglages edits: 'font' (all the text) or 'nfont' (marks and name) */
function loadFonts(keys){
  const need=keys.filter(k=>FONTS[k]&&FONTS[k].g&&!fontsLoaded.has(k));if(!need.length)return;
  need.forEach(k=>fontsLoaded.add(k));
  const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?'+need.map(k=>'family='+FONTS[k].g).join('&')+'&display=swap';document.head.appendChild(l);
}
const fontStack=k=>`"${FONTS[k].f}",Nunito,system-ui,sans-serif`;
const textFont=()=>FONTS[S.prefs.font]&&FONTS[S.prefs.font].t!==0?S.prefs.font:'nunito';
const markFont=()=>FONTS[S.prefs.nfont]?S.prefs.nfont:textFont()==='nunito'?'caveat':textFont();
function applyFont(){
  const k=textFont(),m=markFont();loadFonts([k,m]);
  const r=document.documentElement.style;
  if(k==='nunito'){r.removeProperty('--font');r.removeProperty('--hfont')}else{r.setProperty('--font',fontStack(k));r.setProperty('--hfont',fontStack(k))}
  if(m==='caveat'){for(const v of ['--nfont','--ns','--nw','--as'])r.removeProperty(v)}
  else{r.setProperty('--nfont',`"${FONTS[m].f}",Caveat,cursive`);r.setProperty('--ns',String(FONTS[m].s));r.setProperty('--nw',String(FONTS[m].w));r.setProperty('--as',String(FONTS[m].a||1))}
  const box=$('#fontList'),marks=fontFor==='nfont';
  if(box.dataset.f!==fontFor){
    box.dataset.f=fontFor;
    box.innerHTML=Object.entries(FONTS).filter(([,o])=>marks||o.t!==0).map(([key,o])=>`<button type="button" data-font="${key}" style="font-family:${esc(fontStack(key))}"><b>${esc(o.n)}</b><span>${esc(o.d)}${key===(marks?'caveat':'nunito')?' (par défaut)':''}</span>${marks?'<i>15/20 · Léa</i>':'<span>Aa Bb 123</span>'}</button>`).join('');
  }
  $$('#fontList button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.font===(marks?m:k))));
  $$('#fontSeg button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ft===fontFor)));
}

/* ---------- reminders ---------- */
const dueSoon=()=>S.devoirs.filter(h=>!h.done&&diffDays(h.due)<=S.prefs.avance).sort((a,b)=>a.due.localeCompare(b.due));
function remindTxt(l){
  const c=f=>l.filter(h=>f(diffDays(h.due))).length,w=n=>n+(n>1?' devoirs':' devoir');
  const late=c(n=>n<0),t0=c(n=>n===0),t1=c(n=>n===1),t2=c(n=>n>1);
  const p=[];if(t0)p.push(w(t0)+' pour aujourd’hui');if(t1)p.push(w(t1)+' pour demain');if(t2)p.push(w(t2)+' dans les prochains jours');if(late)p.push(w(late)+' en retard');
  return p.join(', ').replace(/, ([^,]*)$/,' et $1');
}
function openBell(){
  const l=dueSoon();
  modal(`<h2>Rappels</h2>${l.length?`<p class="muted">${esc(remindTxt(l))}.</p><div>${l.map(hwRow).join('')}</div>`:'<p class="muted">Rien à rendre pour les prochains jours.</p>'}${S.prefs.rappels?'':'<p class="muted">Les rappels sont coupés dans Réglages.</p>'}<div class="row"><a class="btn" href="#devoirs" id="mGo" style="text-decoration:none">Voir mes devoirs</a><button class="btn ghost" type="button" id="mNo">Fermer</button></div>`,()=>{$('#mNo').onclick=closeModal;$('#mGo').onclick=closeModal},'wide');
}

/* ---------- theme ---------- */
const MOON='<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',SUN='<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
let mode=(()=>{try{return localStorage.getItem('carnet-theme')||''}catch(e){return''}})();
if(!['','light','dark'].includes(mode))mode='';
const sysDark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':!!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)};
const isDark=()=>mode?mode==='dark':sysDark();
function applyTheme(){
  const r=document.documentElement;if(mode)r.dataset.mode=mode;else delete r.dataset.mode;
  const d=isDark();$('#themeIco').innerHTML=d?SUN:MOON;$('#themeBtn').setAttribute('aria-label',d?'Passer en mode clair':'Passer en mode sombre');
  $$('#themeSeg button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
}
function setMode(m){mode=m;try{localStorage.setItem('carnet-theme',m)}catch(e){}applyTheme()}
const themeObs=new MutationObserver(applyTheme);themeObs.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyTheme)}catch(e){}

/* ---------- calendar file (.ics) with alarms ---------- */
const dl={save:async({filename,data})=>{const u=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type:/\.ics$/.test(filename)?'text/calendar':'text/plain'}));const a=document.createElement('a');a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),20000)}};
function icsText(){
  const e=t=>String(t).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n');
  const fold=l=>{const a=Array.from(l);if(a.length<=60)return l;let o=a.slice(0,60).join('');for(let i=60;i<a.length;i+=59)o+='\r\n '+a.slice(i,i+59).join('');return o};
  const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
  const trig=['','-PT6H','-P1DT6H','-P2DT6H'][S.prefs.avance];
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Mon Carnet scolaire//FR','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:Mes devoirs'];
  for(const h of S.devoirs.filter(h=>!h.done&&diffDays(h.due)>=0)){
    const end=pd(h.due);end.setDate(end.getDate()+1);const s=sub(h.subj).name;
    L.push('BEGIN:VEVENT','UID:'+h.id+'@mon-carnet','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+h.due.replace(/-/g,''),'DTEND;VALUE=DATE:'+ymd(end).replace(/-/g,''),'SUMMARY:'+e('Devoir de '+s+' : '+h.text),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+e(s+' : '+h.text),'TRIGGER:'+trig,'END:VALARM','END:VEVENT');
  }
  L.push('END:VCALENDAR');return L.map(fold).join('\r\n')+'\r\n';
}
async function saveIcs(){
  if(!S.devoirs.some(h=>!h.done&&diffDays(h.due)>=0)){toast('Aucun devoir à venir à ajouter.');return}
  try{await dl.save({filename:'mes-devoirs.ics',data:icsText()});toast('Ouvre le fichier pour ajouter tes devoirs à ton agenda.')}
  catch(e){if(e&&e.code!=='declined')toast('Le fichier n’a pas pu être enregistré ici.')}
}

/* ---------- desktop app notifications (Claude desktop app) ---------- */
let desk=null;
function drawIcon(){
  const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext&&c.getContext('2d');if(!x)return null;
  const rr=(X,Y,W,H,R)=>{x.beginPath();x.moveTo(X+R,Y);x.arcTo(X+W,Y,X+W,Y+H,R);x.arcTo(X+W,Y+H,X,Y+H,R);x.arcTo(X,Y+H,X,Y,R);x.arcTo(X,Y,X+W,Y,R);x.closePath()};
  x.fillStyle='#1f3fbf';rr(8,8,240,240,56);x.fill();x.fillStyle='#ffffff';rr(44,80,168,96,18);x.fill();
  x.fillStyle='#bcd2f1';x.fillRect(64,112,128,5);x.fillRect(64,140,96,5);x.fillStyle='#e03131';x.fillRect(84,96,5,64);
  return c.toDataURL('image/png');
}
async function renderDesk(){
  const box=$('#deskBox');if(!desk){box.hidden=true;return}
  if(desk.notification){
    const st=await desk.permissions.state('notifications').catch(()=>'unavailable');
    box.hidden=st==='unavailable';
    box.innerHTML=st==='granted'?'<p class="muted">Notifications de l’ordi activées : tu es prévenu quand tu ouvres l’appli et à 18 h.</p>':st==='denied'?'<p class="muted">Tu as refusé les notifications de l’ordi.</p><button class="btn ghost" type="button" data-act="deskManage">Changer ce réglage</button>':'<button class="btn ghost" type="button" data-act="deskAsk">Activer les notifications de l’ordi</button>';
    return;
  }
  const s=await desk.install?.state().catch(()=>'unavailable');
  if(s==='available'){box.hidden=false;box.innerHTML='<p class="muted">Sur ordinateur, installe l’appli depuis l’appli Claude pour recevoir des notifications.</p><button class="btn ghost" type="button" data-act="deskInstall">Installer sur mon ordi</button>'}
  else if(s==='installed'&&desk.install.open){box.hidden=false;box.innerHTML='<button class="btn ghost" type="button" data-act="deskOpen">Ouvrir l’appli installée</button>'}
  else box.hidden=true;
}
async function deskNotify(slot){
  if(!desk?.notification||!S.prefs.rappels)return;
  const key='carnet-notif-'+slot;if(lsGet(key)===ymd(new Date()))return;
  const st=await desk.permissions.state('notifications').catch(()=>'');if(st!=='granted')return;
  const l=dueSoon();if(!l.length)return;
  lsSet(key,ymd(new Date()));desk.notification.show({body:('Mon Carnet : '+remindTxt(l)+'.').slice(0,300)}).catch(()=>{});
}
async function initDesk(){
  try{desk=await claude.use('desktop')}catch(e){desk=null}
  if(desk?.notification){const ic=drawIcon();if(ic)desk.app?.dock?.setIcon(ic).catch(()=>{});deskNotify('ouverture')}
  renderDesk();
}

/* ---------- import from École Directe (pasted page or screenshot, read by Claude) ---------- */
const nrm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
const ALIAS=[[/^(eps|educationphys)/,'eps'],[/^(svt|sciences?(de)?(la)?vie)/,'svt'],[/^educationmus/,'musique'],[/^(hg|histoire)/,'histoire'],[/^(pc|physique|sciencesphys)/,'physique'],[/^artsplast/,'arts'],[/^(techno|technologie)/,'techno']];
function findSubj(name){
  const n=nrm(name);if(!n)return null;
  const by=f=>S.subjects.find(x=>f(nrm(x.name)));
  let s=by(m=>m===n)||by(m=>m.length>=4&&n.length>=4&&m.slice(0,4)===n.slice(0,4)&&!/^(educ|scie|lang|ense)/.test(n));
  if(!s)for(const [re,t] of ALIAS)if(re.test(n)){s=by(m=>m.startsWith(t));if(s)break}
  return s||null;
}
const pretty=s=>{s=String(s||'').trim();return s&&s===s.toUpperCase()?s.charAt(0)+s.slice(1).toLowerCase():s};
function subjFor(name){let s=findSubj(name);if(!s){s={id:'s'+uid(),name:pretty(name).slice(0,30)||'Autre',color:PAL[S.subjects.length%PAL.length]};S.subjects.push(s)}return s.id}
const num=v=>parseFloat(String(v??'').replace(',','.'));
const okDate=v=>/^\d{4}-\d{2}-\d{2}$/.test(String(v))?String(v):'';
const hm=v=>{const m=/^(\d{1,2})[:h](\d{2})$/.exec(String(v||'').trim());return m?pad(+m[1])+':'+m[2]:''};
function cleanEd(o){
  const notes=arr(o?.notes).map(n=>({matiere:str(n?.matiere),value:num(n?.note),max:num(n?.sur)||20,coef:num(n?.coef)||1,title:str(n?.intitule).slice(0,80),date:okDate(n?.date)||addD(0),per:PER_OK.includes(String(n?.periode||'').toUpperCase())?String(n.periode).toUpperCase():''})).filter(n=>n.matiere&&isFinite(n.value)&&n.value>=0&&n.value<=n.max&&n.coef>0);
  const devoirs=arr(o?.devoirs).map(h=>({matiere:str(h?.matiere),due:okDate(h?.pour)||addD(1),text:str(h?.texte).slice(0,300)})).filter(h=>h.matiere&&h.text);
  const cours=arr(o?.cours).map(c=>({matiere:str(c?.matiere),day:Math.round(num(c?.jour)),start:hm(c?.debut),end:hm(c?.fin),room:str(c?.salle).slice(0,30)})).filter(c=>c.matiere&&c.day>=0&&c.day<=4&&c.start&&c.end&&mins(c.end)>mins(c.start));
  return{notes,devoirs,cours};
}
function edPrompt(text){
  const d=new Date();
  return`Tu lis une page de l’espace élève École Directe d’un collégien (texte copié ou capture d’écran). Nous sommes le ${ymd(d)} (${d.toLocaleDateString('fr-FR',{weekday:'long'})}).
Extrais tout ce que tu trouves :
- "notes" : chaque note avec matiere, note (nombre), sur (nombre, 20 si rien n’est indiqué), coef (nombre, 1 si rien n’est indiqué), intitule (le nom du devoir), date (AAAA-MM-JJ) et periode ("T1", "T2", "T3" pour un trimestre, "BB1" ou "BB2" pour un brevet blanc, ou "" si la page ne le dit pas). Ignore les moyennes, les notes de la classe (min, max, moyenne de classe) et les notes sans nombre (Abs, Disp, NE).
- "devoirs" : chaque travail à faire avec matiere, pour (la date où il faut le rendre, AAAA-MM-JJ) et texte (court, sans mise en forme).
- "cours" : les cours de l’emploi du temps avec jour (0 = lundi, 1 = mardi, 2 = mercredi, 3 = jeudi, 4 = vendredi), debut et fin (HH:MM), matiere et salle.
Pour "matiere", utilise exactement un de ces noms quand il correspond : ${S.subjects.map(s=>s.name).join(', ')||'aucun'}. Sinon, donne un nom court et lisible (par exemple « Latin »).
Si l’année manque dans une date, prends celle de l’année scolaire en cours. Mets une liste vide quand tu ne trouves rien.
Réponds UNIQUEMENT avec du JSON valide, sans texte autour, de cette forme :
{"notes":[{"matiere":"...","note":15,"sur":20,"coef":1,"intitule":"...","date":"AAAA-MM-JJ"}],"devoirs":[{"matiere":"...","pour":"AAAA-MM-JJ","texte":"..."}],"cours":[{"jour":0,"debut":"08:00","fin":"09:00","matiere":"...","salle":"..."}]}
Le texte peut contenir plusieurs pages, chacune commence par « ### PAGE : ». Le menu du site et les boutons ne sont pas des données : ignore-les.
${text?'Contenu de la page :\n"""\n'+text.slice(0,60000)+'\n"""':'La page est sur la capture jointe.'}`;
}
function openImport(prefill){
  if(!sample){toast('Connecte-toi à École Directe avec l’extension Mon Carnet (dans Réglages).');return}
  let edImg=null,found=null;
  modal(`<h2>Importer depuis École Directe</h2>
  <ol class="steps"><li>Ouvre École Directe et va dans <b>Notes</b>, <b>Cahier de textes</b> ou <b>Emploi du temps</b>.</li><li>Sélectionne toute la page (Ctrl+A) et copie-la (Ctrl+C), ou fais une capture d’écran.</li><li>Colle le texte ici ou ajoute la capture, puis touche « Lire la page ».</li></ol>
  <textarea id="edTxt" placeholder="Colle ici le contenu de la page École Directe…"></textarea>
  <div class="drop"><label class="btn ghost" for="edFile">Ajouter une capture</label><input id="edFile" type="file" accept="image/png,image/jpeg,image/webp"><span class="muted" id="edImg"></span></div>
  <div id="edRes"></div><p id="edMsg" aria-live="polite"></p>
  <div class="row"><button class="btn" type="button" id="edGo">Lire la page</button><button class="btn ghost" type="button" id="mNo">Fermer</button></div>
  <p class="muted">Ton mot de passe École Directe n’est jamais demandé : tu copies seulement ce que tu vois. Sur ordinateur, l’extension Mon Carnet (dans Réglages) te connecte directement à ton compte École Directe.</p>`,()=>{
    const msg=(t,bad)=>{const e=$('#edMsg');e.textContent=t;e.className=bad?'err':'muted'};
    $('#mNo').onclick=closeModal;
    $('#edFile').onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;if(f.size>8e6){msg('Cette capture est trop lourde (8 Mo maximum).',true);return}edImg=f;$('#edImg').textContent=f.name};
    $('#edGo').onclick=async()=>{
      if(found){addImport(found);return}
      const text=$('#edTxt').value.trim();if(!text&&!edImg){msg('Colle la page ou ajoute une capture d’abord.',true);return}
      const b=$('#edGo');b.disabled=true;b.innerHTML='<span class="spin"></span>Lecture de la page…';msg('');
      try{
        const opts={modelTier:'default'};
        if(edImg){let lim=null;try{lim=await sample.limits()}catch(e){}if(!lim||!lim.images)throw{code:'no_images'};opts.images=[edImg]}
        const res=await sample(edPrompt(text),opts);
        let obj;try{obj=parseJSON(res.text)}catch(err){throw{code:res.truncated?'too_long':'parse'}}
        const r=cleanEd(obj);
        const n=r.notes.length+r.devoirs.length+r.cours.length;
        if(!n){msg('Je n’ai trouvé ni note, ni devoir, ni cours sur cette page. Essaie avec une autre page.',true);return}
        found=r;
        $('#edRes').innerHTML=previewHtml(r);
        b.textContent='Ajouter à mon carnet';msg('Vérifie la liste, puis ajoute-la.');
      }catch(e){
        const c=e&&e.code;
        msg(c==='rate_limited'?'Trop de demandes d’un coup. Attends une minute puis réessaie.':c==='too_long'?'Il y a trop de choses d’un coup. Importe une page à la fois (dans l’extension, touche « Vider » entre deux pages).':c==='no_images'?'Les captures ne sont pas acceptées ici. Copie plutôt le texte de la page.':c==='not_granted'?'Claude n’est pas disponible ici.':'La page n’a pas pu être lue. Réessaie, ou copie une autre page.',true);
      }finally{b.disabled=false;if(!found)b.textContent='Lire la page'}
    };
    if(prefill){$('#edTxt').value=prefill;$('#edGo').click()}
  },'wide');
}
/* text copied by the Chrome extension starts with this marker: pasting it anywhere starts the import */
function receiveEd(t){
  if($('#edTxt')&&!$('#modal').hidden){$('#edTxt').value=t;if(!$('#edGo').disabled&&$('#edGo').textContent==='Lire la page')$('#edGo').click();return}
  openImport(t);
}
document.addEventListener('paste',e=>{
  const t=(e.clipboardData&&e.clipboardData.getData('text/plain'))||'';
  if(!t.startsWith('### MON-CARNET-ED'))return;
  e.preventDefault();receiveEd(t);
});
/* bridge with the Chrome extension (it runs inside this app's frame): login status, login page, data sync.
   The password never reaches this page: the extension logs in to École Directe and only sends back the data. */
const EXT_MIN=3; /* 3 = extension 2.5.0: older ones could leak data to a hostile site */
let extHere=false,extV=0,edSt={connected:false},syncing=false,syncManual=false,autoAt=0;
function postExt(m){try{window.postMessage(m,'*')}catch(e){}}
function renderExt(){
  const b=$('#edBtn'),on=edSt.connected,canLogin=extV>=EXT_MIN,old=extHere&&!canLogin;
  b.classList.toggle('on',on);b.classList.toggle('warn',extHere&&!on);
  $('#edLbl').textContent=on?'École Directe : connecté'+(edSt.prenom?' ('+edSt.prenom+')':''):edSt.connecting?'École Directe : connexion…':old?'Mets à jour l’extension':canLogin?'Se connecter à École Directe':'École Directe';
  b.title=on?'Mettre à jour depuis École Directe':canLogin?'Ouvrir la connexion à École Directe':'Importer depuis École Directe';
  const s=$('#extState');
  s.textContent=on?'Connecté à École Directe'+(edSt.prenom?' : '+[edSt.prenom,edSt.nom].filter(Boolean).join(' ')+(edSt.classe?' ('+edSt.classe+')':''):'')+'.':canLogin?'Extension installée. Tu n’es pas encore connecté à École Directe.':old?'Ton extension est trop ancienne et a une faille de sécurité : installe la nouvelle (bouton ci-dessous).':'Extension pas encore détectée sur ce navigateur.';
  s.className=on?'ok':'muted';
  $('#edConn').hidden=!(canLogin&&!on);$('#edSyncB').hidden=!on;$('#edOut').hidden=!on;const ob=$('#outBtn');if(ob)ob.hidden=!on;
}
function edLogin(){postExt({type:'mon-carnet-login',v:2});toast('La page de connexion École Directe s’ouvre dans un nouvel onglet.')}
function edSync(manual){
  if(syncing)return;syncing=true;syncManual=manual;
  if(manual)toast('Mise à jour depuis École Directe…');
  postExt({type:'mon-carnet-sync',v:2});
  setTimeout(()=>{if(syncing){syncing=false;if(syncManual)toast('École Directe ne répond pas. Réessaie dans un moment.')}},90000);
}
const htmlText=h=>{if(!h)return'';try{const doc=new DOMParser().parseFromString(String(h),'text/html');doc.querySelectorAll('script,style,noscript,template').forEach(n=>n.remove());return(doc.body.textContent||'').replace(/\s+/g,' ').trim()}catch(e){return''}};
function edToImport(d){
  const A=v=>Array.isArray(v)?v:[];
  return{
    notes:A(d.notes).map(x=>({edId:x.edId??null,matiere:str(x.matiere),value:+x.value,max:+x.max||20,coef:isFinite(+x.coef)&&x.coef!==null&&x.coef!==''&&+x.coef>=0?+x.coef:1,title:str(x.title).slice(0,80),date:okDate(x.date)||addD(0),per:PER_OK.includes(x.per)?x.per:''})).filter(x=>x.matiere&&isFinite(x.value)&&x.value>=0&&x.value<=x.max),
    devoirs:A(d.devoirs).map(x=>({edId:x.edId??null,matiere:str(x.matiere),due:okDate(x.due)||addD(1),text:((x.controle?'Contrôle : ':'')+(htmlText(x.html)||'Travail à faire')).slice(0,300),done:!!x.done})).filter(x=>x.matiere),
    cours:A(d.cours).map(x=>({matiere:str(x.matiere),day:Math.round(+x.day),start:hm(x.start),end:hm(x.end),room:str(x.room).slice(0,30)})).filter(x=>x.matiere&&x.day>=0&&x.day<=4&&x.start&&x.end&&mins(x.end)>mins(x.start))
  };
}
function handleSync(res,manual){
  if(!res||res.error){if(manual||!S.ed.linked)toast('École Directe : '+((res&&res.error)||'pas de réponse')+'.');return}
  if(res.needLogin){edSt={connected:false};renderExt();toast('Ta connexion à École Directe a expiré : reconnecte-toi.');return}
  if(!res.ok||!res.data)return;
  const ac=res.data.account||{},who=nrm(str(ac.prenom)+str(ac.nom));
  if(!S.me.name&&!S.demo&&ac.prenom)S.me.name=str(ac.prenom).slice(0,30);
  if(S.ed.who&&who&&S.ed.who!==who){
    ask('Ce carnet contient les notes d’un autre élève. Les effacer pour mettre celles de '+str(ac.prenom).slice(0,40)+' à la place ?','Effacer et remplacer',()=>{wipe(false,true);handleSync(res,true)});
    return;
  }
  if(Array.isArray(res.data.periods)&&res.data.periods.length){const P={};for(const q of res.data.periods)if(q&&q.per)P[q.per]=q;S.edPer=normEdPer(P);saveMain()}
  const r=edToImport(res.data);
  if(!r.notes.length&&!r.devoirs.length&&!r.cours.length){toast('Connecté, mais École Directe n’a rien envoyé'+(A0(res.data.errors)?' ('+res.data.errors.join(', ')+')':'')+'.');return}
  if(!S.ed.linked){
    modal(`<h2>Tes données École Directe</h2><p class="muted">Vérifie, puis ajoute-les. Ensuite, Mon Carnet se mettra à jour tout seul quand tu l’ouvres.</p>${previewHtml(r)}<div class="row"><button class="btn" type="button" id="edAdd">Ajouter à mon carnet</button><button class="btn ghost" type="button" id="mNo">Plus tard</button></div>`,()=>{
      $('#mNo').onclick=closeModal;
      $('#edAdd').onclick=()=>{const useC=!!$('#edC')?.checked;addImport(r);S.ed={linked:true,edt:useC,last:Date.now(),who};saveMain()};
    },'wide');
    return;
  }
  const k=mergeImport(r,{notes:true,devoirs:true,cours:S.ed.edt});
  S.ed.last=Date.now();if(who)S.ed.who=who;saveMain();fillSelects();renderView();
  const p=summary(k);
  if(p)toast('École Directe à jour : '+p+'.');else if(manual)toast('École Directe : rien de nouveau.');
}
const A0=v=>Array.isArray(v)&&v.length>0;

/* ---------- École Directe messages: read here, write on École Directe (sending isn't documented anywhere) ---------- */
let rpcN=0;const rpcWait={};
function rpc(cmd,args){return new Promise(res=>{const rid='r'+(++rpcN)+Date.now().toString(36);rpcWait[rid]=res;postExt({type:'mon-carnet-msg',v:2,rid,req:Object.assign({cmd},args||{})});setTimeout(()=>{if(rpcWait[rid]){delete rpcWait[rid];res({error:'L’extension ne répond pas.'})}},45000)})}
let msgBox='received',msgOpen=null,msgErr='';const msgs={received:null,sent:null,archived:null},msgAt={},msgBusy={};
function msgText(h){try{const doc=new DOMParser().parseFromString(String(h||''),'text/html');doc.querySelectorAll('script,style,noscript,template').forEach(n=>n.remove());doc.querySelectorAll('br').forEach(n=>n.replaceWith('\n'));doc.querySelectorAll('p,div,li,tr,h1,h2,h3,h4,h5,h6').forEach(n=>n.append('\n'));return(doc.body.textContent||'').replace(/ /g,' ').replace(/[ \t]+\n/g,'\n').replace(/\n{3,}/g,'\n\n').trim()}catch(e){return''}}
const msgWhen=s=>{const [d,t]=String(s||'').split(' ');if(!okDate(d))return str(s);return diffDays(d)===0?(t||'').slice(0,5):short(d)+(pd(d).getFullYear()!==new Date().getFullYear()?' '+pd(d).getFullYear():'')};
function msgBadge(){const n=(msgs.received||[]).filter(m=>!m.read).length,b=$('#msgN');b.hidden=!n;b.textContent=n>99?'99+':String(n)}
async function loadMsgs(box,force){
  if(!edSt.connected||msgBusy[box])return;
  if(!force&&msgs[box]&&Date.now()-(msgAt[box]||0)<120000)return;
  msgBusy[box]=true;msgErr='';if(view==='messages')renderMsgs();
  const r=await rpc('msgList',{box});msgBusy[box]=false;
  if(r.needLogin){edSt={connected:false};renderExt()}
  else if(r.ok&&Array.isArray(r.list)){msgs[box]=r.list.map(m=>({id:m.id,subject:str(m.subject),date:str(m.date),read:!!m.read,from:str(m.from),to:str(m.to),files:+m.files||0}));msgAt[box]=Date.now()}
  else msgErr=(r&&r.error)||'Les messages n’ont pas pu être chargés.';
  msgBadge();if(view==='messages')renderMsgs();
}
async function openMsg(id){
  const box=msgBox;msgOpen={id,box,loading:true};renderMsgs();
  const r=await rpc('msgRead',{id,box});
  if(!msgOpen||msgOpen.id!==id)return;
  if(r.needLogin){edSt={connected:false};renderExt();msgOpen=null}
  else if(r.ok&&r.msg){const d=r.msg;msgOpen={id,box,data:{subject:str(d.subject),date:str(d.date),from:str(d.from),to:str(d.to),text:msgText(d.html),files:Array.isArray(d.files)?d.files.map(str):[]}};const m=(msgs[box]||[]).find(x=>String(x.id)===String(id));if(m)m.read=true;msgBadge()}
  else msgOpen={id,box,error:(r&&r.error)||'Ce message n’a pas pu être ouvert.'};
  renderMsgs();
  if(matchMedia('(max-width:900px)').matches)$('#msgView').scrollIntoView({block:'start'});
}
function renderMsgs(){
  const gate=$('#msgGate'),main=$('#msgMain');
  if(!edSt.connected){
    main.hidden=true;gate.hidden=false;
    gate.innerHTML=edSt.connecting?'<h2>Connexion à École Directe…</h2><p class="muted">Tes messages arrivent dans un instant.</p>':extV>=EXT_MIN?'<h2>Connecte-toi à École Directe</h2><p class="muted">Tes messages École Directe s’affichent ici une fois connecté.</p><div class="row" style="margin-top:12px"><button class="btn" type="button" data-act="edLogin">Se connecter à École Directe</button></div>':'<h2>Installe l’extension Mon Carnet</h2><p class="muted">Pour lire tes messages École Directe ici, il faut l’extension Mon Carnet sur ordinateur, avec Chrome ou Edge.</p><div class="row" style="margin-top:12px"><a class="btn" href="#reglages" style="text-decoration:none">Voir comment l’installer</a></div>';
    return;
  }
  gate.hidden=true;main.hidden=false;
  $$('#msgSeg button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.box===msgBox)));
  const R=edSt.msg;$('#msgRights').textContent=!R?'':R.actif===false?'La messagerie est désactivée par ton collège.':`Ton collège te permet d’écrire aux profs : ${R.profs?'oui':'non'} · aux élèves : ${R.eleves?'oui':'non'}.`;
  const list=msgs[msgBox];let h;
  if(msgBusy[msgBox]&&!list)h='<p class="muted">Chargement des messages…</p>';
  else if(msgErr&&!list)h=`<p class="err">${esc(msgErr)}</p>`;
  else if(!list||!list.length)h='<p class="empty">Aucun message ici.</p>';
  else h=list.map(m=>`<button type="button" class="mi ${m.read||msgBox!=='received'?'read':''}" data-msg="${esc(m.id)}" aria-current="${!!msgOpen&&String(msgOpen.id)===String(m.id)}"><i></i><b>${esc(msgBox==='sent'?'À : '+(m.to||'?'):(m.from||'?'))}</b><span class="when">${esc(msgWhen(m.date))}</span><span class="sub">${esc(m.subject||'(sans objet)')}${m.files?' · pièce jointe':''}</span></button>`).join('');
  $('#msgList').innerHTML=h;
  const v=$('#msgView');
  if(!msgOpen)v.innerHTML='<p class="muted">Choisis un message pour le lire.</p>';
  else if(msgOpen.loading)v.innerHTML='<p class="muted">Ouverture du message…</p>';
  else if(msgOpen.error)v.innerHTML=`<p class="err">${esc(msgOpen.error)}</p>`;
  else{
    const d=msgOpen.data;
    v.innerHTML=`<div class="mhead"><h2>${esc(d.subject||'(sans objet)')}</h2><span class="muted">${msgOpen.box==='sent'?'À : '+esc(d.to||'?'):'De : '+esc(d.from||'?')}${d.date?' · '+esc(msgWhen(d.date)):''}</span></div><div class="mbody"></div>${d.files.length?`<p class="muted" style="margin-top:12px">Pièces jointes : ${esc(d.files.join(', '))}. Ouvre-les sur École Directe.</p>`:''}<div class="row" style="margin-top:14px"><button class="btn" type="button" data-act="msgReply">Répondre sur École Directe</button><button class="btn ghost" type="button" data-act="msgCopy">Copier</button></div>`;
    v.querySelector('.mbody').textContent=d.text||'(message vide)';
  }
}
let sampleReady=false;
function helloExt(){
  if(!sampleReady)return;const m={type:'mon-carnet-hello',v:2};
  postExt(m);
}
window.addEventListener('message',e=>{
  const m=e.data;
  if(e.source!==window||!m||typeof m!=='object')return;
  if(m.type==='mon-carnet-ping')helloExt();
  if(m.type==='mon-carnet-ext'){
    extHere=true;extV=Math.max(extV,+m.v||1);
    const was=edSt.connected;
    if(m.ed&&typeof m.ed==='object'){const g=m.ed.msg&&typeof m.ed.msg==='object'?m.ed.msg:null;edSt={connected:!!m.ed.connected,prenom:str(m.ed.prenom).slice(0,40),nom:str(m.ed.nom).slice(0,40),classe:str(m.ed.classe).slice(0,30),connecting:!m.ed.connected&&!!m.ed.connecting,msg:g?{actif:g.actif!==false,profs:!!g.profs,eleves:!!g.eleves}:null}}
    if(extV<EXT_MIN)edSt={connected:false};
    renderExt();
    if(edSt.connected)loadMsgs('received');else{for(const k in msgs)msgs[k]=null;msgOpen=null;msgBadge()}
    if(view==='messages')renderMsgs();
    if(edSt.connected&&!was)autoAt=0;
    const now=Date.now();
    if(edSt.connected&&!syncing&&now-autoAt>20*60e3&&now-(S.ed.last||0)>20*60e3){autoAt=now;edSync(false)}
  }
  if(m.type==='mon-carnet-ed-json'){syncing=false;handleSync(m.res,syncManual)}
  if(m.type==='mon-carnet-msg-res'&&typeof m.rid==='string'&&rpcWait[m.rid]){const f=rpcWait[m.rid];delete rpcWait[m.rid];f(m.res&&typeof m.res==='object'?m.res:{error:'Pas de réponse.'})}
  if(m.type==='mon-carnet-ed-data'&&typeof m.text==='string'&&m.text.startsWith('### MON-CARNET-ED')){extHere=true;renderExt();receiveEd(m.text.slice(0,120000))}
});
window.addEventListener('focus',helloExt);
window.addEventListener('online',()=>setTimeout(helloExt,16000));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)helloExt()});

/* ---------- Chrome extension download (zip built in the page) ---------- */
function crc32(b){let t=crc32.t;if(!t){t=crc32.t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}}let c=-1;for(let i=0;i<b.length;i++)c=t[(c^b[i])&255]^(c>>>8);return(c^-1)>>>0}
function zipFiles(files){
  const enc=new TextEncoder(),u16=n=>[n&255,(n>>8)&255],u32=n=>[n&255,(n>>8)&255,(n>>16)&255,(n>>>24)&255];
  const d=new Date(),tm=(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1),dt=((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate();
  const parts=[],cd=[];let off=0;
  for(const f of files){
    const name=enc.encode(f.name),data=f.bytes||enc.encode(f.text),crc=crc32(data);
    const head=[...u16(20),...u16(0x0800),...u16(0),...u16(tm),...u16(dt),...u32(crc),...u32(data.length),...u32(data.length),...u16(name.length),...u16(0)];
    const lh=new Uint8Array([...u32(0x04034b50),...head]);
    parts.push(lh,name,data);
    cd.push(new Uint8Array([...u32(0x02014b50),...u16(20),...head,...u16(0),...u16(0),...u16(0),...u32(0),...u32(off)]),name);
    off+=lh.length+name.length+data.length;
  }
  const size=cd.reduce((s,a)=>s+a.length,0);
  return new Blob([...parts,...cd,new Uint8Array([...u32(0x06054b50),...u16(0),...u16(0),...u16(files.length),...u16(files.length),...u32(size),...u32(off),...u16(0)])],{type:'application/zip'});
}
async function saveExt(){
  let src={};try{src=JSON.parse($('#ext-files').textContent)}catch(e){}
  const files=Object.entries(src).map(([name,text])=>String(text).startsWith('b64:')?{name,bytes:Uint8Array.from(atob(String(text).slice(4)),c=>c.charCodeAt(0))}:{name,text});
  files.push({name:'LISEZ-MOI.txt',text:'Mon Carnet – connexion École Directe\r\n\r\n1. Dans Chrome, tape chrome://extensions (dans Edge : edge://extensions).\r\n2. Active le « Mode développeur ».\r\n3. Clique sur « Charger l’extension non empaquetée » et choisis ce dossier.\r\n4. Ouvre Mon Carnet et clique sur « Se connecter à École Directe » en haut (ou sur l’icône M de l’extension).\r\n5. Tape ton identifiant et ton mot de passe École Directe : tes notes, devoirs et emploi du temps arrivent dans Mon Carnet.\r\n\r\nTon mot de passe est envoyé seulement à École Directe. Il n’est jamais donné à Mon Carnet. Il n’est gardé, chiffré sur ton ordinateur, que si tu coches « Se souvenir de moi ».\r\nExtension non officielle.\r\n'});
  if(files.length<2){toast('L’extension n’est pas disponible dans cette version de la page.');return}
  try{await dl.save({filename:'mon-carnet-extension.zip',data:zipFiles(files)});toast('Extension téléchargée ! Suis les étapes « Comment l’installer ».')}
  catch(e){if(e&&e.code!=='declined')toast('Le téléchargement n’a pas marché ici.')}
}
function previewHtml(r){
  const line=(m,t)=>`<div><span class="chip" style="--c:${esc((findSubj(m)||{color:'#b8c4d6'}).color)}">${esc(m)}</span><span>${esc(t)}</span></div>`;
  return`<div class="imp">${r.notes.length?`<label><input type="checkbox" class="ck" id="edN" checked> ${r.notes.length} note${r.notes.length>1?'s':''}</label>`:''}${r.devoirs.length?`<label><input type="checkbox" class="ck" id="edD" checked> ${r.devoirs.length} devoir${r.devoirs.length>1?'s':''}</label>`:''}${r.cours.length?`<label><input type="checkbox" class="ck" id="edC" checked> ${r.cours.length} cours (remplace ton emploi du temps)</label>`:''}</div>
  <div class="imp-list">${r.notes.map(x=>line(x.matiere,fmt(x.value)+'/'+fmt(x.max)+(x.coef!==1?' (coef '+fmt(x.coef)+')':'')+' · '+(x.title||'Note')+' · '+perLabel(x.per||perFromDate(x.date)))).join('')}${r.devoirs.map(x=>line(x.matiere,dueTxt(x.due)+' · '+x.text+(x.done?' (fait)':''))).join('')}${r.cours.map(x=>line(x.matiere,DAYS[x.day]+' '+x.start+' – '+x.end+(x.room?' · '+x.room:''))).join('')}</div>
  ${S.demo?'<p class="muted">Les exemples seront effacés pour laisser la place à tes vraies données.</p>':''}`;
}
const summary=k=>{const p=[];if(k.n)p.push(k.n+(k.n>1?' notes':' note'));if(k.d)p.push(k.d+(k.d>1?' devoirs':' devoir'));if(k.c)p.push('l’emploi du temps');return p.join(', ')};
function mergeImport(r,use){
  if(S.demo)wipe(true,true);
  let n=0,d=0,c=false;
  const tag=x=>x.edId!=null?{edId:x.edId}:{};
  if(use.notes)for(const x of r.notes){
    const subj=subjFor(x.matiere);
    const old=(x.edId!=null&&S.notes.find(y=>y.edId===x.edId))||S.notes.find(y=>y.subj===subj&&y.value===x.value&&y.max===x.max&&y.date===x.date&&y.title===x.title);
    if(old){if(x.per&&old.per!==x.per)old.per=x.per;continue}
    S.notes.push({id:uid(),subj,value:x.value,max:x.max,coef:x.coef,title:x.title,date:x.date,...(x.per?{per:x.per}:{}),...tag(x)});n++;
  }
  if(use.devoirs)for(const x of r.devoirs){
    const subj=subjFor(x.matiere);
    const old=x.edId!=null?S.devoirs.find(y=>y.edId===x.edId):S.devoirs.find(y=>y.subj===subj&&y.due===x.due&&y.text===x.text);
    if(old){if(x.done&&!old.done)old.done=true;continue}
    S.devoirs.push({id:uid(),subj,due:x.due,text:x.text,done:!!x.done,...tag(x)});d++;
  }
  if(use.cours&&r.cours.length){
    const next=r.cours.map(x=>({id:uid(),day:x.day,start:x.start,end:x.end,subj:subjFor(x.matiere),room:x.room}));
    const sig=l=>l.map(x=>[x.day,x.start,x.end,x.subj,x.room].join('|')).sort().join(';');
    if(sig(next)!==sig(S.edt)){S.edt=next;c=true}
  }
  return{n,d,c};
}
function addImport(r){
  const k=mergeImport(r,{notes:!!$('#edN')?.checked,devoirs:!!$('#edD')?.checked,cours:!!$('#edC')?.checked});
  saveMain();fillSelects();closeModal();route();
  const p=summary(k);toast(p?'Ajouté : '+p+'.':'Tout était déjà dans ton carnet.');
  return k;
}
function fillSelects(){
  const opts=S.subjects.length?S.subjects.map(s=>`<option value="${esc(s.id)}">${esc(s.name)}</option>`).join(''):'<option value="">Ajoute une matière dans Réglages</option>';
  $$('.subjSel').forEach(sel=>{const v=sel.value;sel.innerHTML=opts;if(S.subjects.some(s=>s.id===v))sel.value=v});
  const m=/^[3-6]/.exec(S.me.cls.trim());if(m&&!$('#gNiv').dataset.touched)$('#gNiv').value=m[0]+'e';
}

/* ---------- Aujourd'hui ---------- */
function renderHome(){
  renderHello();
  const now=new Date(),td=(now.getDay()+6)%7,nm=now.getHours()*60+now.getMinutes();
  let d=td,title='Aujourd’hui',isToday=true,off=0;
  const todayDone=td>4||!dayItems(td).length||mins(dayItems(td).at(-1).end)<=nm;
  if(todayDone){isToday=false;d=-1;for(let k=1;k<=7;k++){const nd=(td+k)%7;if(nd<=4&&dayItems(nd).length){d=nd;off=k;title=k===1?'Demain':DAYS[nd];break}}}
  $('#dayTitle').textContent=title;
  const tl=$('#tl');
  if(d<0){$('#daySub').textContent='';tl.innerHTML=`<li class="empty">Ton emploi du temps est vide.<br><a href="#edt">Ajoute tes cours</a></li>`}
  else{
    const items=dayItems(d),date=addD(off);
    $('#daySub').textContent=pd(date).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})+' · '+items.length+' cours · fin à '+items.at(-1).end.replace(':','h');
    let html='',prev=null;
    for(const c of items){
      if(prev&&mins(c.start)-mins(prev.end)>=45)html+=`<li class="tl-i"><span></span><div class="gap">Pause déjeuner · ${esc(prev.end)} – ${esc(c.start)}</div></li>`;
      const s=sub(c.subj),a=mins(c.start),b=mins(c.end);
      const st=isToday?(nm>=b?'past':nm>=a?'now':''):'';
      const hw=S.devoirs.some(h=>!h.done&&h.subj===c.subj&&h.due===date);
      html+=`<li class="tl-i ${st}"><span class="tl-t">${esc(c.start)}</span><div class="tl-b" style="--c:${esc(s.color)}"><b>${esc(s.name)}</b>${st==='now'?'<span class="tag blue">En cours</span>':''}${hw?'<span class="tag">Devoir à rendre</span>':''}<span>${esc(c.room||'Salle ?')} · jusqu’à ${esc(c.end)}</span>${st==='now'?`<i class="tl-p" style="width:${Math.round((nm-a)/(b-a)*100)}%"></i>`:''}</div></li>`;
      prev=c;
    }
    tl.innerHTML=html;
  }
  const tri=curTri(),A=avgs(tri),offG=offAvg(tri);
  $('#avgN').textContent=offG!=null?fmt(offG,2):A.g==null?'–':fmt(A.g,2);
  const prevT={T2:'T1',T3:'T2'}[tri],pA=prevT?avgs(prevT):null,pOff=prevT?offAvg(prevT):null;
  const prevTxt=prevT&&A.list.length<3&&(pOff!=null||(pA&&pA.g!=null))?` · ${perLabel(prevT)} : ${pOff!=null?fmt(pOff,2):fmt(pA.g,2)}`:'';
  if(A.list.length){const best=A.list.slice().sort((x,y)=>y.avg-x.avg)[0];$('#avgSub').textContent=`${perLabel(tri)}${offG!=null?' (École Directe)':''} · ${A.list.length} matière${A.list.length>1?'s':''} · ${(k=>k+(k>1?' notes':' note'))(A.list.reduce((t,o)=>t+o.ns.length,0))} · meilleure : ${best.s.name} (${fmt(best.avg,2)})${prevTxt}`}
  else $('#avgSub').textContent=`${perLabel(tri)} : pas encore de note${prevTxt}.`;
  const todo=S.devoirs.filter(h=>!h.done).sort((a,b)=>a.due.localeCompare(b.due)).slice(0,4);
  $('#homeTodo').innerHTML=todo.length?todo.map(h=>`<li class="${diffDays(h.due)<0?'late':''}">${chip(h.subj)}<span>${esc(h.text)}</span><span class="due">${esc(dueTxt(h.due).replace('Pour ',''))}</span></li>`).join(''):'<li class="muted">Rien à faire, profite !</li>';
  const last=S.notes.slice().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,4);
  $('#homeNotes').innerHTML=last.length?last.map(n=>`<li>${chip(n.subj)}<span>${esc(n.title||'Note')}</span>${mark(n)}</li>`).join(''):'<li class="muted">Pas encore de note.</li>';
}

/* ---------- Emploi du temps ---------- */
let selDay=(()=>{const t=(new Date().getDay()+6)%7;return t>4?0:t})();
function renderEdt(){
  const td=(new Date().getDay()+6)%7;
  $('#dayChips').innerHTML=DAYS.map((n,i)=>`<button type="button" data-day="${i}" aria-pressed="${i===selDay}">${n.slice(0,3)}</button>`).join('');
  $('#week').innerHTML=DAYS.map((n,i)=>{const it=dayItems(i);return`<div class="dcol ${i===selDay?'sel':''} ${i===td?'is-today':''}"><h3>${n}<span class="muted">${it.length?it.length+' cours':''}</span></h3>${it.length?it.map(c=>{const s=sub(c.subj);return`<button type="button" class="ci" style="--c:${esc(s.color)}" data-edit="edt:${esc(c.id)}"><span class="t">${esc(c.start)} – ${esc(c.end)}</span><b>${esc(s.name)}</b><small>${esc(c.room)}</small></button>`}).join(''):'<p class="muted">Pas cours</p>'}</div>`}).join('');
}

/* ---------- Notes ---------- */
function renderNotes(){
  const p=selPer(),A=avgs(p);
  $('#perSeg').innerHTML=PERS.map(([k,l])=>{const c=S.notes.filter(n=>inPer(n,k)).length;return`<button type="button" data-per="${k}" aria-pressed="${k===p}">${l}${c?` <small>${c}</small>`:''}</button>`}).join('');
  const off=offAvg(p);
  $('#nAvgL').textContent=(p.startsWith('BB')?'Moyenne du brevet blanc':p==='Y'?'Moyenne de l’année':'Moyenne du trimestre')+(off!=null?' (École Directe)':'');
  $('#nAvg').textContent=off!=null?fmt(off,2):A.g==null?'–':fmt(A.g,2);
  const prev={T2:'T1',T3:'T2'}[p],P=prev?avgs(prev):null;
  const dl=o=>{const q=P&&P.list.find(x=>x.s.id===o.s.id);if(!q)return'';const d=o.avg-q.avg;if(Math.abs(d)<0.05)return'<small>=</small>';return`<small class="${d>0?'up':'down'}" title="Par rapport au ${esc(perLabel(prev).toLowerCase())}">${d>0?'▲':'▼'} ${fmt(Math.abs(d),1)}</small>`};
  const row=o=>{const oa=offSubj(p,o.s),v=oa!=null?oa:o.avg;return`<div class="sr" style="--c:${esc(o.s.color)}"><div class="sr-n"><i></i>${esc(o.s.name)}</div><div class="sr-g">${o.ns.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(mark).join('')}</div><div class="sr-a ${v<10?'low':''}"${oa!=null?' title="Moyenne officielle École Directe"':''}>${fmt(v,2)}${oa!=null&&Math.abs(oa-o.avg)>=0.5?`<small class="muted" title="Calculée par Mon Carnet avec les notes affichées">calc. ${fmt(o.avg,1)}</small>`:''}${dl(o)}</div><div class="bar"><i style="width:${Math.min(100,v/20*100).toFixed(1)}%"></i></div></div>`};
  $('#subjAvgs').innerHTML=A.list.length?A.list.map(row).join(''):`<p class="empty">Pas encore de note pour : ${esc(perLabel(p).toLowerCase())}. Ajoute-en une avec le formulaire.</p>`;
  let info='';
  if(p.startsWith('BB')&&A.list.length){const ns=S.notes.filter(n=>perOf(n)===p),tot=ns.reduce((t,n)=>t+n.value,0),mx=ns.reduce((t,n)=>t+n.max,0);info=`Total des points : ${fmt(tot)} / ${fmt(mx)}, soit ${fmt(tot/mx*20,1)} sur 20.`}
  else if(P&&P.g!=null&&A.g!=null){const cur=off!=null?off:A.g,pv=offAvg(prev)!=null?offAvg(prev):P.g,d=cur-pv;info=`Par rapport au ${perLabel(prev).toLowerCase()} : ${d>=0?'+':'−'}${fmt(Math.abs(d),1)} point${Math.abs(d)>=2?'s':''} de moyenne.`}
  if(off!=null&&A.g!=null&&Math.abs(off-A.g)>=0.3)info+=(info?' ':'')+`Moyenne calculée avec les moyennes officielles des matières sur École Directe. Avec seulement les notes affichées, Mon Carnet trouve ${fmt(A.g,1)}.`;
  $('#perInfo').textContent=info;
  const none=S.subjects.filter(s=>!S.notes.some(n=>n.subj===s.id&&inPer(n,p))).map(s=>s.name);
  $('#noGrade').textContent=none.length&&A.list.length?'Pas encore de note en : '+none.join(', ')+'.':'';
  renderGoal();renderEvo();
}
function renderGoal(){
  const p=selPer(),pp=p==='Y'?curTri():p,sj=$('#oSubj').value,T=num($('#oTarget').value),k=num($('#oCoef').value)||1,r=$('#oRes');
  if(!sj||!isFinite(T)||T<0||T>20||k<=0){r.textContent='Choisis une matière et une moyenne entre 0 et 20.';return}
  let A=0,C=0;for(const n of S.notes)if(n.subj===sj&&perOf(n)===pp){A+=n.value/n.max*20*n.coef;C+=n.coef}
  const name=esc(sub(sj).name),per=esc(perLabel(pp).toLowerCase()),x=(T*(C+k)-A)/k;
  if(!C){r.innerHTML=`<b>${fmt(T,1)}/20</b><p class="muted">Pas encore de note en ${name} pour le ${per} : ce contrôle fera toute ta moyenne.</p>`;return}
  const cur=A/C;
  if(x<=0){r.innerHTML=`<b>C’est gagné</b><p class="muted">Même avec 0, ta moyenne en ${name} resterait à ${fmt(A/(C+k),1)} (elle est à ${fmt(cur,1)}).</p>`;return}
  if(x>20){r.innerHTML=`<b>Impossible</b><p class="muted">Même avec 20/20, tu arriverais à ${fmt((A+20*k)/(C+k),1)} en ${name}. Il faudra plusieurs bonnes notes.</p>`;return}
  r.innerHTML=`<b>${fmt(Math.ceil(x*4)/4)}/20</b><p class="muted">${T<cur?`C’est la note minimum pour garder au moins ${fmt(T,1)} en ${name} (tu es à ${fmt(cur,1)}, ${per}).`:`C’est la note minimum pour passer de ${fmt(cur,1)} à ${fmt(T,1)} en ${name} (${per}).`}</p>`;
}

/* ---------- Devoirs ---------- */
function hwRow(h){const late=!h.done&&diffDays(h.due)<0;return`<div class="hw ${h.done?'done':''} ${late?'late':''}"><label class="ckl"><input class="ck" type="checkbox" data-hw="${esc(h.id)}" ${h.done?'checked':''} aria-label="Fait"></label><div class="hw-t">${chip(h.subj)}<span class="hw-x">${esc(h.text)}</span></div><div class="hw-r"><span class="due">${esc(dueTxt(h.due))}</span><button class="ed" type="button" data-edit="devoirs:${esc(h.id)}">Modifier</button></div></div>`}
function renderHw(){
  const todo=S.devoirs.filter(h=>!h.done).sort((a,b)=>a.due.localeCompare(b.due)),done=S.devoirs.filter(h=>h.done).sort((a,b)=>b.due.localeCompare(a.due));
  const G=[['En retard',h=>diffDays(h.due)<0],['Aujourd’hui et demain',h=>{const n=diffDays(h.due);return n>=0&&n<=1}],['Cette semaine',h=>{const n=diffDays(h.due);return n>=2&&n<=7}],['Plus tard',h=>diffDays(h.due)>7]];
  let html=G.map(([t,f])=>{const l=todo.filter(f);return l.length?`<h3 class="grp">${t}</h3>`+l.map(hwRow).join(''):''}).join('');
  if(!todo.length)html='<p class="empty">Aucun devoir à faire. Bravo !</p>';
  if(done.length)html+=`<details class="done-list"><summary>Faits (${done.length})</summary>${done.map(hwRow).join('')}</details>`;
  $('#hwList').innerHTML=html;
  $('#hwCount').textContent=todo.length?todo.length+' à faire':'';
}

/* ---------- forms (add + edit) ---------- */
const editing={edt:null,notes:null,devoirs:null};
const FORMS={
  edt:{p:'e',name:'Cours',add:'Ajouter le cours',
    read:()=>({day:+$('#eDay').value,start:$('#eStart').value,end:$('#eEnd').value,subj:$('#eSubj').value,room:$('#eRoom').value.trim()}),
    check:o=>!o.subj?'Choisis une matière.':!o.start||!o.end?'Indique le début et la fin.':mins(o.end)<=mins(o.start)?'La fin doit être après le début.':'',
    fill:o=>{$('#eDay').value=o.day;$('#eStart').value=o.start;$('#eEnd').value=o.end;$('#eSubj').value=o.subj;$('#eRoom').value=o.room||''},
    reset:()=>{const l=dayItems(+$('#eDay').value).at(-1);$('#eRoom').value='';if(l){$('#eStart').value=l.end;$('#eEnd').value=String(Math.floor(mins(l.end)/60+1)).padStart(2,'0')+':'+l.end.slice(3)}}},
  notes:{p:'n',name:'Note',add:'Ajouter la note',
    read:()=>({subj:$('#nSubj').value,per:$('#nPer').value,value:parseFloat(String($('#nVal').value).replace(',','.')),max:parseFloat($('#nMax').value)||20,coef:parseFloat($('#nCoef').value)||1,title:$('#nTitle').value.trim(),date:$('#nDate').value||addD(0)}),
    check:o=>!o.subj?'Choisis une matière.':!isFinite(o.value)?'Écris ta note.':o.value<0||o.value>o.max?'La note doit être entre 0 et '+o.max+'.':'',
    fill:o=>{$('#nSubj').value=o.subj;$('#nPer').value=perOf(o);$('#nVal').value=o.value;$('#nMax').value=o.max;$('#nCoef').value=o.coef;$('#nTitle').value=o.title||'';$('#nDate').value=o.date},
    reset:()=>{$('#nVal').value='';$('#nTitle').value='';$('#nCoef').value=1;$('#nDate').value=addD(0);const p=selPer();$('#nPer').value=p==='Y'?curTri():p;delete $('#nPer').dataset.touched;if(p.startsWith('BB'))$('#nMax').value=100;else $('#nMax').value=20}},
  devoirs:{p:'h',name:'Devoir',add:'Ajouter le devoir',
    read:()=>({subj:$('#hSubj').value,due:$('#hDue').value||addD(1),text:$('#hText').value.trim()}),
    check:o=>!o.subj?'Choisis une matière.':!o.text?'Écris ce qu’il y a à faire.':'',
    fill:o=>{$('#hSubj').value=o.subj;$('#hDue').value=o.due;$('#hText').value=o.text},
    reset:()=>{$('#hText').value='';$('#hDue').value=addD(1)}}
};
function setEdit(kind,id){
  const F_=FORMS[kind],p=F_.p,it=id&&S[kind].find(x=>x.id===id);editing[kind]=it?id:null;
  if(it)F_.fill(it);else F_.reset();
  $('#'+p+'Save').textContent=it?'Enregistrer':F_.add;$('#'+p+'Cancel').hidden=!it;$('#'+p+'Del').hidden=!it;$('#'+p+'Err').textContent='';
  const t={edt:'#fEdtT',notes:'#fNoteT',devoirs:'#fHwT'}[kind];$(t).textContent=it?'Modifier : '+sub(it.subj).name:F_.add.replace('le ','un ').replace('la ','une ');
}
function submitForm(kind){
  const F_=FORMS[kind],o=F_.read(),err=F_.check(o);
  if(err){$('#'+F_.p+'Err').textContent=err;return}
  const id=editing[kind];
  if(id){const i=S[kind].findIndex(x=>x.id===id);if(i>=0)S[kind][i]={...S[kind][i],...o}}
  else S[kind].push({id:uid(),...(kind==='devoirs'?{done:false}:{}),...o});
  saveMain();toast(F_.name+(id?' modifié':' ajouté')+(kind==='notes'?'e':''));
  if(kind==='edt')selDay=o.day;
  setEdit(kind,null);renderView();
}
function delItem(kind,id){
  const a=S[kind],i=a.findIndex(x=>x.id===id);if(i<0)return;
  const [it]=a.splice(i,1);saveMain();setEdit(kind,null);renderView();
  toast(FORMS[kind].name+' supprimé'+(kind==='notes'?'e':''),()=>{a.splice(i,0,it);saveMain();renderView()});
}

/* ---------- Fiches ---------- */
let cur=null,sample=null,img=null,busy=false;
const NIV=s=>s.niv||'';
function renderFiches(){
  if(!F.some(s=>s.id===cur))cur=F[0]?.id||null;
  $('#sets').innerHTML=F.length?F.map(s=>`<li><button type="button" data-act="open" data-id="${esc(s.id)}" aria-current="${s.id===cur}"><b>${esc(s.titre)}</b><span class="muted">${esc(sub(s.subj).name)} · ${s.fiches.length} fiches · ${esc(short(s.date))}${s.demo?' · exemple':''}</span></button></li>`).join(''):'<li class="muted">Tes fiches apparaîtront ici.</li>';
  const s=F.find(x=>x.id===cur);
  if(!s){$('#setView').innerHTML='';return}
  const c=sub(s.subj).color,n=s.fiches.length;
  $('#setView').innerHTML=`<div class="set-h"><div><h2>${esc(s.titre)}</h2><p class="muted">${chip(s.subj)} · ${esc(NIV(s))} · ${n} fiches · ${esc(short(s.date))}${s.mode==='simple'?' · découpage simple sans IA':''} ${s.demo?'<span class="badge">Exemple</span>':''}</p></div><div class="row"><button class="btn" type="button" data-act="printSet">Imprimer</button><button class="btn ghost" type="button" data-act="copySet">Copier le texte</button><button class="btn danger" type="button" data-act="delSet">Supprimer</button></div></div>
  <div class="cards">${s.fiches.map((f,i)=>`<article class="bris" style="--c:${esc(c)}"><header><h3>${esc(f.titre)}</h3><span>${i+1}/${n}</span></header><div class="bd">
  ${f.essentiel.length?`<h4>L’essentiel</h4><ul>${f.essentiel.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
  ${f.vocabulaire.length?`<h4>Vocabulaire</h4><dl>${f.vocabulaire.map(v=>`<dt>${esc(v.mot)}</dt><dd>${esc(v.def)}</dd>`).join('')}</dl>`:''}
  ${f.retenir?`<h4>À retenir</h4><p><mark>${esc(f.retenir)}</mark></p>`:''}
  ${f.quiz.length?`<h4>Teste-toi (touche la question)</h4>${f.quiz.map(x=>`<details class="q"><summary>${esc(x.q)}</summary><p>${esc(x.r)}</p></details>`).join('')}`:''}
  </div></article>`).join('')}</div>`;
}
/* printing: the viewer blocks window.print, so we build a print-ready page and download it (it opens the print dialog by itself);
   inside the installed desktop app, the app's own print works directly */
const slug=t=>String(t||'fiches').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-zA-Z0-9]+/g,'-').replace(/^-|-$/g,'').toLowerCase().slice(0,40)||'fiches';
function printHtml(s){
  const c=sub(s.subj),k=textFont(),col=/^#[0-9a-f]{6}$/i.test(c.color)?c.color:'#ffe14d';
  const fam=FONTS[k].g||'Nunito:wght@400;700;800';
  const card=(f,i)=>`<section class="card"><header><span>${esc(f.titre)}</span><span>${i+1}/${s.fiches.length}</span></header><div class="bd">
${f.essentiel.length?`<h4>L’essentiel</h4><ul>${f.essentiel.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
${f.vocabulaire.length?`<h4>Vocabulaire</h4><ul class="voc">${f.vocabulaire.map(v=>`<li><b>${esc(v.mot)}</b> : ${esc(v.def)}</li>`).join('')}</ul>`:''}
${f.retenir?`<h4>À retenir</h4><p><mark>${esc(f.retenir)}</mark></p>`:''}
${f.quiz.length?`<h4>Teste-toi</h4><ol>${f.quiz.map(q=>`<li>${esc(q.q)}</li>`).join('')}</ol><p class="rep"><b>Réponses :</b> ${f.quiz.map((q,j)=>`${j+1}. ${esc(q.r)}`).join(' · ')}</p>`:''}
</div></section>`;
  return`<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(s.titre)} – fiches de révision</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${fam}&display=swap">
<style>${k==='minecraft'?`@font-face{font-family:Monocraft;src:url(${new URL('fonts/monocraft.woff2',document.baseURI).href});size-adjust:84%}`:''}@page{size:A4;margin:12mm}*{box-sizing:border-box}body{margin:0 auto;max-width:190mm;padding:8mm 0;color:#16205a;font:14px/1.5 ${fontStack(k)};-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1{font-size:24px;margin:0}.meta{color:#566089;font-size:12.5px;margin:2px 0 12px}.tip{background:#fff7c2;border:1px dashed #d9b800;border-radius:8px;padding:8px 12px;font-size:13px}
.card{border:1.5px solid #c9d6ee;border-radius:8px;overflow:hidden;margin:0 0 8mm;break-inside:avoid;page-break-inside:avoid}
.card header{background:${col};padding:8px 14px;display:flex;justify-content:space-between;gap:10px;font-weight:800;font-size:16px}
.bd{padding:4px 14px 10px;line-height:24px;background-image:linear-gradient(transparent 23px,#dbe7f7 23px);background-size:100% 24px}
h4{margin:2px 0 0;color:#e03131;font-size:12.5px}ul,ol{margin:0;padding-left:20px}p{margin:0}mark{background:${col}aa;color:inherit;font-weight:700;padding:0 2px}
.rep{font-size:12px;color:#566089;border-top:1px dashed #c9d6ee;margin-top:4px}@media print{.tip{display:none}body{padding:0}}</style></head>
<body><p class="tip">La fenêtre d’impression s’ouvre toute seule. Pour garder un PDF, choisis « Enregistrer au format PDF » comme imprimante.</p>
<h1>${esc(s.titre)}</h1><p class="meta">${esc(c.name)} · ${esc(s.niv||'')} · ${s.fiches.length} fiches · Mon Carnet</p>
${s.fiches.map(card).join('')}
</body></html>`;
}
async function printSet(s){
  if(desk&&desk.window&&desk.window.print){
    if(cur!==s.id){cur=s.id;renderFiches()}
    document.body.classList.add('printing');
    try{await desk.window.print()}catch(e){toast('L’impression n’a pas pu démarrer.')}
    document.body.classList.remove('printing');return;
  }
  const f=document.createElement('iframe'),u=URL.createObjectURL(new Blob([printHtml(s)],{type:'text/html'}));
  f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';f.title='Impression';
  f.onload=()=>setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(e){toast('L’impression n’a pas pu démarrer.')}setTimeout(()=>{f.remove();URL.revokeObjectURL(u)},60000)},700);
  f.src=u;document.body.append(f);
}
function setText(s){return s.titre+'\n\n'+s.fiches.map((f,i)=>`FICHE ${i+1} : ${f.titre}\n`+(f.essentiel.length?'L’essentiel :\n'+f.essentiel.map(x=>'- '+x).join('\n')+'\n':'')+(f.vocabulaire.length?'Vocabulaire :\n'+f.vocabulaire.map(v=>'- '+v.mot+' : '+v.def).join('\n')+'\n':'')+(f.retenir?'À retenir : '+f.retenir+'\n':'')+(f.quiz.length?'Teste-toi :\n'+f.quiz.map(x=>'- '+x.q+' → '+x.r).join('\n')+'\n':'')).join('\n')}
const str=v=>String(v??'').trim().slice(0,700);
function clean(o){return{titre:str(o?.titre)||'Mes fiches',fiches:arr(o?.fiches).slice(0,10).map(f=>({titre:str(f?.titre)||'Fiche',essentiel:arr(f?.essentiel).map(str).filter(Boolean).slice(0,8),vocabulaire:arr(f?.vocabulaire).map(v=>({mot:str(v?.mot),def:str(v?.def)})).filter(v=>v.mot&&v.def).slice(0,6),retenir:str(f?.retenir),quiz:arr(f?.quiz).map(x=>({q:str(x?.q),r:str(x?.r)})).filter(x=>x.q&&x.r).slice(0,5)})).filter(f=>f.essentiel.length||f.vocabulaire.length)}}
function parseJSON(t){t=String(t||'');const i=t.indexOf('{'),j=t.lastIndexOf('}');if(i<0||j<i)throw{code:'parse'};return JSON.parse(t.slice(i,j+1))}
function prompt(text,mat,niv,nb,hasImg){
  return`Tu es un professeur de collège en France. Transforme ce cours en fiches de révision pour un élève de ${niv}, en ${mat}.
Fais ${nb==='auto'?'entre 2 et 6 fiches, selon la longueur du cours':nb+' fiches'} ; chaque fiche couvre une partie du cours, dans l’ordre.
Écris en français, avec des phrases courtes et simples. N’invente rien qui ne soit pas dans le cours : tu peux seulement reformuler et résumer.
Pour chaque fiche : un titre court, "essentiel" (3 à 6 points clés), "vocabulaire" (0 à 4 mots importants avec leur définition), "retenir" (une seule phrase à retenir), "quiz" (2 ou 3 questions avec une réponse courte).
Réponds UNIQUEMENT avec du JSON valide, sans texte autour, de cette forme :
{"titre":"titre du chapitre","fiches":[{"titre":"...","essentiel":["..."],"vocabulaire":[{"mot":"...","def":"..."}],"retenir":"...","quiz":[{"q":"...","r":"..."}]}]}
${hasImg?'Le cours est sur la photo jointe.'+(text?' Voici aussi du texte du cours :':''):'Voici le cours :'}
${text?'"""\n'+text.slice(0,30000)+'\n"""':''}`;
}
function simple(text,nb){
  const lines=text.split(/\n+/).map(l=>l.trim()).filter(Boolean);
  const head=l=>l.length<60&&!l.includes(':')&&!/[.!?;,]$/.test(l)&&l.split(' ').length<=8;
  let secs=[],curS=null;
  for(const l of lines){if(head(l)&&lines.length>2){curS={t:l.replace(/^(#+|[IVX]+[.)\-]|\d+[.)\-]|[A-Ha-h][.)\-])\s*/,''),b:[]};secs.push(curS)}else{if(!curS){curS={t:'',b:[]};secs.push(curS)}curS.b.push(l)}}
  secs=secs.filter(s=>s.b.length);
  const sents=t=>(t.match(/[^.!?]+[.!?]*/g)||[]).map(x=>x.trim()).filter(x=>x.length>3);
  const want=nb==='auto'?Math.max(1,Math.min(6,Math.round(text.split(/\s+/).length/140))):+nb;
  if(secs.length<2){const all=sents(lines.join(' '));const k=Math.max(1,Math.min(want,Math.ceil(all.length/2)));const per=Math.ceil(all.length/k);secs=[];for(let i=0;i<k;i++){const b=all.slice(i*per,i*per+per);if(b.length)secs.push({t:'',b})}}
  const fiches=secs.slice(0,10).map((s,i)=>{
    const voc=[],quiz=[],txt=[];
    for(const l of s.b){const m=/^[-•*]?\s*([^:]{2,40}?)\s*:\s*(.{6,})$/.exec(l);if(m&&voc.length<4)voc.push({mot:m[1],def:m[2]});else txt.push(l)}
    const ss=txt.flatMap(sents);
    voc.forEach(v=>quiz.push({q:'Que veut dire « '+v.mot+' » ?',r:v.def}));
    for(const x of ss){if(quiz.length>=3)break;const y=/\b(1[0-9]{3}|20[0-9]{2})\b/.exec(x);if(y)quiz.push({q:'Complète : '+x.replace(y[1],'____'),r:y[1]})}
    return{titre:s.t||('Partie '+(i+1)),essentiel:ss.slice(0,5).map(x=>x.length>220?x.slice(0,217)+'…':x),vocabulaire:voc,retenir:ss.slice().sort((a,b)=>/\d{4}/.test(b)-/\d{4}/.test(a))[0]||'',quiz};
  }).filter(f=>f.essentiel.length||f.vocabulaire.length);
  return{titre:secs[0]?.t||lines[0].slice(0,60)||'Mon cours',fiches};
}
function addSet(set,mode){
  if(!set.fiches.length){gMsg('Le cours est trop court pour faire des fiches.',true);return}
  const o={id:uid(),ts:Date.now(),date:addD(0),subj:$('#gMat').value,niv:$('#gNiv').value,mode,titre:set.titre,fiches:set.fiches};
  F.unshift(o);cur=o.id;saveF(o);renderFiches();renderQuizCard();
  gMsg(o.fiches.length+' fiches créées. Elles sont juste en dessous.');
  toast('Tes '+o.fiches.length+' fiches sont prêtes. Tu veux les imprimer ?',()=>printSet(o),'Imprimer');
  $('#setView').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
}
function gMsg(t,bad){const e=$('#gMsg');e.textContent=t;e.className=bad?'err':'muted'}
function modeTxt(){$('#gMode').textContent='Le cours est découpé automatiquement : idées importantes, définitions et dates.'}
async function generate(){
  if(busy)return;
  const text=$('#cours').value.trim(),nb=$('#gNb').value;
  if(!text&&!img){gMsg('Colle ton cours d’abord.',true);return}
  if(!sample){addSet(simple(text,nb),'simple');return}
  busy=true;const b=$('#gBtn');b.disabled=true;b.innerHTML='<span class="spin"></span>Création de tes fiches…';gMsg('Ça prend en général moins d’une minute.');
  try{
    const opts={modelTier:'default'};
    if(img){let lim=null;try{lim=await sample.limits()}catch(e){}if(!lim||!lim.images)throw{code:'no_images'};opts.images=[img]}
    const res=await sample(prompt(text,sub($('#gMat').value).name,$('#gNiv').value,nb,!!img),opts);
    addSet(clean(parseJSON(res.text)),'ia');
  }catch(e){
    const c=e&&e.code;
    if(c==='not_granted'){sample=null;modeTxt();if(text){addSet(simple(text,nb),'simple')}else gMsg('Claude n’est pas disponible ici. Colle le texte du cours à la place de la photo.',true)}
    else if(c==='rate_limited')gMsg('Trop de demandes d’un coup. Attends une minute puis réessaie.',true);
    else if(c==='no_images')gMsg('Les photos ne sont pas acceptées ici. Colle plutôt le texte du cours.',true);
    else gMsg('Les fiches n’ont pas pu être créées. Réessaie dans un instant.',true);
  }finally{busy=false;b.disabled=false;b.textContent='Créer mes fiches'}
}

/* ---------- Réglages ---------- */
function renderReglages(){
  for(const [id,k] of [['meName','name'],['meCls','cls'],['meSchool','school']]){const e=$('#'+id);if(document.activeElement!==e)e.value=S.me[k]}
  $('#sjl').innerHTML=S.subjects.map(s=>{const n=S.edt.filter(c=>c.subj===s.id).length+S.notes.filter(c=>c.subj===s.id).length+S.devoirs.filter(c=>c.subj===s.id).length;return`<li><button class="sw" type="button" style="--c:${esc(s.color)}" data-act="sjColor" data-id="${esc(s.id)}" aria-label="Changer la couleur de ${esc(s.name)}"></button><input id="sj-${esc(s.id)}" data-sj="${esc(s.id)}" value="${esc(s.name)}" maxlength="30" aria-label="Nom de la matière"><button class="ed" type="button" data-act="sjDel" data-id="${esc(s.id)}" title="${n} éléments">Supprimer</button></li>`}).join('')||'<li class="muted">Aucune matière.</li>';
  $('#rOn').checked=S.prefs.rappels;$('#rAv').value=String(S.prefs.avance);
  $('#icsBox').hidden=!dl;$('#extBtn').hidden=!dl;
  loadFonts(Object.keys(FONTS));applyFont();
  applyTheme();renderDesk();syncTxt();
}

/* ================= extras: covers, stickers, points, agenda, quiz, tools ================= */
/* ---------- pixel stickers (10 x 10, drawn here) ---------- */
const PXC={k:'var(--pk)',r:'#e8413c',w:'#ffffff',y:'#ffd43b',o:'#ff9a3c',b:'#4dabf7',c:'#7fe3ef',p:'#f783ac',v:'#9775fa',n:'#8a5a34',s:'#c3cad6',g:'#40c057'};
const STK={
  etoile:['Étoile','....kk....|...kyyk...|...kyyk...|kkkkyykkkk|kyyyyyyyyk|.kyyyyyyk.|..kyyyyk..|.kyyyyyyk.|.kyykkyyk.|.kkk..kkk.'],
  coeur:['Cœur','..........|.kkk..kkk.|krrrkkrrrk|krwrrrrrrk|krrrrrrrrk|.krrrrrrk.|..krrrrk..|...krrk...|....kk....|..........'],
  diamant:['Diamant','..........|..kkkkkk..|.kccwccck.|kccwcccbbk|kcccccbbbk|.kcccbbbk.|..kccbbk..|...kcbk...|....kk....|..........'],
  epee:['Épée','.......kkk|......kwsk|.....kwsk.|....kwsk..|kk.kwsk...|knkwsk....|.knkk.....|.kknk.....|knk.kk....|kk........'],
  fusee:['Fusée','....kk....|...krrk...|..kwwwwk..|..kwbbwk..|..kwbbwk..|..kwwwwk..|.krwwwwrk.|.krkwwkrk.|..k.oo.k..|....yy....'],
  chat:['Chat','kk......kk|kok....kok|kookkkkook|kooooooook|kokooookok|kooooooook|koooppoook|kooooooook|.kooooook.|..kkkkkk..'],
  fantome:['Fantôme','...kkkk...|..kwwwwk..|.kwwwwwwk.|.kwkwwkwk.|.kwkwwkwk.|.kwwwwwwk.|.kwwppwwk.|.kwwwwwwk.|.kwkwwkwk.|..k.kk.k..'],
  couronne:['Couronne','..........|kk..kk..kk|kykkyykkyk|kyykyykyyk|kyyyyyyyyk|kyryyyyryk|kyyyyyyyyk|kkkkkkkkkk|..........|..........'],
  manette:['Manette','..........|..........|.kkkkkkkk.|kvvvvvvvvk|kvkvvvvrvk|kkkkvvyvvk|kvkvvvvvvk|kvvvkkvvvk|kvvk..kvvk|.kk....kk.'],
  eclair:['Éclair','.....kkkk.|....kyyk..|...kyyk...|..kyyk....|.kyyyykk..|.kkkyyk...|...kyk....|..kyk.....|..kk......|..........'],
  potion:['Potion','...kkkk...|...knnk...|...kwwk...|..kwwwwk..|.kwwwwwwk.|kvvvvvvvvk|kvvwvvvvvk|kvvvvwvvvk|.kvvvvvvk.|..kkkkkk..']
};
function px(id){
  const d=STK[id];if(!d)return'';let o='';
  d[1].split('|').forEach((row,y)=>{for(let x=0;x<10;){const c=row[x];let n=1;while(x+n<10&&row[x+n]===c)n++;if(PXC[c])o+=`<rect x="${x}" y="${y}" width="${n}" height="1" style="fill:${PXC[c]}"/>`;x+=n}});
  return`<svg class="px" viewBox="0 0 10 10" aria-hidden="true">${o}</svg>`;
}
const COVS=[['','Bleu','linear-gradient(135deg,#1f3fbf,#152f9c)'],['blocs','Blocs','linear-gradient(#5d9c3a 34%,#79553a 34%)'],['galaxie','Galaxie','linear-gradient(135deg,#3b2a8c,#140d3d)'],['ocean','Océan','linear-gradient(135deg,#0b7285,#08506b)'],['foret','Forêt','linear-gradient(135deg,#2b6b3f,#174a2a)'],['sakura','Sakura','linear-gradient(135deg,#c2366f,#8e2358)'],['soleil','Coucher de soleil','linear-gradient(135deg,#d9480f,#8c2766)'],['bonbon','Bonbon','linear-gradient(135deg,#7a35c9,#c2357f)'],['manga','Manga','radial-gradient(circle,#777 1.6px,#1d1d22 2px) 0 0/9px 9px'],['lave','Lave','linear-gradient(135deg,#a61e1e,#3d0909)']];
function applyCov(){
  const c=COVS.some(x=>x[0]===S.prefs.cov)?S.prefs.cov:'';
  if(c)document.documentElement.dataset.cov=c;else delete document.documentElement.dataset.cov;
  drawSnow();
  const st=STK[S.me.stk]?S.me.stk:'',ls=$('#labS');if(ls.dataset.s!==st){ls.dataset.s=st;ls.innerHTML=px(st)}
}
function renderLooks(){
  $('#neige').checked=S.prefs.neige!==false;
  $('#covs').innerHTML=COVS.map(([k,n,bg])=>`<button type="button" data-cov="${k}" aria-pressed="${(S.prefs.cov||'')===k}"><i style="background:${bg}"></i><span>${n}</span></button>`).join('');
  $('#stks').innerHTML=`<button type="button" data-stk="" aria-pressed="${!S.me.stk}" title="Aucun" aria-label="Aucun autocollant"></button>`+Object.entries(STK).map(([k,[n]])=>`<button type="button" data-stk="${k}" aria-pressed="${S.me.stk===k}" title="${n}" aria-label="Autocollant ${n}">${px(k)}</button>`).join('');
  $('#meZone').value=S.me.zone||'';
}

/* ---------- points, levels, badges (earned by working, never by the marks themselves) ---------- */
const gm=()=>S.game||(S.game=normGame());
const LV=['Débutant','Apprenti','Élève motivé','Explorateur','Stratège','Champion','Expert','Maître','Génie','Légende'];
const LVS=['etoile','coeur','eclair','fusee','epee','potion','manette','chat','diamant','couronne'];
function level(xp){let n=1,need=60,r=xp;while(r>=need){r-=need;n++;need+=30}return{n,r,need,t:LV[Math.min(n,LV.length)-1],k:LVS[Math.min(n,LVS.length)-1]}}
/* days in a row: week-ends and holidays never break it */
const schoolDay=s=>{const d=(pd(s).getDay()+6)%7;return d<5&&!holOn(s)};
function streak(){const set=new Set(gm().days);let n=0;const d=day0();for(let i=0;i<120;i++){const s=ymd(d);if(set.has(s))n++;else if(i>0&&schoolDay(s))break;d.setDate(d.getDate()-1)}return n}
const BADGES=[
  ['premier','coeur','Bienvenue','Ouvrir Mon Carnet',()=>true],
  ['hw1','etoile','Premier devoir','Cocher 1 devoir fait',()=>gm().hw>=1],
  ['hw10','eclair','Efficace','10 devoirs faits',()=>gm().hw>=10],
  ['hw50','epee','Guerrier des devoirs','50 devoirs faits',()=>gm().hw>=50],
  ['qz1','fantome','Curieux','Finir 1 quiz',()=>gm().qz>=1],
  ['qz10','chat','Cerveau','Finir 10 quiz',()=>gm().qz>=10],
  ['pf','couronne','Sans faute','Un quiz 100 % juste',()=>gm().pf>=1],
  ['fo1','potion','Concentré','1 séance de concentration',()=>gm().fo>=1],
  ['fo120','fusee','Décollage','2 heures de concentration',()=>gm().fo>=120],
  ['tb20','manette','Calcul rapide','20 bonnes réponses aux tables',()=>gm().tb>=20],
  ['st5','eclair','Régulier','5 jours de suite',()=>streak()>=5],
  ['st20','diamant','Inarrêtable','20 jours de suite',()=>streak()>=20],
  ['lv5','epee','Stratège','Atteindre le niveau 5',()=>level(gm().xp).n>=5],
  ['lv10','diamant','Légende','Atteindre le niveau 10',()=>level(gm().xp).n>=10],
  ['zero','couronne','Zéro retard','5 devoirs faits et aucun en retard',()=>gm().hw>=5&&!S.devoirs.some(h=>!h.done&&diffDays(h.due)<0)]
];
function confetti(n){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const C=['#ffe14d','#ff8fb1','#7ee0a1','#7cc7ff','#ffb066','#c3a6ff'];
  for(let i=0;i<n;i++){const e=document.createElement('i');e.className='cf';e.style.cssText=`left:${Math.random()*100}vw;background:${C[i%6]};--x:${Math.round(Math.random()*160-80)}px;--r:${Math.round(Math.random()*900)}deg;--d:${(1.4+Math.random()*1.4).toFixed(2)}s`;document.body.append(e);setTimeout(()=>e.remove(),3000)}
}
function addXP(n){
  const g=gm(),a=level(g.xp).n;g.xp+=n;const l=level(g.xp);saveMain();
  if(l.n>a){confetti(70);setTimeout(()=>toast('Niveau '+l.n+' : '+l.t+' !'),900)}
  checkBadges();if(view==='accueil')renderHello();
}
function checkBadges(quiet){
  const g=gm();let won=null;
  for(const [id,,n,,ok] of BADGES)if(!g.bad.includes(id)&&ok()){g.bad.push(id);won=n}
  if(won){saveMain();if(!quiet){confetti(40);setTimeout(()=>toast('Badge gagné : '+won,()=>{location.hash='recompenses'},'Voir'),1500)}}
}
function hwDone(h){const g=gm();if(g.hwx.includes(h.id))return false;g.hwx.push(h.id);if(g.hwx.length>400)g.hwx.shift();g.hw++;confetti(26);addXP(10);return true}
function newDay(){const g=gm(),t=ymd(new Date());if(g.days.includes(t))return;g.days.push(t);if(g.days.length>150)g.days.shift();g.xp+=5;saveMain();checkBadges(true)}

/* ---------- school holidays 2026-2027 (service-public.gouv.fr, arrêté du 22 octobre 2025) ---------- */
const COMMON=[['Vacances de la Toussaint','2026-10-17','2026-11-02'],['Vacances de Noël','2026-12-19','2027-01-04'],['Grandes vacances','2027-07-03','2027-09-01']];
const ZONES={A:[['Vacances d’hiver','2027-02-13','2027-03-01'],['Vacances de printemps','2027-04-10','2027-04-26']],B:[['Vacances d’hiver','2027-02-20','2027-03-08'],['Vacances de printemps','2027-04-17','2027-05-03']],C:[['Vacances d’hiver','2027-02-06','2027-02-22'],['Vacances de printemps','2027-04-03','2027-04-19']]};
const DAYSOFF={'2026-11-11':'11 novembre','2027-03-29':'Lundi de Pâques','2027-05-06':'Ascension','2027-05-07':'Pont de l’Ascension','2027-05-17':'Lundi de Pentecôte'};
const hols=()=>COMMON.concat(ZONES[S.me.zone]||[]).sort((a,b)=>a[1].localeCompare(b[1]));
const holOn=s=>{const h=hols().find(x=>s>=x[1]&&s<x[2]);return h?h[0]:DAYSOFF[s]||''};
const BREVET=['2027-06-24','2027-06-25','2027-06-28'];
const is3e=()=>/^\s*3|trois/i.test(S.me.cls||edSt.classe||'');

/* ---------- home: greeting + tiles ---------- */
const TIPS=['Relis ton cours le soir même : tu retiens beaucoup mieux.','Commence par le devoir le plus difficile, quand tu es en forme.','25 minutes sans téléphone, puis 5 minutes de pause. Ça marche !','Explique ta leçon à voix haute, comme si tu étais le prof.','Se tester marche mieux que relire. Essaie un quiz !','Prépare ton sac le soir : tu dors plus longtemps le matin.','Une bonne nuit avant un contrôle vaut une heure de révision.','Écris les mots difficiles à la main, trois fois.','Découpe un gros devoir en petits morceaux.','Pose une question en classe : d’autres se la posent aussi.','Révise un peu chaque jour plutôt que tout la veille.','Bois de l’eau : ton cerveau en a besoin pour se concentrer.','Range ton bureau avant de commencer.','Une mauvaise note, c’est juste ce qu’il te reste à apprendre.'];
function nextClass(){
  const now=new Date(),td=(now.getDay()+6)%7,nm=now.getHours()*60+now.getMinutes(),today=ymd(now);
  if(td<5&&!holOn(today))for(const c of dayItems(td)){const a=mins(c.start),b=mins(c.end);if(nm>=a&&nm<b)return['En ce moment',sub(c.subj),`Fin dans ${b-nm} min`];if(nm<a)return['Prochain cours',sub(c.subj),a-nm<60?`Dans ${a-nm} min${c.room?' · '+c.room:''}`:`À ${c.start}${c.room?' · '+c.room:''}`]}
  for(let k=1;k<=30;k++){const s=addD(k),d=(pd(s).getDay()+6)%7;if(d<5&&!holOn(s)){const c=dayItems(d)[0];if(c)return[k===1?'Demain':k<7?'':'Reprise',sub(c.subj),(k===1?'':pd(s).toLocaleDateString('fr-FR',k<7?{weekday:'long'}:{weekday:'long',day:'numeric',month:'long'})+' ')+'à '+c.start]}}
  return null;
}
const inDays=n=>n===0?'aujourd’hui':n===1?'demain':'dans '+n+' jours';
function renderHello(){
  renderBag();
  const now=new Date(),h=now.getHours(),g=gm(),l=level(g.xp),t=ymd(now);
  $('#hlT').textContent=(h<5||h>=18?'Bonsoir':h<12?'Bonjour':'Bon après-midi')+(S.me.name.trim()?' '+S.me.name.trim():'')+' !';
  $('#hlS').textContent=TIPS[Math.floor(day0()/864e5)%TIPS.length];
  $('#lvl').innerHTML=`${px(l.k)}<div><b>Niveau ${l.n} · ${l.t}</b><div class="xpb"><i style="width:${Math.round(l.r/l.need*100)}%"></i></div><span>${l.r} / ${l.need} points</span></div>`;
  const tile=(href,c,a,b,d)=>`<a class="tile" href="#${href}" style="--c:${esc(c)}"><span>${esc(a)}</span><b>${esc(b)}</b><span>${esc(d)}</span></a>`;
  const nc=nextClass(),todo=S.devoirs.filter(x=>!x.done),soon=todo.filter(x=>diffDays(x.due)<=1),late=todo.filter(x=>diffDays(x.due)<0).length;
  const now_=hols().find(x=>t>=x[1]&&t<x[2]),nx=hols().find(x=>x[1]>t),st=streak(),bj=diffDays(BREVET[0]);
  const zoneMiss=!S.me.zone&&nx&&nx[1]>='2027-01-05';
  $('#tiles').innerHTML=[
    nc?tile('edt',nc[1].color,nc[0]||'Prochain cours',nc[1].name,nc[2]):tile('edt','#7cc7ff','Emploi du temps','Vide','Ajoute tes cours'),
    tile('devoirs',late?'#ff7a7a':'#7ee0a1','Devoirs',soon.length?soon.length+' à faire':'Tout est fait',late?late+' en retard':soon.length?'d’ici demain':todo.length?todo.length+' plus tard':'Profite !'),
    now_?tile('agenda','#ffe14d',now_[0],'En vacances !','Reprise '+inDays(diffDays(now_[2]))):zoneMiss?tile('reglages','#ffe14d','Vacances','Choisis ta zone','dans Réglages'):nx?tile('agenda','#ffe14d',nx[0],inDays(diffDays(nx[1])).replace(/^./,x=>x.toUpperCase()),pd(nx[1]).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})):tile('agenda','#ffe14d','Agenda','Voir le mois',''),
    is3e()&&bj>0?tile('outils','#c3a6ff','Brevet','Dans '+bj+' jours','Calcule ta note'):tile('recompenses','#ffb066','Ta série',st+(st>1?' jours':' jour'),st>=3?'Continue comme ça !':'Reviens demain')
  ].join('');
}

/* ---------- school bag for the next school day ---------- */
function bagDay(){
  const now=new Date(),nm=now.getHours()*60+now.getMinutes();
  for(let k=0;k<=30;k++){
    const s=addD(k),d=(pd(s).getDay()+6)%7;if(d>4||holOn(s))continue;
    const c=dayItems(d);if(!c.length||(k===0&&nm>=mins(c[0].start)))continue;
    return{s,k,subj:[...new Set(c.map(x=>x.subj))]};
  }
  return null;
}
function renderBag(){
  const b=bagDay(),box=$('#bagCard');box.hidden=!b||b.k>7;if(box.hidden)return;
  if(!S.bag||S.bag.d!==b.s)S.bag={d:b.s,ok:[],x:false};
  const ok=b.subj.filter(x=>S.bag.ok.includes(x)).length;
  $('#bagT').textContent='Mon sac '+(b.k===0?'pour aujourd’hui':b.k===1?'pour demain':'pour '+pd(b.s).toLocaleDateString('fr-FR',{weekday:'long'}));
  $('#bagN').textContent=ok===b.subj.length?'Prêt !':ok+' sur '+b.subj.length;
  $('#bag').innerHTML=b.subj.map(x=>`<button type="button" data-bag="${esc(x)}" aria-pressed="${S.bag.ok.includes(x)}" style="--c:${esc(sub(x).color)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l5 5L19 7"/></svg>${esc(sub(x).name)}</button>`).join('');
}
$('#bag').addEventListener('click',e=>{
  const t=e.target.closest('[data-bag]'),b=bagDay();if(!t||!b)return;
  const x=t.dataset.bag;renderBag();const i=S.bag.ok.indexOf(x);if(i<0)S.bag.ok.push(x);else S.bag.ok.splice(i,1);
  const full=b.subj.every(y=>S.bag.ok.includes(y));
  if(full&&!S.bag.x){S.bag.x=true;confetti(26);addXP(5);toast('Sac prêt ! Tu gagnes 5 points.')}else saveMain();
  renderBag();const n=$$('#bag button').find(y=>y.dataset.bag===x);if(n)n.focus();
});

/* ---------- winter: snow on the cover ---------- */
function drawSnow(){
  const m=new Date().getMonth(),on=S.prefs.neige!==false&&(m===11||m<=1),c=$('#snow');
  c.hidden=!on;if(!on){c.textContent='';return}
  if(c.childElementCount)return;
  for(let i=0;i<26;i++){const e=document.createElement('i'),z=(2+Math.random()*4).toFixed(1);e.style.cssText=`left:${(Math.random()*100).toFixed(1)}%;width:${z}px;height:${z}px;--d:${(7+Math.random()*8).toFixed(1)}s;--w:-${(Math.random()*15).toFixed(1)}s;--x:${Math.round(Math.random()*50-25)}px;opacity:${(.35+Math.random()*.5).toFixed(2)}`;c.append(e)}
}
$('#neige').addEventListener('change',e=>{S.prefs.neige=e.target.checked;saveMain();drawSnow()});

/* ---------- agenda ---------- */
let calM=(()=>{const d=day0();d.setDate(1);return d})(),calSel='';
const isCtl=h=>/contr[oô]le|[ée]val|interro|\bds\b|\bdst\b|brevet|examen/i.test(h.text||'');
const evs=()=>S.ev||(S.ev=[]);
function renderCal(){
  const t=ymd(new Date());if(!calSel)calSel=t;
  $('#calT').textContent=calM.toLocaleDateString('fr-FR',{month:'long',year:'numeric'});
  const d=new Date(calM);d.setDate(1-((d.getDay()+6)%7));let html=['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'].map(x=>`<div class="dw">${x}</div>`).join('');
  for(let i=0;i<42;i++){
    if(i===35&&d.getMonth()!==calM.getMonth())break;
    const s=ymd(d),hw=S.devoirs.filter(h=>h.due===s),ev=evs().filter(x=>x.date===s),ho=holOn(s),br=BREVET.includes(s)&&is3e();
    const it=(br?['<i class="ctl" style="--c:#c3a6ff">Brevet</i>']:[]).concat(ev.map(x=>`<i style="--c:#ffe14d">${esc(x.t)}</i>`),hw.map(h=>`<i class="${isCtl(h)?'ctl ':''}${h.done?'dn':''}" style="--c:${esc(sub(h.subj).color)}">${esc(sub(h.subj).name)}</i>`));
    html+=`<button type="button" class="cd${d.getMonth()!==calM.getMonth()?' out':''}${ho?' hol':''}${s===t?' today':''}" data-date="${s}" aria-pressed="${s===calSel}" aria-label="${esc(d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})+(ho?', '+ho:'')+(it.length?', '+it.length+' à noter':''))}"><b>${d.getDate()}</b>${it.slice(0,3).join('')}${it.length>3?`<i style="--c:transparent">+${it.length-3}</i>`:''}</button>`;
    d.setDate(d.getDate()+1);
  }
  $('#cal').innerHTML=html;
  const sd=pd(calSel),dw=(sd.getDay()+6)%7,ho=holOn(calSel),hw=S.devoirs.filter(h=>h.due===calSel),ev=evs().filter(x=>x.date===calSel),cl=dw<5&&!ho?dayItems(dw):[];
  $('#calD').innerHTML=`<h2>${esc(sd.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}).replace(/^./,x=>x.toUpperCase()))}</h2>
  <p class="muted">${ho?esc(ho):cl.length?`${cl.length} cours, de ${esc(cl[0].start)} à ${esc(cl.at(-1).end)}`:'Pas cours'}${BREVET.includes(calSel)&&is3e()?' · Épreuve écrite du brevet':''}</p>
  ${hw.map(hwRow).join('')}${ev.map(x=>`<div class="evr"><b>${esc(x.t)}</b><button class="ed" type="button" data-evdel="${esc(x.id)}">Supprimer</button></div>`).join('')}
  ${hw.length||ev.length?'':'<p class="empty">Rien de prévu ce jour-là.</p>'}
  <form class="form" id="fEv" style="margin-top:14px"><label class="f">Ajouter un événement<input id="evT" type="text" maxlength="60" placeholder="ex. Anniversaire de Tom"></label><div class="row"><button class="btn" type="submit">Ajouter</button><button class="btn ghost" type="button" data-hwon="${calSel}">Ajouter un devoir</button></div></form>`;
}

/* ---------- quiz: questions come from the revision sheets ---------- */
let qz=null;
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function questions(id){
  const sets=F.filter(s=>!id||s.id===id),voc=[],out=[];
  for(const s of sets)for(const f of s.fiches){for(const v of f.vocabulaire||[])voc.push(v);for(const x of f.quiz||[])out.push({q:x.q,r:x.r})}
  const words=[...new Set(voc.map(v=>v.mot))];
  for(const v of voc)out.push(words.length>=4?{q:'Quel mot correspond à : « '+v.def+' » ?',r:v.mot,o:shuffle([v.mot,...shuffle(words.filter(w=>w!==v.mot)).slice(0,3)])}:{q:'Que veut dire « '+v.mot+' » ?',r:v.def});
  const seen=new Set();return shuffle(out.filter(x=>x.q&&x.r&&!seen.has(x.q)&&seen.add(x.q))).slice(0,12);
}
function renderQuizCard(){
  const cs=S.devoirs.filter(x=>!x.done&&isCtl(x)&&diffDays(x.due)>=0).sort((a,b)=>a.due.localeCompare(b.due)).slice(0,5);
  $('#ctls').innerHTML=cs.length?cs.map(x=>`<li>${chip(x.subj)}<span>${esc(x.text)}</span><span class="due">${esc(inDays(diffDays(x.due)))}</span></li>`).join(''):'<li style="display:block" class="muted">Aucun contrôle prévu.</li>';
  const el=$('#qSel'),v=el.value;el.innerHTML='<option value="">Toutes mes fiches</option>'+F.map(s=>`<option value="${esc(s.id)}">${esc(s.titre)}</option>`).join('');if(F.some(s=>s.id===v))el.value=v;
  const n=questions('').length;$('#qInfo').textContent=n?'Réponds à des questions tirées de tes fiches et gagne des points.':'Crée d’abord des fiches : les questions viendront d’elles.';$('#qGo').disabled=!n;
}
function startQuiz(id){const l=questions(id);if(!l.length){toast('Pas encore de question dans ces fiches.');return}qz={l,i:0,ok:0,show:false,pick:null,id,total:l.length};renderQz()}
function renderQz(){
  const x=qz.l[qz.i];
  if(!x){
    const pc=Math.round(qz.ok/qz.total*100),g=gm(),pts=qz.ok*2+3;
    modal(`<div class="qz qz-end">${px(pc===100?'couronne':pc>=60?'etoile':'coeur')}<h2>${pc===100?'Sans faute, bravo !':pc>=60?'Bien joué !':'Continue, ça vient !'}</h2><b class="n">${qz.ok}/${qz.total}</b><p class="muted">+${pts} points. ${pc<100?'Refais le quiz pour faire mieux.':''}</p><div class="row c"><button class="btn" type="button" id="qzRe">Recommencer</button><button class="btn ghost" type="button" id="mNo">Fermer</button></div></div>`,()=>{$('#mNo').onclick=closeModal;$('#qzRe').onclick=()=>startQuiz(qz.id)},'wide');
    g.qz++;g.qok+=qz.ok;if(pc===100&&qz.total>=5)g.pf++;if(pc>=80)confetti(60);addXP(pts);return;
  }
  modal(`<div class="qz"><div class="qz-top"><span>Question ${qz.i+1} sur ${qz.total}</span><span>${qz.ok} bonne${qz.ok>1?'s':''} réponse${qz.ok>1?'s':''}</span></div><div class="xpb"><i style="width:${qz.i/qz.total*100}%"></i></div><p class="qz-q">${esc(x.q)}</p>
  ${x.o?`<div class="qz-o">${x.o.map((o,i)=>`<button type="button" data-o="${i}" ${qz.pick!=null?'disabled':''} class="${qz.pick!=null?(o===x.r?'good':qz.pick===i?'bad':''):''}">${esc(o)}</button>`).join('')}</div>${qz.pick!=null?'<div class="row c"><button class="btn" type="button" id="qzNext">Suivant</button></div>':''}`
  :qz.show?`<div class="qz-r">${esc(x.r)}</div><div class="row c"><button class="btn" type="button" id="qzOk">Je le savais</button><button class="btn ghost" type="button" id="qzKo">À revoir</button></div>`:'<div class="row c"><button class="btn" type="button" id="qzShow">Voir la réponse</button></div>'}
  </div><div class="row"><button class="btn ghost" type="button" id="mNo">Arrêter</button></div>`,()=>{
    const next=ok=>{if(ok)qz.ok++;qz.i++;qz.show=false;qz.pick=null;renderQz()},on=(id,f)=>{const b=$(id);if(b)b.onclick=f};
    on('#mNo',closeModal);on('#qzShow',()=>{qz.show=true;renderQz()});on('#qzOk',()=>next(true));on('#qzKo',()=>next(false));on('#qzNext',()=>next(x.o[qz.pick]===x.r));
    $$('#modal [data-o]').forEach(b=>b.onclick=()=>{qz.pick=+b.dataset.o;renderQz()});
    const f=$('#qzNext')||$('#qzShow')||$('#qzOk')||$('#modal [data-o]');if(f)f.focus();
  },'wide');
}

/* ---------- tools: focus timer, brevet, times tables, notepad ---------- */
const pm={min:25,left:1500,end:0,run:false,brk:false};
const mmss=s=>pad(Math.floor(s/60))+':'+pad(s%60);
function beep(){try{const a=new (window.AudioContext||window.webkitAudioContext)();[0,.22,.44].forEach((t,i)=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=[660,784,988][i];g.gain.setValueAtTime(.16,a.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+t+.4);o.connect(g).connect(a.destination);o.start(a.currentTime+t);o.stop(a.currentTime+t+.45)})}catch(e){}}
function drawPomo(){
  const tot=(pm.brk?5:pm.min)*60;$('#pmT').textContent=mmss(pm.left);$('#pmS').textContent=pm.brk?'Pause':pm.run?'Concentre-toi':'Prêt ?';
  $('#pmRing').style.strokeDashoffset=String(339.3*(1-pm.left/tot));$('#pomo').classList.toggle('brk',pm.brk);
  $('#pmGo').textContent=pm.run?'Pause':pm.left<tot?'Reprendre':'Démarrer';
  $$('#pmSeg button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.min===pm.min)));
  const g=gm();$('#pmInfo').textContent=g.fo?`Tu t’es concentré ${g.fo>=60?Math.floor(g.fo/60)+' h '+(g.fo%60?g.fo%60+' min ':''):g.fo+' min '}en tout.`:'Pose ton téléphone, choisis une durée et démarre.';
  document.title=pm.run?mmss(pm.left)+' · Mon Carnet':'Mon Carnet';
}
function tickPomo(){
  if(!pm.run)return;pm.left=Math.max(0,Math.round((pm.end-Date.now())/1000));
  if(!pm.left){
    pm.run=false;beep();
    if(pm.brk){pm.brk=false;pm.left=pm.min*60;toast('La pause est finie. On s’y remet ?')}
    else{const p=Math.round(pm.min*.6);gm().fo+=pm.min;pm.brk=true;pm.left=300;confetti(40);addXP(p);toast('Bravo, '+pm.min+' minutes de concentration ! +'+p+' points. Prends 5 minutes de pause.')}
  }
  drawPomo();
}
setInterval(tickPomo,500);
const BRV=[['cc','Contrôle continu (moyenne de l’année)',0],['fr','Français',2],['ma','Maths',2],['hg','Histoire-géo',1.5],['em','EMC',.5],['sc','Sciences',2],['or','Oral',2]];
function drawBrevet(){
  const b=S.brv||{},val=k=>typeof b[k]==='number'&&b[k]>=0&&b[k]<=20?b[k]:null;let a=0,c=0;for(const [k,,w] of BRV)if(w&&val(k)!=null){a+=val(k)*w;c+=w}
  const cc=val('cc'),ex=c?a/c:null,r=$('#brR');
  if(cc==null&&ex==null){r.innerHTML='<p class="muted">Remplis les cases : ta note finale s’affiche ici.</p>';return}
  if(ex==null||cc==null){
    if(cc!=null){const need=m=>(m-.4*cc)/.6,txt=m=>need(m)<=0?'déjà gagné':need(m)>20?'impossible':fmt(need(m),1)+'/20';r.innerHTML=`<p class="muted">Avec ${fmt(cc)} de contrôle continu, il te faut aux épreuves :</p><p style="margin-top:8px"><b style="font-size:26px">${txt(10)}</b>pour avoir le brevet</p><p class="muted" style="margin-top:8px">Assez bien : ${txt(12)} · Bien : ${txt(14)} · Très bien : ${txt(16)}</p>`}
    else r.innerHTML='<p class="muted">Ajoute ta moyenne de contrôle continu.</p>';
    return;
  }
  const n=.4*cc+.6*ex,m=n>=18?'Très bien, félicitations du jury':n>=16?'Mention très bien':n>=14?'Mention bien':n>=12?'Mention assez bien':n>=10?'Brevet obtenu':'Pas encore le brevet';
  r.innerHTML=`<b>${fmt(n,2)}/20</b><p style="font-weight:800">${m}</p><p class="muted">Contrôle continu ${fmt(cc)} (40 %) et épreuves ${fmt(ex,2)} (60 %)${c<10?'. Il manque des épreuves.':''}</p>`;
}
const tb={run:false,end:0,n:0,a:0,b:0};
function newTable(){tb.a=2+Math.floor(Math.random()*9);tb.b=2+Math.floor(Math.random()*9);$('#tbQ').textContent=tb.a+' × '+tb.b;$('#tbA').value=''}
function tickTable(){
  if(!tb.run)return;const s=Math.max(0,Math.ceil((tb.end-Date.now())/1000));$('#tbS').textContent=s+' s · '+tb.n+' juste'+(tb.n>1?'s':'');
  if(!s){tb.run=false;const g=gm(),rec=tb.n>g.tb;if(rec)g.tb=tb.n;$('#tbQ').textContent=tb.n+' bonne'+(tb.n>1?'s':'')+' réponse'+(tb.n>1?'s':'');$('#tbGo').hidden=false;$('#tbF').hidden=true;$('#tbS').textContent=rec?'Nouveau record !':'Ton record : '+g.tb;if(rec&&tb.n)confetti(40);if(tb.n)addXP(Math.min(15,tb.n))}
}
setInterval(tickTable,250);
function renderTools(){
  drawPomo();drawBrevet();
  for(const [k] of BRV){const e=$('#br_'+k);if(document.activeElement!==e)e.value=S.brv&&typeof S.brv[k]==='number'?S.brv[k]:''}
  const me=$('#memo');if(document.activeElement!==me)me.value=S.memo||'';
  if(!tb.run&&!$('#tbS').textContent)$('#tbS').textContent=gm().tb?'Ton record : '+gm().tb:'45 secondes, le plus de bonnes réponses possible.';
}

/* ---------- rewards ---------- */
function renderRewards(){
  const g=gm(),l=level(g.xp),set=new Set(g.days),mon=day0();mon.setDate(mon.getDate()-(mon.getDay()+6)%7);const st=streak();
  let wk='';for(let i=0;i<7;i++){const d=new Date(mon);d.setDate(mon.getDate()+i);wk+=`<i class="${set.has(ymd(d))?'on':''}">${'LMMJVSD'[i]}</i>`}
  $('#rwMe').innerHTML=`${px(l.k)}<h2>Niveau ${l.n}</h2><b>${l.t}</b><div class="xpb"><i style="width:${Math.round(l.r/l.need*100)}%"></i></div><p class="muted">Encore ${l.need-l.r} points pour le niveau ${l.n+1}</p><div class="wk">${wk}</div><p class="muted">${st} jour${st>1?'s':''} de suite. Les week-ends et les vacances ne cassent pas ta série.</p>`;
  $('#bads').innerHTML=BADGES.map(([id,k,n,d])=>`<div class="bad ${g.bad.includes(id)?'':'no'}">${px(k)}<b>${n}</b><span>${d}</span></div>`).join('');
  $('#badN').textContent=g.bad.length+' sur '+BADGES.length;
}

/* ---------- how the average moves over time (one series: no legend, the title names it) ---------- */
let evoPts=[];
function renderEvo(){
  const p=selPer(),ns=S.notes.filter(n=>inPer(n,p)&&n.coef>0).sort((a,b)=>a.date.localeCompare(b.date)),dates=[...new Set(ns.map(n=>n.date))],box=$('#evoBox');
  evoPts=dates.map(d=>{const by={};for(const n of ns)if(n.date<=d){const o=by[n.subj]||(by[n.subj]=[0,0]);o[0]+=n.value/n.max*20*n.coef;o[1]+=n.coef}const v=Object.values(by).map(o=>o[0]/o[1]);return{d,v:v.reduce((t,x)=>t+x,0)/v.length}});
  box.hidden=evoPts.length<3;if(box.hidden)return;
  const el=$('#evo'),W=el.clientWidth||600,H=el.clientHeight||230,L=30,R=52,T=16,B=26,vs=evoPts.map(x=>x.v);
  let lo=Math.max(0,Math.floor(Math.min(...vs)-1)),hi=Math.min(20,Math.ceil(Math.max(...vs)+1));if(hi-lo<4){lo=Math.max(0,hi-4);hi=Math.min(20,lo+4)}if((hi-lo)%2){if(hi<20)hi++;else lo--}
  const t0=+pd(dates[0]),t1=+pd(dates.at(-1)),X=d=>L+(+pd(d)-t0)/Math.max(1,t1-t0)*(W-L-R),Y=v=>T+(hi-v)/(hi-lo)*(H-T-B);
  evoPts.forEach(q=>{q.x=X(q.d);q.y=Y(q.v)});
  const mid=Math.round((lo+hi)/2),last=evoPts.at(-1),first=evoPts[0];
  $('#evoT').textContent=last.v>first.v+.2?'Ta moyenne monte':last.v<first.v-.2?'Ta moyenne baisse':'Ta moyenne est stable';
  el.querySelector('svg').innerHTML=[lo,mid,hi].map(v=>`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${L-8}" y="${Y(v)+4}" text-anchor="end">${v}</text>`).join('')
    +`<path d="${evoPts.map((q,i)=>(i?'L':'M')+q.x.toFixed(1)+' '+q.y.toFixed(1)).join('')}" style="fill:none;stroke:var(--btn);stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round"/>`
    +`<circle cx="${last.x}" cy="${last.y}" r="5" style="fill:var(--btn);stroke:var(--paper);stroke-width:2"/><text x="${last.x+10}" y="${last.y+5}" style="fill:var(--ink);font-size:15px">${fmt(last.v,1)}</text>`
    +`<text x="${L}" y="${H-6}">${esc(short(dates[0]))}</text><text x="${W-R}" y="${H-6}" text-anchor="end">${esc(short(dates.at(-1)))}</text><line id="evoX" y1="${T}" y2="${H-B}" style="stroke:var(--soft);stroke-dasharray:3 3" visibility="hidden"/><circle id="evoC" r="5" style="fill:var(--btn);stroke:var(--paper);stroke-width:2" visibility="hidden"/>`;
  el.querySelector('svg').setAttribute('aria-label',`Moyenne : ${fmt(first.v,1)} le ${short(dates[0])}, ${fmt(last.v,1)} le ${short(dates.at(-1))}`);
}
{
  const el=$('#evo'),hide=()=>{$('#evoTip').hidden=true;for(const i of ['#evoX','#evoC']){const e=$(i);if(e)e.setAttribute('visibility','hidden')}};
  el.addEventListener('pointermove',e=>{
    if(!evoPts.length)return;const x=e.clientX-el.getBoundingClientRect().left,q=evoPts.reduce((a,b)=>Math.abs(b.x-x)<Math.abs(a.x-x)?b:a),tip=$('#evoTip');
    tip.hidden=false;tip.textContent=fmt(q.v,2)+' · '+short(q.d);tip.style.left=Math.max(52,Math.min(el.clientWidth-52,q.x))+'px';tip.style.top=q.y+'px';
    $('#evoX').setAttribute('x1',q.x);$('#evoX').setAttribute('x2',q.x);$('#evoC').setAttribute('cx',q.x);$('#evoC').setAttribute('cy',q.y);for(const i of ['#evoX','#evoC'])$(i).setAttribute('visibility','visible');
  });
  el.addEventListener('pointerleave',hide);
  window.addEventListener('resize',()=>{if(view==='notes')renderEvo()});
}

/* ---------- events of the extras ---------- */
$('#covs').addEventListener('click',e=>{const b=e.target.closest('[data-cov]');if(!b)return;S.prefs.cov=b.dataset.cov;saveMain();applyCov();renderLooks()});
$('#stks').addEventListener('click',e=>{const b=e.target.closest('[data-stk]');if(!b)return;S.me.stk=b.dataset.stk;saveMain();applyCov();renderLooks()});
$('#meZone').addEventListener('change',e=>{S.me.zone=e.target.value;saveMain();toast(S.me.zone?'Vacances de la zone '+S.me.zone+' ajoutées à ton agenda.':'Zone effacée.')});
$('#v-agenda').addEventListener('click',e=>{
  const c=e.target.closest('[data-cal]'),d=e.target.closest('[data-date]'),x=e.target.closest('[data-evdel]'),w=e.target.closest('[data-hwon]');
  if(c){const k=+c.dataset.cal;if(k)calM.setMonth(calM.getMonth()+k);else{calM=day0();calM.setDate(1);calSel=ymd(new Date())}renderCal()}
  else if(d){calSel=d.dataset.date;renderCal()}
  else if(x){const l=evs(),i=l.findIndex(y=>y.id===x.dataset.evdel);if(i>=0){const [it]=l.splice(i,1);saveMain();renderCal();toast('Événement supprimé.',()=>{l.splice(i,0,it);saveMain();renderCal()})}}
  else if(w){const day=w.dataset.hwon;location.hash='devoirs';setTimeout(()=>{setEdit('devoirs',null);$('#hDue').value=day;$('#hText').focus()},60)}
});
$('#v-agenda').addEventListener('submit',e=>{e.preventDefault();const t=$('#evT').value.trim();if(!t)return;evs().push({id:uid(),date:calSel,t:t.slice(0,60)});saveMain();renderCal();toast('Ajouté à ton agenda.')});
$('#qGo').addEventListener('click',()=>startQuiz($('#qSel').value));
$('#pmGo').addEventListener('click',()=>{if(pm.run){pm.left=Math.max(1,Math.round((pm.end-Date.now())/1000));pm.run=false}else{pm.end=Date.now()+pm.left*1000;pm.run=true}drawPomo()});
$('#pmRe').addEventListener('click',()=>{pm.run=false;pm.brk=false;pm.left=pm.min*60;drawPomo()});
$('#pmSeg').addEventListener('click',e=>{const b=e.target.closest('[data-min]');if(!b)return;pm.min=+b.dataset.min;pm.run=false;pm.brk=false;pm.left=pm.min*60;drawPomo()});
$('#fBr').addEventListener('input',e=>{const k=(e.target.id||'').slice(3);if(!BRV.some(x=>x[0]===k))return;const v=num(e.target.value);S.brv=S.brv||{};if(isFinite(v)&&v>=0&&v<=20)S.brv[k]=v;else delete S.brv[k];saveMain();drawBrevet()});
$('#fBr').addEventListener('submit',e=>e.preventDefault());
$('#brMoy').addEventListener('click',()=>{const a=avgs('Y').g;if(a==null){toast('Ajoute d’abord tes notes.');return}S.brv=S.brv||{};S.brv.cc=Math.round(a*100)/100;saveMain();renderTools();toast('Ta moyenne de l’année : '+fmt(a,2)+'.')});
$('#tbGo').addEventListener('click',()=>{tb.run=true;tb.n=0;tb.end=Date.now()+45000;$('#tbGo').hidden=true;$('#tbF').hidden=false;newTable();$('#tbA').focus()});
$('#tbF').addEventListener('submit',e=>{e.preventDefault();if(!tb.run)return;const i=$('#tbA');if(i.value==='')return;if(+i.value===tb.a*tb.b){tb.n++;newTable()}else{toast(tb.a+' × '+tb.b+' = '+tb.a*tb.b);newTable()}i.focus()});
$('#memo').addEventListener('input',e=>{S.memo=e.target.value.slice(0,8000);saveMain()});

/* ---------- router ---------- */
const VIEWS=['accueil','edt','notes','devoirs','agenda','messages','fiches','outils','recompenses','reglages'];
let view='accueil';
function renderView(){renderHeader();({accueil:renderHome,edt:renderEdt,notes:renderNotes,devoirs:renderHw,messages:()=>{renderMsgs();loadMsgs(msgBox)},fiches:()=>{renderQuizCard();renderFiches()},agenda:renderCal,outils:renderTools,recompenses:renderRewards,reglages:()=>{renderReglages();renderLooks()}})[view]()}
function route(){const h=location.hash.slice(1);view=VIEWS.includes(h)?h:'accueil';$$('.view').forEach(s=>s.hidden=s.id!=='v-'+view);$$('.tabs a').forEach(a=>a.dataset.v===view?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));const on=$('.tabs a[aria-current]'),bar=$('.tabs');if(on&&bar.scrollWidth>bar.clientWidth)bar.scrollLeft=on.offsetLeft-bar.clientWidth/2+on.offsetWidth/2;renderView()}
function wipe(keepSubjects,silent){
  for(const f of F)if(fcol)saveF(f,true);
  const subj=keepSubjects?S.subjects:SUBJ.map(([id,name,color])=>({id,name,color}));
  S={v:1,demo:false,me:keepSubjects?S.me:{name:'',cls:'',school:''},prefs:S.prefs,ed:keepSubjects?S.ed:{linked:false,edt:false,last:0},subjects:subj,edt:[],notes:[],devoirs:[]};F=[];cur=null;
  lsSet(LF,F);saveMain();fillSelects();Object.keys(editing).forEach(k=>setEdit(k,null));if(!silent)route();
}

/* ---------- events ---------- */
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-edit],[data-act],[data-day]');if(!t)return;
  if(t.dataset.day!=null){selDay=+t.dataset.day;renderEdt();return}
  if(t.dataset.edit){closeModal();const [k,id]=t.dataset.edit.split(':');if(view!==k&&k!=='edt')location.hash=k;setEdit(k,id);const f={edt:'#fEdt',notes:'#fNote',devoirs:'#fHw'}[k];setTimeout(()=>$(f).scrollIntoView({block:'nearest'}),30);return}
  const a=t.dataset.act,id=t.dataset.id;
  if(a==='clearDemo')ask('Effacer tous les exemples (cours, notes, devoirs, fiches) ? Tes matières sont gardées.','Effacer',()=>{wipe(true);toast('C’est tout propre ! Ajoute tes cours.')});
  if(a==='keepDemo'){S.demo=false;saveMain();renderView()}
  if(a==='importEd')openImport();
  if(a==='remindOk'){lsSet('carnet-remind',ymd(new Date()));renderHeader()}
  if(a==='ics'&&dl)saveIcs();
  if(a==='extZip'&&dl)saveExt();
  if(a==='edMain'){if(edSt.connected)edSync(true);else if(edSt.connecting)toast('Connexion à École Directe en cours…');else if(extV>=EXT_MIN)edLogin();else{location.hash='reglages';toast(extHere?'Installe la nouvelle version de l’extension.':'Sur ordinateur, installe l’extension pour te connecter à École Directe.')}}
  if(a==='edLogin')edLogin();
  if(a==='msgCompose'){if(edSt.connected)rpc('openEd',{page:'compose'});else toast('Connecte-toi d’abord à École Directe.')}
  if(a==='msgReply')rpc('openEd',{page:'inbox'});
  if(a==='msgRefresh'){if(edSt.connected)loadMsgs(msgBox,true);else toast('Connecte-toi d’abord à École Directe.')}
  if(a==='msgCopy'&&msgOpen&&msgOpen.data)copy((msgOpen.data.subject||'')+'\n\n'+msgOpen.data.text);
  if(a==='edSync')edSync(true);
  if(a==='edOutNow'){
    postExt({type:'mon-carnet-logout',v:2});edSt={connected:false};renderExt();if(view==='messages')renderMsgs();
    toast('Tu es déconnecté d’École Directe.',ref?null:()=>ask('Effacer aussi tes notes, devoirs, cours et fiches de cet appareil ? On ne pourra pas revenir en arrière.','Tout effacer',()=>{wipe(false);toast('Tout est effacé.')}),'Effacer mes données');
  }
  if(a==='edLogout'){
    const out=clear=>{closeModal();postExt({type:'mon-carnet-logout',v:2});edSt={connected:false};if(clear)wipe(false);renderExt();toast(clear?'Tu es déconnecté et tes données sont effacées d’ici.':'Tu es déconnecté d’École Directe.')};
    modal(`<h2>Se déconnecter</h2><p>${ref?'Tes notes restent gardées dans ton compte Claude. Sur un ordinateur partagé, déconnecte-toi aussi de Claude.':'Sur un ordinateur du collège ou partagé, efface aussi tes données : sinon, la personne suivante pourra voir tes notes.'}</p><div class="row">${ref?'':'<button class="btn danger" type="button" id="loAll">Me déconnecter et tout effacer ici</button>'}<button class="btn" type="button" id="loOnly">Me déconnecter seulement</button><button class="btn ghost" type="button" id="mNo">Annuler</button></div>`,()=>{if(!ref)$('#loAll').onclick=()=>out(true);$('#loOnly').onclick=()=>out(false);$('#mNo').onclick=closeModal});
  }
  if(a==='deskAsk')desk.permissions.request(['notifications']).then(()=>{renderDesk();deskNotify('ouverture')}).catch(()=>toast('Les notifications ne sont pas disponibles.'));
  if(a==='deskManage')desk.permissions.manage().then(renderDesk).catch(()=>{});
  if(a==='deskInstall')desk.install.request().then(r=>{if(r==='installed')toast('Installation lancée ! Ouvre ensuite l’appli depuis ton ordi.');renderDesk()}).catch(()=>{});
  if(a==='deskOpen')desk.install.open().catch(()=>{});
  if(a==='open'){cur=id;renderFiches()}
  if(a==='copySet'){const s=F.find(x=>x.id===cur);if(s)copy(setText(s))}
  if(a==='printSet'){const s=F.find(x=>x.id===cur);if(s)printSet(s)}
  if(a==='delSet'){const s=F.find(x=>x.id===cur);if(!s)return;ask('Supprimer « '+s.titre+' » ?','Supprimer',()=>{const i=F.indexOf(s);F.splice(i,1);saveF(s,true);renderFiches();toast('Fiches supprimées',()=>{F.splice(i,0,s);cur=s.id;saveF(s);renderFiches()})})}
  if(a==='sjColor'){const s=S.subjects.find(x=>x.id===id);if(s){s.color=PAL[(PAL.indexOf(s.color)+1)%PAL.length];saveMain();renderReglages()}}
  if(a==='sjDel'){const s=S.subjects.find(x=>x.id===id);if(!s)return;ask('Supprimer '+s.name+' avec ses cours, ses notes et ses devoirs ?','Supprimer',()=>{S.subjects=S.subjects.filter(x=>x.id!==id);for(const k of ['edt','notes','devoirs'])S[k]=S[k].filter(x=>x.subj!==id);saveMain();fillSelects();renderReglages();toast(s.name+' supprimée')})}
  if(a==='copyData')copy(JSON.stringify({main:S,fiches:F}));
  if(a==='wipe')ask('Tout effacer : cours, notes, devoirs, fiches et prénom ? On ne pourra pas revenir en arrière.','Tout effacer',()=>{wipe(false);toast('Tout est effacé.')});
  if(a==='import'){try{const o=JSON.parse($('#impTxt').value);const m=norm(o.main);if(!m)throw 0;ask('Remplacer tes données par celles que tu as collées ?','Remplacer',()=>{for(const f of F)saveF(f,true);S=m;S.demo=false;F=normF(o.fiches)||[];saveMain();lsSet(LF,F);for(const f of F)saveF(f);$('#impTxt').value='';fillSelects();route();toast('Données importées !')})}catch(err){toast('Ces données ne sont pas valides.')}}
});
$('#label').onclick=()=>{location.hash='reglages'};
$('#bell').onclick=openBell;
$('#themeBtn').onclick=()=>{setMode(isDark()?'light':'dark');toast(mode==='dark'?'Mode sombre activé':'Mode clair activé')};
$('#themeSeg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setMode(b.dataset.mode)});
$('#msgList').addEventListener('click',e=>{const b=e.target.closest('[data-msg]');if(b)openMsg(b.dataset.msg)});
$('#msgSeg').addEventListener('click',e=>{const b=e.target.closest('[data-box]');if(!b)return;msgBox=b.dataset.box;msgOpen=null;renderMsgs();loadMsgs(msgBox)});
$('#perSeg').addEventListener('click',e=>{const b=e.target.closest('button[data-per]');if(!b)return;S.prefs.per=b.dataset.per;saveMain();if(!editing.notes)FORMS.notes.reset();renderNotes()});
$('#fGoal').addEventListener('input',renderGoal);$('#fGoal').addEventListener('change',renderGoal);$('#fGoal').addEventListener('submit',e=>e.preventDefault());
$('#fontList').addEventListener('click',e=>{const b=e.target.closest('button[data-font]');if(!b)return;const k=b.dataset.font;if(fontFor==='nfont'){S.prefs.nfont=k;S.prefs.nset=true}else{S.prefs.font=k;S.prefs.nfont='';S.prefs.nset=false}saveMain();applyFont();toast((fontFor==='nfont'?'Notes, moyennes et prénom : ':'Tout : ')+FONTS[k].n)});
$('#fontSeg').addEventListener('click',e=>{const b=e.target.closest('button[data-ft]');if(!b)return;fontFor=b.dataset.ft;applyFont()});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.dataset.hw){const h=S.devoirs.find(x=>x.id===t.dataset.hw);if(h){h.done=t.checked;saveMain();setTimeout(renderView,250);if(h.done)toast(hwDone(h)?'Bien joué ! +10 points':'Bien joué !',()=>{h.done=false;saveMain();renderView()})}}
  if(t.dataset.sj){const s=S.subjects.find(x=>x.id===t.dataset.sj);const v=t.value.trim();if(s&&v){s.name=v;saveMain();fillSelects()}else if(s)t.value=s.name}
  if(t.id==='gNiv')t.dataset.touched='1';
  if(t.id==='nPer')t.dataset.touched='1';
  if(t.id==='nDate'&&!editing.notes&&!$('#nPer').dataset.touched&&!$('#nPer').value.startsWith('BB')&&t.value)$('#nPer').value=perFromDate(t.value);
  if(t.id==='rOn'){S.prefs.rappels=t.checked;saveMain();renderHeader()}
  if(t.id==='rAv'){S.prefs.avance=+t.value;saveMain();renderHeader()}
  if(t.id==='eDay'&&!editing.edt)FORMS.edt.reset();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#modal').hidden)closeModal()});
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
for(const [k,fid] of [['edt','#fEdt'],['notes','#fNote'],['devoirs','#fHw']]){
  const p=FORMS[k].p;
  $(fid).addEventListener('submit',e=>{e.preventDefault();submitForm(k)});
  $('#'+p+'Cancel').onclick=()=>setEdit(k,null);
  $('#'+p+'Del').onclick=()=>editing[k]&&delItem(k,editing[k]);
}
$('#fMe').addEventListener('submit',e=>e.preventDefault());
$('#fMe').addEventListener('input',e=>{const k={meName:'name',meCls:'cls',meSchool:'school'}[e.target.id];if(k){S.me[k]=e.target.value;renderHeader();saveMain();if(k==='cls')fillSelects()}});
$('#fSj').addEventListener('submit',e=>{e.preventDefault();const v=$('#sjNew').value.trim();if(!v)return;S.subjects.push({id:'s'+uid(),name:v,color:PAL[S.subjects.length%PAL.length]});$('#sjNew').value='';saveMain();fillSelects();renderReglages();toast(v+' ajoutée')});
$('#fGen').addEventListener('submit',e=>{e.preventDefault();generate()});
$('#gClear').onclick=()=>{$('#cours').value='';img=null;$('#thumb').hidden=true;$('#gFile').value='';gMsg('')};
$('#gFile').addEventListener('change',e=>{
  const f=e.target.files&&e.target.files[0];if(!f)return;
  if(/^text\/|\.txt$/i.test(f.type||f.name)){const r=new FileReader();r.onload=()=>{$('#cours').value=String(r.result).slice(0,40000);gMsg('Texte chargé.')};r.readAsText(f);return}
  if(f.size>8e6){gMsg('Cette photo est trop lourde (8 Mo maximum).',true);return}
  img=f;const th=$('#thumb');th.hidden=false;th.innerHTML=`<img alt="Photo du cours" src="${URL.createObjectURL(f)}"><span>${esc(f.name)}</span><button class="ed" type="button" id="rmImg">Retirer</button>`;
  $('#rmImg').onclick=()=>{img=null;th.hidden=true;$('#gFile').value=''};
});
window.addEventListener('hashchange',route);
setInterval(()=>{if(view==='accueil'&&!document.hidden)renderHome();renderHeader();if(new Date().getHours()>=18)deskNotify('soir')},60000);

/* ---------- start ---------- */
function start(d){
  if(d&&typeof d.cours==='string')$('#cours').value=d.cours;
  newDay();applyTheme();fillSelects();Object.keys(editing).forEach(k=>setEdit(k,null));syncTxt();route();renderExt();
  connect();
  modeTxt();sampleReady=true;helloExt();
}
start({});
}

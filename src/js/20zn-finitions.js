/* ================= FINITIONS =================
   - Les habitants qui vivent loin de la vallée (Grandes Terres, Landes, Citadelle des Nuées) ne vont plus déjeuner
     dans la Grande Salle ni boire à l'auberge du village (enrobage de npcSched).
   - Messages : au plus deux bulles à la fois (hors messages du MJ) ; les autres attendent leur tour (SAYQ), pour ne
     pas cacher le milieu de l'écran sur un téléphone couché. Une même phrase n'est pas mise deux fois en attente. */
{const _n=npcSched;npcSched=function(n){const r=_n.apply(this,arguments);if(r==='salle'||r==='auberge'){const L=LOCBY[n.d.home];if(L&&(L.sky||regionOf(L.x)!=='vallee'))return null;}return r;};}
const SAYQ=[];let SAYQ_T=0;
{const _s=say;say=function(t,type){const f=$('#feed');if(started&&type!=='gm'&&f&&f.children.length>=2){if(SAYQ.length<6&&!SAYQ.some(q=>q[0]===t))SAYQ.push([t,type,performance.now()]);return;}return _s.apply(this,arguments);};
 const _w=world4Tick;world4Tick=function(dt){SAYQ_T-=dt;if(SAYQ.length&&SAYQ_T<=0){const f=$('#feed');if(!f||f.children.length<2){SAYQ_T=0.7;let q=SAYQ.shift();while(q&&performance.now()-q[2]>12000)q=SAYQ.shift(); /* trop vieux : plus d’actualité */if(q)_s(q[0],q[1]);}}return _w.apply(this,arguments);};}
/* écran titre : une petite barre montre le chargement des personnages et des objets 3D (le jeu se lance quand même avant) */
(function(){const ov=document.querySelector('#start .ov'),nm=$('#name');if(!ov||!nm)return;const box=document.createElement('div');box.id='charge';
 box.style.cssText='margin:4px auto 10px;width:min(320px,80%);font-size:12px;color:var(--mute);text-align:center;transition:opacity .8s';
 box.innerHTML='<div id="charge-t">⏳ Chargement du monde…</div><div style="height:4px;border-radius:3px;background:rgba(255,255,255,.12);margin-top:5px;overflow:hidden"><i id="charge-b" style="display:block;height:100%;width:8%;background:var(--gold);transition:width .4s"></i></div>';
 ov.insertBefore(box,nm);
 const tick=()=>{const p=(MDL.ready||MDL.failed?1:0)+(typeof O3!=='undefined'&&O3.ready?1:0);$('#charge-b').style.width=Math.max(8,p*50)+'%';
  if(p>=2){$('#charge-t').textContent='✓ Le monde est prêt';setTimeout(()=>{box.style.opacity=0;},1500);return;}
  $('#charge-t').textContent='⏳ Chargement du monde… '+(MDL.ready||MDL.failed?'personnages ✓':'personnages')+' · '+(typeof O3!=='undefined'&&O3.ready?'objets ✓':'objets');setTimeout(tick,300);};
 setTimeout(tick,200);})();

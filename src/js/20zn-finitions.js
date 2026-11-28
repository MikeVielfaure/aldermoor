/* ================= FINITIONS =================
   - Les habitants qui vivent loin de la vallée (Grandes Terres, Landes, Citadelle des Nuées) ne vont plus déjeuner
     dans la Grande Salle ni boire à l'auberge du village (enrobage de npcSched).
   - Messages : au plus deux bulles à la fois (hors messages du MJ) ; les autres attendent leur tour (SAYQ), pour ne
     pas cacher le milieu de l'écran sur un téléphone couché. Une même phrase n'est pas mise deux fois en attente. */
{const _n=npcSched;npcSched=function(n){const r=_n.apply(this,arguments);if(r==='salle'||r==='auberge'){const L=LOCBY[n.d.home];if(L&&(L.sky||regionOf(L.x)!=='vallee'))return null;}return r;};}
const SAYQ=[];let SAYQ_T=0;
{const _s=say;say=function(t,type){const f=$('#feed');if(started&&type!=='gm'&&f&&f.children.length>=2){if(SAYQ.length<6&&!SAYQ.some(q=>q[0]===t))SAYQ.push([t,type]);return;}return _s.apply(this,arguments);};
 const _w=world4Tick;world4Tick=function(dt){SAYQ_T-=dt;if(SAYQ.length&&SAYQ_T<=0){const f=$('#feed');if(!f||f.children.length<2){SAYQ_T=0.7;const q=SAYQ.shift();_s(q[0],q[1]);}}return _w.apply(this,arguments);};}

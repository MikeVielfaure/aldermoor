/* ================= LE FIL ROUGE : « La Chronique du Sceau » =================
   Six chapitres qui relient la vallée, la Citadelle des Nuées, les Grandes Terres, les Ruines d'Haldaran, la Sombrité et
   les Landes. Ce sont des quêtes comme celles des histoires (CQUETES, puce « 📜 » chez le donneur, « apres » pour la
   suite) : on les suit quand on veut, le reste du monde reste libre. Chaque chapitre finit en allant parler au donneur du
   suivant. Répliques propres au fil rouge quand une étape « parler » est validée (SCEAU_PAROLES, enrobage de checkTalk).
   Ennemis d'histoire pendant les étapes « vaincre » (HIST_ENN, 20zm), dont Vorgath pour le dernier chapitre.
   Fin : titre « Gardien du Sceau » (S.titre) et une relique (S.relics). */
const SCEAU=[
 {id:'sceau-1',titre:'Chronique I · Les éléments s’affolent',donneur:'archimage',actif:true,
  description:'Depuis quelques jours, la magie d’Aldermoor déraille : des feux follets s’enflamment sans raison, le lac gèle par plaques, les braseros s’allument seuls. L’Archimage veut comprendre.',
  etapes:[{type:'aller',lieu:'lac',texte:'Observer le Lac des Murmures, qui gèle par plaques'},
   {type:'vaincre',creature:'follet',nombre:3,lieu:'foret',texte:'Calmer les feux follets déchaînés de la Forêt de Sombrebois'},
   {type:'parler',pnj:'cassius',texte:'Demander à Cassius, l’astronome, ce que disent les étoiles'},
   {type:'parler',pnj:'archimage',texte:'Rapporter les paroles de Cassius à l’Archimage'}],
  recompense:{xp:150,or:80}},
 {id:'sceau-2',titre:'Chronique II · La tempête des Nuées',donneur:'celestine',actif:true,apres:'sceau-1',
  description:'Du haut de la Citadelle des Nuées, Célestine a vu une ombre de cendre grandir au-dessus des Grandes Terres, vers les montagnes de Brisefer.',
  etapes:[{type:'lancer',lieu:'cieux',element:'vent',texte:'Faire chanter le vent sur la Citadelle pour lire le ciel'},
   {type:'aller',lieu:'terres_halte',texte:'Descendre vers les Grandes Terres, à la Halte de l’Aube'},
   {type:'parler',pnj:'maelle',texte:'Demander à Maëlle ce qu’ont vu les voyageurs'},
   {type:'parler',pnj:'gregor',texte:'Rejoindre Grégor aux Mines de Brisefer'}],
  recompense:{xp:220,or:120}},
 {id:'sceau-3',titre:'Chronique III · Le réveil sous Brisefer',donneur:'gregor',actif:true,apres:'sceau-2',
  description:'Au fond de la mine, une fissure laisse passer une chaleur de forge… et des démons. Grégor a vu briller dans la roche un morceau de métal gravé de runes.',
  etapes:[{type:'vaincre',creature:'démon',nombre:4,lieu:'terres_mines',texte:'Repousser les démons qui sortent de la fissure'},
   {type:'ramasser',lieu:'terres_mines',objet:'un fragment de sceau brûlé',texte:'Ramasser le fragment de sceau près de la fissure'},
   {type:'parler',pnj:'haldaran',texte:'Montrer le fragment au fantôme du roi Haldaran (Ruines d’Haldaran)'}],
  recompense:{xp:300,or:160,cristal:2}},
 {id:'sceau-4',titre:'Chronique IV · Le secret d’Haldaran',donneur:'haldaran',actif:true,apres:'sceau-3',
  description:'La couronne d’Haldaran n’était pas un simple bijou : elle scellait Vorgath, un démon des cendres, sous la montagne. Quand la garde l’a volée, le sceau s’est fissuré.',
  etapes:[{type:'vaincre',creature:'spectre',nombre:4,lieu:'terres_ruines',texte:'Repousser les spectres qui gardent encore le secret'},
   {type:'lancer',lieu:'terres_ruines',element:'lumiere',texte:'Éclairer les ruines pour lire les runes du sceau (sort de Lumière)'},
   {type:'parler',pnj:'morgane',texte:'Porter le secret à Dame Morgane (Académie de la Sombrité)'}],
  recompense:{xp:380,or:200,essence:2}},
 {id:'sceau-5',titre:'Chronique V · Reforger le Sceau',donneur:'morgane',actif:true,apres:'sceau-4',
  description:'Pour reforger le sceau, Dame Morgane a besoin d’une braise du Nid de la Vouivre et d’un éclat de givre éternel, puis d’un sort d’Arcane au cœur de son manoir.',
  etapes:[{type:'ramasser',lieu:'landes_nid',objet:'une braise du Nid de la Vouivre',texte:'Prendre une braise au Nid de la Vouivre (Landes, très dangereux)'},
   {type:'ramasser',lieu:'terres_pics',objet:'un éclat de givre éternel',texte:'Trouver un éclat de givre éternel (Pics de Givre-Haut, très dangereux)'},
   {type:'lancer',lieu:'terres_sombrite',element:'arcane',texte:'Reforger le sceau au manoir de la Sombrité (sort d’Arcane)'},
   {type:'parler',pnj:'archimage',texte:'Rapporter le Sceau reforgé à l’Archimage'}],
  recompense:{xp:450,or:250,cristal:3}},
 {id:'sceau-6',titre:'Chronique VI · Le Sceau des Éléments',donneur:'archimage',actif:true,apres:'sceau-5',
  description:'Vorgath s’est libéré et remonte vers la surface, aux Mines de Brisefer. Affronte-le, puis pose le Sceau sur la fissure avant qu’il ne soit trop tard.',
  etapes:[{type:'aller',lieu:'terres_mines',texte:'Retourner aux Mines de Brisefer'},
   {type:'vaincre',creature:'vorgath',nombre:1,lieu:'terres_mines',texte:'Vaincre Vorgath, le démon des cendres'},
   {type:'lancer',lieu:'terres_mines',element:'arcane',texte:'Poser le Sceau sur la fissure (sort d’Arcane)'},
   {type:'parler',pnj:'archimage',texte:'Revenir auprès de l’Archimage'}],
  recompense:{xp:800,or:500,essence:3,cristal:5}}];
SCEAU.forEach(h=>{if(!CQUETES.some(c=>c.id===h.id))CQUETES.push(h);});
Object.assign(HIST_ENN,{'sceau-1':{nom:'Feux follets déchaînés',w:'eau',l:'feu',hp:2},'sceau-3':{nom:'Démons de la fissure',w:'eau',l:'feu',hp:4},
 'sceau-4':{nom:'Spectres gardiens du sceau',w:'lumiere',l:'ombre',hp:5},'sceau-6':{nom:'Vorgath libéré, grand démon des cendres',w:'eau',l:'feu',hp:13,scale:1.6,elite:1,zfix:1}});
/* ce que disent les personnages quand on vient leur parler pour le fil rouge */
const SCEAU_PAROLES={
 'sceau-1:cassius':'Les étoiles ? Elles tremblent, mon ami. Une constellation s’est éteinte cette semaine : la Couronne. On dit qu’elle veillait sur un sceau très ancien…',
 'sceau-1:archimage':'Un sceau brisé… Je le craignais. Célestine, à la Citadelle des Nuées, voit plus loin que nous tous. Va la trouver.',
 'sceau-2:maelle':'Des caravaniers parlent d’une lueur rouge sous la montagne, et de démons qui sortent la nuit. Grégor, à Brisefer, en sait plus.',
 'sceau-2:gregor':'Tu viens pour la lueur ? Elle vient d’en bas. De très, très en bas. Mes gars ne descendent plus.',
 'sceau-3:haldaran':'Ce métal… c’est un morceau de mon sceau. Celui que ma couronne gardait. Alors c’est arrivé : il se réveille.',
 'sceau-4:morgane':'Vorgath… Je connais ce nom. On ne tue pas un démon des cendres : on le scelle. Et pour sceller, il faut du feu, du givre… et de l’ombre.',
 'sceau-5:archimage':'Le Sceau des Éléments… reforgé. Il ne reste qu’une chose à faire, et c’est à toi de la faire.',
 'sceau-6:archimage':'Tu as sauvé Aldermoor, et bien plus que tu ne le crois. Les éléments s’apaisent… Désormais, on t’appellera Gardien du Sceau.'};
{const _c=checkTalk;checkTalk=function(npcId){const dits=[];for(const q of S.quests){const s=curStep(q);if(q.cq&&s&&s.kind==='talk'&&s.npc===npcId){const t=SCEAU_PAROLES[q.cq+':'+npcId];if(t)dits.push(t);}}
  const r=_c.apply(this,arguments);dits.forEach(t=>line('n',t));return r;};}
/* chaque chapitre fini : qui aller voir ensuite ; à la fin, le titre de Gardien du Sceau */
const SCEAU_SUITE={'sceau-1':'Célestine Hautciel, à la Citadelle des Nuées','sceau-2':'Grégor, aux Mines de Brisefer','sceau-3':'le spectre du roi Haldaran, dans ses ruines',
 'sceau-4':'Dame Morgane, à l’Académie de la Sombrité','sceau-5':'l’Archimage, au château'};
{const _f=finishQuest;finishQuest=function(q){const r=_f.apply(this,arguments);const id=q&&q.cq;if(id&&SCEAU_SUITE[id])setTimeout(()=>say('📜 <b>La Chronique du Sceau</b> continue : va voir <b>'+SCEAU_SUITE[id]+'</b>.','gm'),1200);
  if(id==='sceau-6')setTimeout(()=>{S.titre='Gardien du Sceau';S.relics=(S.relics||0)+1;banner('🏆 Gardien du Sceau','La Chronique du Sceau est achevée');chron('Vorgath est scellé. On m’appelle désormais Gardien du Sceau.');sfx('win');save();},900);return r;};}
/* pour qu'on la trouve : une fois par partie (hors partie de test), l'Archimage fait savoir qu'il veut te parler */
{const _sg=startGame;startGame=function(){const r=_sg.apply(this,arguments);if(!S.sceauHint&&!/[?&]test/.test(location.search)&&!(S.cqDone||{})['sceau-1']&&!S.quests.some(q=>q.cq==='sceau-1'))
  setTimeout(()=>{if(!started||S.sceauHint)return;S.sceauHint=1;say('📜 L’<b>Archimage Aldric Hautval</b>, au château, voudrait te parler. Une étrange <b>chronique</b> commence…','gm');save();},40000);return r;};}

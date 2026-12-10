/* Shared state, demo data and image paths. Replace the demo data with API calls (see README). */
var ROOT=document.body.getAttribute('data-root')||'';
function U(p){return ROOT+p}
var IMG={};['hero.jpg','solo.jpg','duo.jpg','squad.jpg','t1.jpg','t2.jpg','logo.png'].forEach(function(f){IMG[f.split('.')[0]]=new URL(ROOT+'assets/images/'+f,document.baseURI).href});
var Pages={};
var S={lang:'ar',user:null,regs:[],teams:[],tix:[],pref:{reg:1,remind:1,team:1,news:0},read:{},admin:0};
try{var sv=JSON.parse(localStorage.getItem('ce2')||'null');if(sv)S=Object.assign(S,sv)}catch(e){}
function sv_(){try{localStorage.setItem('ce2',JSON.stringify(S))}catch(e){}}
/* Sample tournaments from the design concept. Replace with GET /api/tournaments */
var TS=[{id:1,n:['BedWars Championship','BedWars Championship'],m:'SOLO',st:'reg',d:'2026-12-25',dl:'2026-12-23',img:'t1',pr:['جوائز قيمة','Valuable prizes']},
{id:2,n:['BedWars Elite Cup','BedWars Elite Cup'],m:'SQUAD',st:'soon',d:'2026-12-30',dl:'2026-12-28',img:'t2',pr:['جوائز مميزة','Featured prizes']}];
var NEWS=[{n:['انطلاق التسجيل في BedWars Championship','Registration opens for BedWars Championship'],s:['التسجيل مفتوح للاعبين الفرديين حتى 23 ديسمبر.','Solo registration is open until December 23.'],d:'2026-12-10',img:'t1',cat:['إعلان','Announcement']},
{n:['BedWars Elite Cup قريباً','BedWars Elite Cup is coming'],s:['بطولة الفرق تنطلق في 30 ديسمبر.','The squad tournament starts on December 30.'],d:'2026-12-09',img:'t2',cat:['فعالية','Event']}];
var ST={reg:['قيد التسجيل','Registration open','reg'],soon:['قريباً','Coming soon','soon'],live:['جارية','In progress','live'],end:['منتهية','Completed','end']};
var MN={SOLO:['فردية','Solo','swords'],DUO:['ثنائية','Duo','users'],SQUAD:['جماعية','Squad','users-round']};

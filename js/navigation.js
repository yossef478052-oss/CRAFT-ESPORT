/* Navigation, language switching and footer */
var PATH={home:'index.html',tours:'pages/tournaments.html',rank:'pages/leaderboard.html',news:'pages/news.html',support:'pages/support.html'};
var LK=[['home','الرئيسية','Home','home'],['tours','البطولات','Tournaments','trophy'],['rank','التصنيف','Leaderboard','bar-chart-3'],['news','الأخبار','News','newspaper'],['support','الدعم الفني','Support','headphones']];
function renderNav(){var r=document.body.dataset.nav;var h='<a class="logo" href="'+U('index.html')+'" aria-label="CRAFT ESPORT"><img src="'+IMG.logo+'" alt="CRAFT ESPORT"></a>';
LK.forEach(function(l){h+='<a class="l'+(r===l[0]?' on':'')+'" href="'+U(PATH[l[0]])+'">'+I(l[3])+t(l[1],l[2])+'</a>'});
h+='<span class="sp"></span><div class="dd" id="ddl"><button class="ib" onclick="tg(\'ddl\')" aria-label="language">'+I('globe')+'</button><div><button onclick="setLang(\'ar\')">العربية</button><button onclick="setLang(\'en\')">English</button></div></div>';
var un=0;if(S.user){un=NT().filter(function(n){return!S.read[n.id]}).length;h+='<a class="ib" href="'+U('pages/notifications.html')+'" aria-label="'+t('الإشعارات','Notifications')+'">'+I('bell')+(un?'<span class="dot"></span>':'')+'</a><div class="dd" id="ddu"><button class="ib" onclick="tg(\'ddu\')" aria-label="account">'+I('user')+'</button><div><a href="'+U('pages/profile.html')+'">'+I('user')+t('الملف الشخصي','Profile')+'</a><a href="'+U('pages/teams.html')+'">'+I('users')+t('فرقي','My teams')+'</a><a href="'+U('pages/settings.html')+'">'+I('settings')+t('الإعدادات','Settings')+'</a>'+(S.user.admin?'<a href="'+U('pages/admin.html')+'">'+I('layout-dashboard')+t('الإدارة','Admin')+'</a>':'')+'<button onclick="out()">'+I('log-out')+t('تسجيل الخروج','Log out')+'</button></div></div>'}
else h+='<a class="btn sm" href="'+U('pages/login.html')+'">'+I('user')+t('تسجيل الدخول','Log in')+'</a>';
h+='<button class="ib" id="bg" onclick="document.getElementById(\'nav\').classList.toggle(\'open\')" aria-label="menu">'+I('menu')+'</button>';
document.getElementById('nav').innerHTML=h;
document.getElementById('ft').innerHTML='CRAFT ESPORT &copy; 2026 &middot; '+t('نموذج واجهة أمامية. لا يوجد خادم أو قاعدة بيانات متصلة.','Frontend prototype. No server or database is connected.')}
function tg(id){var e=document.getElementById(id);var o=e.classList.contains('open');document.querySelectorAll('.dd').forEach(function(d){d.classList.remove('open')});if(!o)e.classList.add('open')}
function setLang(l){S.lang=l;sv_();ap();go()}function ap(){document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==='ar'?'rtl':'ltr'}
function out(){S.user=null;S.admin=0;sv_();location.href=U('index.html');go()}

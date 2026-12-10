/* Shared helpers and UI components */
function t(a,e){return S.lang==='ar'?a:e}
function E(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function I(n,c){return '<i data-lucide="'+n+'" class="'+(c||'')+'"></i>'}
function toast(m){var d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=m;document.body.appendChild(d);setTimeout(function(){d.remove()},2600)}
function tcard(x){var s=ST[x.st];return '<a class="tc" href="'+U('pages/tournament-details.html')+'?id='+x.id+'"><div class="tb" style="--ti:url('+IMG[x.img]+')"><span class="tag '+s[2]+'">'+t(s[0],s[1])+'</span></div><div class="tcb"><h3>'+x.n[0]+'</h3><div class="meta"><span>'+I(MN[x.m][2])+x.m+' &middot; BedWars</span><span>'+I('calendar')+x.d+'</span><span>'+I('trophy')+t(x.pr[0],x.pr[1])+'</span></div><span class="btn sm" style="margin-top:auto;align-self:flex-start">'+t('التفاصيل','Details')+I('arrow-right','fl')+'</span></div></a>'}
function empty(ic,h,p){return '<div class="empty">'+I(ic)+'<h3>'+h+'</h3><p>'+p+'</p></div>'}
function ncard(n,i){return '<a class="tc" href="'+U('pages/news-details.html')+'?id='+i+'"><div class="tb" style="--ti:url('+IMG[n.img]+')"><span class="tag">'+t(n.cat[0],n.cat[1])+'</span></div><div class="tcb"><div class="meta">'+n.d+'</div><h3>'+t(n.n[0],n.n[1])+'</h3><p class="meta">'+t(n.s[0],n.s[1])+'</p></div></a>'}
function NT(){var a=[];if(S.pref.reg&&S.regs.length)a.push({id:'r',ic:'check-circle',m:['تم حفظ طلب التسجيل محلياً','Registration saved locally']});if(S.pref.team)a.push({id:'x',ic:'users',m:['مثال: دعوة فريق (معاينة)','Example: team invitation (preview)']});return a}
function unreg(id){S.regs=S.regs.filter(function(r){return r!==id});S.teams=S.teams.filter(function(k){return k.id!==id});sv_();go()}
function lc(){if(window.lucide)lucide.createIcons()}

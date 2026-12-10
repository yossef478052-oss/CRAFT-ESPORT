/* Bootstrap: language, navigation, then render the page registered in Pages[data-page]. */
function render(){var d=document.body.dataset,app=document.getElementById('app'),q=new URLSearchParams(location.search),arg=q.get('id')!==null?q.get('id'):q.get('mode');
app.innerHTML='<div class="ld" role="status" aria-label="loading"></div>';renderNav();lc();
setTimeout(function(){app.innerHTML=Pages[d.page](arg);lc();window.scrollTo(0,0)},90)}
function go(){render()}
ap();render();

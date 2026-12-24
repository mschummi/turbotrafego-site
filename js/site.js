/* Comum a todas as páginas: cabeçalho, riscas, cookies. Sem dependências. */
(function(){
  var d=document,$=function(s,c){return(c||d).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
  var rascunho=d.documentElement.hasAttribute('data-rascunho');

  /* Cor da marca conforme o fundo que passa por baixo do cabeçalho */
  var cab=$('#siteHeader'),wa=$('.wa-float'),escuros=$$('.hero,.art-hero,.breadcrumb,.crm,.escuro,.cta-final,.policy h1,footer.rodape'),espera=false;
  function cor(){espera=false;var y=40,sobre=false,claros=$$('[data-claro]');
    escuros.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<=y&&r.bottom>y)sobre=true});
    claros.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<=y&&r.bottom>y)sobre=false});
    cab.classList.toggle('sobre-claro',!sobre);cab.classList.toggle('em-baixo',scrollY>90);if(wa)wa.classList.toggle('no-topo',scrollY<innerHeight*.6)}
  function pede(){if(!espera){espera=true;requestAnimationFrame(cor)}}
  addEventListener('scroll',pede,{passive:true});addEventListener('resize',pede);cor();

  /* Menus */
  var bg=$('#burgerBtn'),mm=$('#mobileMenu'),sub=$('.pilula details');
  if($('main[data-inicio]')){bg.addEventListener('click',function(){mm.classList.toggle('open')});mm.addEventListener('click',function(e){if(e.target.closest('a'))mm.classList.remove('open')})}
  new MutationObserver(function(){bg.setAttribute('aria-expanded',mm.classList.contains('open'))}).observe(mm,{attributes:true,attributeFilter:['class']});
  d.addEventListener('click',function(e){if(sub.open&&!sub.contains(e.target))sub.open=false});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'){sub.open=false;mm.classList.remove('open')}});

  /* Riscas de velocidade */
  $$('.riscas').forEach(function(r){var h='';for(var i=0;i<16;i++){var v=5+Math.random()*9;h+='<b style="--t:'+(4+i*6)+'%;--w:'+(90+Math.random()*320|0)+'px;--x:'+(Math.random()*90|0)+'vw;--d:'+v.toFixed(1)+'s;--a:-'+(Math.random()*v).toFixed(1)+'s"></b>'}r.innerHTML=h});

  /* Consentimento: nada de medição ou publicidade é carregado antes da escolha */
  var CH='tt_consentimento_v2',lido=null,carregado=false;
  try{lido=JSON.parse(localStorage.getItem(CH))}catch(e){}
  window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments)};
  function aplicar(c){
    window.ttPublicidade=!!c.publicidade;
    if(rascunho)return;
    var m=c.medicao?'granted':'denied',p=c.publicidade?'granted':'denied';
    if(!carregado)gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
    gtag('consent','update',{ad_storage:p,ad_user_data:p,ad_personalization:p,analytics_storage:m});
    if(carregado||!(c.medicao||c.publicidade))return;carregado=true;
    dataLayer.push({consentimento_medicao:!!c.medicao,consentimento_publicidade:!!c.publicidade});
    function sc(u){var s=d.createElement('script');s.async=true;s.src=u;d.head.appendChild(s)}
    dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});sc('https://www.googletagmanager.com/gtm.js?id=GTM-P3BCFHN6');
    if(c.publicidade){gtag('js',new Date());gtag('config','AW-16552238232');sc('https://www.googletagmanager.com/gtag/js?id=AW-16552238232')}
  }
  var pol=$('footer a[data-cookies]').getAttribute('href'),cx=d.createElement('section');
  cx.id='cookies';cx.hidden=true;cx.setAttribute('aria-label','Preferências de cookies');
  cx.innerHTML='<h2>Cookies neste site</h2><p>Usamos cookies essenciais. Com a sua autorização, usamos também cookies de medição e de publicidade. <a href="'+pol+'">Política de cookies</a></p><fieldset hidden><label><input type="checkbox" checked disabled><span><b>Necessários.</b> Guardam a sua escolha.</span></label><label><input type="checkbox" id="ck-medicao"><span><b>Medição.</b> Google Analytics.</span></label><label><input type="checkbox" id="ck-publicidade"><span><b>Publicidade.</b> Google Ads e Meta.</span></label></fieldset><div class="bts"><button type="button" data-c="0">Rejeitar tudo</button><button type="button" data-c="1">Aceitar tudo</button><button type="button" class="cfg" data-c="cfg">Configurar</button></div>';
  d.body.appendChild(cx);
  function abre(){var c=lido||{};$('#ck-medicao').checked=!!c.medicao;$('#ck-publicidade').checked=!!c.publicidade;cx.hidden=false}
  cx.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var v=b.dataset.c,f=$('fieldset',cx);
    if(v==='cfg'&&f.hidden){f.hidden=false;b.textContent='Guardar escolha';return}
    var antes=lido,n=v==='cfg'?{medicao:$('#ck-medicao').checked,publicidade:$('#ck-publicidade').checked}:{medicao:v==='1',publicidade:v==='1'};
    n.data=new Date().toISOString();lido=n;try{localStorage.setItem(CH,JSON.stringify(n))}catch(x){}
    cx.hidden=true;f.hidden=true;$('.cfg',cx).textContent='Configurar';aplicar(n);
    /* retirar o consentimento só fica completo sem os scripts já carregados */
    if(!rascunho&&antes&&((antes.medicao&&!n.medicao)||(antes.publicidade&&!n.publicidade)))location.reload()});
  $$('[data-abrir-cookies]').forEach(function(b){b.addEventListener('click',abre)});
  if(lido)aplicar(lido);else abre();

  /* Eventos de clique, como no site atual */
  d.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';
    var ev=h.indexOf('wa.me')>-1?'whatsapp_click':h.indexOf('turbocrm.higgsfield.app')>-1?'turbocrm_click':'';
    if(ev)dataLayer.push({event:ev,link_url:h,link_text:a.textContent.trim().slice(0,80)})},true);
})();

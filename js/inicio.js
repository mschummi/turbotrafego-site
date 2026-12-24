(function(){
  var d=document,$=function(s,c){return(c||d).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
  var calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,rascunho=d.documentElement.hasAttribute('data-rascunho'),parado=calmo;

  /* Entrada suave das secções: o texto está sempre no HTML */
  if(!calmo&&'IntersectionObserver'in window){
    var ob=new IntersectionObserver(function(l){l.forEach(function(e){if(e.isIntersecting){e.target.classList.remove('por-entrar');ob.unobserve(e.target)}})},{threshold:.08});
    $$('.entra').forEach(function(e,i){if(e.getBoundingClientRect().top>innerHeight){e.classList.add('por-entrar');ob.observe(e)}});
    /* Números a contar */
    var on=new IntersectionObserver(function(l){l.forEach(function(e){if(!e.isIntersecting)return;on.unobserve(e.target);var el=e.target,f=+el.dataset.n,c=+(el.dataset.c||0),t0=performance.now();
      (function t(n){var p=Math.min((n-t0)/1300,1),v=f*(1-Math.pow(1-p,4));el.textContent=v.toFixed(c).replace('.',',');if(p<1)requestAnimationFrame(t)})(t0)})},{threshold:.5});
    $$('[data-n]').forEach(function(e){on.observe(e)});
  }

  /* Emblema acompanha o rato */
  var hero=$('.hero'),emb=$('.emblema');
  if(!calmo&&matchMedia('(hover:hover)').matches)hero.addEventListener('pointermove',function(e){emb.style.setProperty('--rx',((e.clientX/innerWidth-.5)*16).toFixed(2)+'deg');emb.style.setProperty('--ry',((.5-e.clientY/innerHeight)*12).toFixed(2)+'deg')});

  /* Setores */
  var bts=$$('.setores button'),pain=$$('.painel'),at=0,rel;
  $$('.painel .fita').forEach(function(f){$$('li',f).forEach(function(li){var c=li.cloneNode(true);c.setAttribute('aria-hidden','true');f.appendChild(c)})});
  function setor(i){at=i;bts.forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});pain.forEach(function(p,k){p.hidden=k!==i})}
  function roda(){clearInterval(rel);if(!parado)rel=setInterval(function(){if(!parado)setor((at+1)%bts.length)},5500)}
  bts.forEach(function(b,i){b.addEventListener('click',function(){setor(i);clearInterval(rel)})});
  $('.setores').addEventListener('pointerenter',function(){clearInterval(rel)});
  setor(0);roda();

  /* Pausa global das animações contínuas */
  var ps=$$('[data-pausa]');
  function pausa(v){parado=v;d.body.classList.toggle('parado',v);ps.forEach(function(b){b.textContent=v?'Retomar movimento':'Pausar movimento'});if(v)clearInterval(rel);else roda()}
  ps.forEach(function(b){if(calmo)b.hidden=true;b.addEventListener('click',function(){pausa(!parado)})});

  /* Carrosséis: deslizam com o dedo, com as setas e, nos casos, sozinhos */
  $$('.trilho').forEach(function(t){
    var c=t.closest('section'),passo=function(s){t.scrollBy({left:s*(t.firstElementChild.offsetWidth+20),behavior:calmo?'auto':'smooth'})};
    var a=$('[data-anterior]',c),p=$('[data-seguinte]',c);
    if(a){a.addEventListener('click',function(){segura();passo(-1)});p.addEventListener('click',function(){segura();passo(1)})}
    var dentro=false,ate=0,vis=false;function segura(){ate=Date.now()+6000}
    if(!t.hasAttribute('data-auto')||calmo)return;
    var n=t.children.length;$$(':scope>*',t).forEach(function(x){var k=x.cloneNode(true);k.setAttribute('aria-hidden','true');t.appendChild(k)});
    t.addEventListener('pointerenter',function(){dentro=true});t.addEventListener('pointerleave',function(){dentro=false;segura()});
    ['wheel','touchstart','focusin','keydown'].forEach(function(v){t.addEventListener(v,segura,{passive:true})});
    new IntersectionObserver(function(l){vis=l[0].isIntersecting;if(vis)requestAnimationFrame(anda)}).observe(t);
    var x=0,ant=0;
    function anda(h){if(!vis)return;var dt=Math.min(h-ant,50);ant=h;
      var volta=t.children[n].offsetLeft-t.children[0].offsetLeft;
      if(!parado&&!dentro&&Date.now()>ate){if(Math.abs(x-t.scrollLeft)>2)x=t.scrollLeft;x+=dt*.035;if(x>=volta)x-=volta;t.scrollLeft=x}
      requestAnimationFrame(anda)}
  });

  /* Artigos mais recentes: o HTML traz três, isto mantém-nos atuais quando o blogue muda */
  var lista=$('.artigos'),ver=$('[data-blogue]');
  if(!rascunho&&lista&&window.fetch)fetch(ver.getAttribute('href')).then(function(r){return r.ok?r.text():''}).then(function(h){
    if(!h)return;var o=new DOMParser().parseFromString(h,'text/html');
    $$('.post-card',o).slice(0,3).forEach(function(c,i){var a=lista.children[i];if(!a)return;var u=c.getAttribute('href');if(!/^\/blog\/[\w-]+\.html$/.test(u))return;
      a.setAttribute('href',u);$('h3',a).textContent=$('h2',c).textContent;$('.tema',a).textContent=$('.tagline',c).textContent;$('time',a).textContent=$('.when',c).textContent})}).catch(function(){});

  /* Formulários: mesmo destino e mesmos campos do site atual */
  function falha(i){return i.name==='consentimento'?'Falta aceitar a política de privacidade.':i.name==='faturacao'?'Falta indicar a faturação mensal.':'Confirme o campo "'+i.labels[0].textContent+'".'}
  function valida(c,st){var mau=null;$$('input',c).forEach(function(i){var ok=i.checkValidity();if(i.type!=='radio'&&i.type!=='checkbox')i.setAttribute('aria-invalid',!ok);if(!ok&&!mau)mau=i});
    st.className=st.className.replace(/ ?(erro|ok)/g,'');if(mau){st.className+=' erro';st.textContent=falha(mau);mau.focus()}else st.textContent='';return !mau}
  function envia(f,st,bt,origem,fim){
    var dd=new FormData(f),v=function(n){return dd.get(n)||''};if(v('empresa_site'))return;
    if(rascunho){st.className+=' ok';st.textContent='Rascunho: o formulário está preenchido corretamente, mas nada foi enviado.';return}
    var no='Nicho: '+v('nicho')+' | Faturação mensal: '+v('faturacao')+' | Origem: '+origem;bt.disabled=true;st.textContent='A enviar...';
    var marcada=$('input[name=faturacao]:checked',f);
    var respostas=[['Nome',v('nome')],['Email',v('email')],['Número de WhatsApp',v('whatsapp')],['Setor do negócio',v('nicho')],['Faturação mensal atual (euros)',marcada?marcada.parentNode.textContent.trim():v('faturacao')],['Aceitou a política de privacidade',v('consentimento')==='sim'?'Sim':'Não'],['Formulário usado',origem==='formulario-final'?'Formulário no fim da página':'Janela pop-up ('+origem+')'],['Página',location.pathname]].map(function(r){return{pergunta:r[0],resposta:r[1]}});
    fetch('https://turbocrm.higgsfield.app/api/leads/193be1293f46183e52b4186e54873c85f0ac68fa8b88f09b2492999a6def5dd3',{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({name:v('nome'),nome:v('nome'),email:v('email'),phone:v('whatsapp'),telefone:v('whatsapp'),nicho:v('nicho'),niche:v('nicho'),faturacao_mensal:v('faturacao'),revenue_range:v('faturacao'),message:no,notes:no,origem:origem,respostas:respostas})})
    .then(function(){st.className+=' ok';st.textContent='Pedido enviado. Entramos em contacto consigo em poucas horas.';marca();
      dataLayer.push({event:'lead_form_submit',lead_nicho:v('nicho'),lead_faturacao:v('faturacao'),lead_origem:origem});
      if(window.ttPublicidade)gtag('event','conversion',{send_to:'AW-16552238232/rq3RCPezn7wdEJi53NQ9',value:1,currency:'EUR'});f.reset();if(fim)fim()},
      function(){st.className+=' erro';st.textContent='O envio falhou. Tente novamente ou fale connosco pelo WhatsApp: +351 928 406 024.'})
    .then(function(){bt.disabled=false})}
  var f=$('#turbo-lead-form'),st=$('#lead-form-status');
  f.addEventListener('submit',function(e){e.preventDefault();if(valida(f,st))envia(f,st,$('#lead-form-submit'),'formulario-final')});

  /* Pop-up com a fotografia do Miguel: três passos curtos */
  var pp=$('#popup'),pf=$('#turbo-lead-form-popup'),ps3=$$('.pp-passo',pf),pe=$('.estado',pf),pb=$('.cta',pf),pv=$('.pp-voltar',pf),n=0,origem='popup-topo',CHP='turbo_popup_interacted';
  function marca(){try{sessionStorage.setItem(CHP,'1')}catch(e){}}
  function jaViu(){try{return sessionStorage.getItem(CHP)==='1'}catch(e){return false}}
  function passo(i,foco){n=i;ps3.forEach(function(p,k){p.hidden=k!==i});pv.hidden=!i;$('span',pb).textContent=i===2?'Pedir avaliação gratuita':'Continuar';var b=$('.pp-barra');b.setAttribute('aria-valuenow',i+1);b.firstChild.style.transform='scaleX('+(i+1)/3+')';pe.textContent='';if(foco)$('input',ps3[i]).focus()}
  function abrir(o){if(pp.open||!pp.showModal)return;origem=o;marca();passo(n);pp.showModal();(o==='popup-botao'&&matchMedia('(hover:hover)').matches?$('input',ps3[n]):$('#popup-titulo')).focus();dataLayer.push({event:'lead_popup_shown',popup_origem:o})}
  function fechar(){pp.close()}
  $$('.pp-fechar',pp).forEach(function(b){b.addEventListener('click',fechar)});
  pp.addEventListener('click',function(e){if(e.target===pp)fechar()});pv.addEventListener('click',function(){passo(n-1,true)});
  pf.addEventListener('submit',function(e){e.preventDefault();if(!valida(ps3[n],pe))return;if(n<2)passo(n+1,true);else envia(pf,pe,pb,origem,function(){setTimeout(function(){fechar();passo(0)},2600)})});
  $$('[data-popup]').forEach(function(a){a.addEventListener('click',function(e){if(pp.showModal){e.preventDefault();abrir('popup-botao')}})});
  function armar(){if((jaViu()&&!rascunho)||/^#(formulario|contacto)$/.test(location.hash))return;var feito=false,zona=$('#contacto');
    function vai(){if(feito)return;var a=d.activeElement;if(a&&/INPUT|TEXTAREA/.test(a.tagName)){setTimeout(vai,8000);return}var z=zona.getBoundingClientRect();if(z.top<innerHeight&&z.bottom>0)return;feito=true;removeEventListener('scroll',rol);abrir('popup-topo')}
    function rol(){if(scrollY/(d.body.scrollHeight-innerHeight)>.3)vai()}
    setTimeout(vai,9000);addEventListener('scroll',rol,{passive:true});
    f.addEventListener('focusin',function(){feito=true})}

  /* Abertura: o logótipo voa do centro do ecrã para o lugar final */
  var ab=$('#abertura'),html=d.documentElement;
  if(ab.hidden)armar();else{
    try{sessionStorage.setItem('tt_abertura',Date.now())}catch(e){}
    var saiu=false,fica=$('.emblema .peca'),voa=$('.ab-logo');
    function sair(){if(saiu)return;saiu=true;scrollTo({top:0,behavior:'instant'});
      var a=voa.getBoundingClientRect(),b=$('img',fica).getBoundingClientRect(),e=b.width/a.width;
      ab.classList.add('sai');
      var an=voa.animate([{transform:getComputedStyle(voa).transform==='none'?'none':getComputedStyle(voa).transform},{transform:'translate('+(b.left+b.width/2-a.left-a.width/2)+'px,'+(b.top+b.height/2-a.top-a.height/2)+'px) scale('+e+')'}],{duration:850,easing:'cubic-bezier(.7,0,.15,1)',fill:'forwards'});
      var fim=function(){html.classList.remove('com-abertura');html.classList.add('entrou');ab.remove();armar()};an.onfinish=fim;setTimeout(function(){if(ab.isConnected)fim()},1200)}
    var t0=performance.now(),resta=Math.max(0,4300-t0+(performance.getEntriesByName('first-contentful-paint')[0]||{startTime:0}).startTime);
    setTimeout(sair,resta);
    ['wheel','keydown'].forEach(function(v){addEventListener(v,function(e){if(!saiu&&(v!=='keydown'||e.key!=='Tab'))sair()},{passive:true})});
    $('.ab-saltar').addEventListener('click',sair)}

  /* Telemóvel e tablet: o movimento vem do deslizar, porque não há rato */
  if(!calmo&&matchMedia('(max-width:900px)').matches&&'IntersectionObserver'in window){
    html.classList.add('movel');
    /* A secção seguinte sobe por cima da abertura, como no computador */
    function cola(){hero.style.top=Math.min(0,innerHeight-hero.offsetHeight)+'px'}
    hero.style.position='sticky';cola();addEventListener('resize',cola);addEventListener('load',cola);
    /* O emblema roda e afasta-se com o deslizar */
    var barra=d.createElement('i'),pede=false;barra.className='m-barra';barra.setAttribute('aria-hidden','true');d.body.appendChild(barra);
    function mexe(){pede=false;var p=Math.min(Math.max(scrollY/hero.offsetHeight,0),1);
      emb.style.transform='translateY('+(p*70).toFixed(1)+'px) scale('+(1-p*.25).toFixed(3)+') rotate('+(p*-9).toFixed(2)+'deg)';
      barra.style.transform='scaleX('+(scrollY/Math.max(1,d.documentElement.scrollHeight-innerHeight)).toFixed(4)+')'}
    addEventListener('scroll',function(){if(!pede){pede=true;requestAnimationFrame(mexe)}},{passive:true});mexe();
    /* Cada bloco entra quando chega ao ecrã */
    var om=new IntersectionObserver(function(l){var k=0;l.forEach(function(e){if(!e.isIntersecting)return;om.unobserve(e.target);var el=e.target;el.style.animationDelay=(k++*90)+'ms';el.classList.add('m-entra');el.classList.remove('m-espera');
      el.addEventListener('animationend',function f(ev){if(ev.target!==el)return;el.classList.remove('m-entra');el.style.animationDelay='';el.removeEventListener('animationend',f)})})},{rootMargin:'0px 0px -8% 0px'});
    [['.topo h2,.crm h2,.passo h2,.quem h2,.faq h2','m-titulo'],['.lista details,.sistema li,.passo li,.faq details,.crm ul li','m-lado'],['.efeitos>div,.numeros dl div,.artigos a,.crm-quadro,.quem img,.cartao','m-salta'],['.caso,.formacao li','m-carta']].forEach(function(g){
      $$(g[0]).forEach(function(el,i){if(el.getBoundingClientRect().top<innerHeight)return;el.classList.add('m-espera',g[1]);if(i%2)el.classList.add('m-dir');om.observe(el)})});
    /* A secção ao centro acende as riscas */
    $$('a.cta,.contorno').forEach(function(b){b.addEventListener('touchstart',function(){},{passive:true})});
  }
})();

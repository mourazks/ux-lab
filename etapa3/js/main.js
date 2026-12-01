/* Interações progressivas do UX Lab · HTML, CSS e JavaScript puros */
const raiz = document.documentElement;
const ICONES = {
  status:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', world:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
  undo:'<path d="M3 7v5h5M4 12a8 8 0 1 0 2-5.3L3 10"/>', grid:'<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>',
  shield:'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>', eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  bolt:'<path d="m13 2-3 8h7l-6 12 1-9H5l8-11Z"/>', spark:'<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2L12 3Z"/><path d="m19 14 1 2.5 2 1-2 1-1 2.5-1-2.5-2-1 2-1 1-2.5Z"/>',
  medical:'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="M9 12h6M12 9v6"/>', book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5Z"/><path d="M4 17a2.5 2.5 0 0 1 2.5-2.5H20M8 7h8"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>', access:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="7" r="1"/><path d="M5 10h14M12 10v4m0 0-3 5m3-5 3 5"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>', left:'<path d="m15 18-6-6 6-6"/>', right:'<path d="m9 18 6-6-6-6"/>'
};
function icon(nome){return `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONES[nome]||ICONES.grid}</svg>`;}
function ler(chave,padrao){try{return localStorage.getItem(chave)||padrao;}catch{return padrao;}}
function salvar(chave,valor){try{localStorage.setItem(chave,valor);}catch{}}
const prefereEscuro=window.matchMedia?.('(prefers-color-scheme: dark)').matches||false;
let tema=ler('tema',prefereEscuro?'dark':'light'), tamanhoFonte=parseInt(ler('fonte','100'),10)||100;
let altoContraste=ler('contraste','normal'), reduzirMovimento=ler('movimento',window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'reduce':'normal');
function aplicarConfiguracoes(){raiz.dataset.theme=tema;raiz.style.setProperty('--font-size-base',`${tamanhoFonte}%`);if(altoContraste==='high')raiz.dataset.contrast='high';else delete raiz.dataset.contrast;if(reduzirMovimento==='reduce')raiz.dataset.motion='reduce';else delete raiz.dataset.motion;}
aplicarConfiguracoes();

function criarPainelAcessibilidade(){
  const botao=document.createElement('button');botao.className='a11y-fab';botao.type='button';botao.setAttribute('aria-label','Abrir painel de acessibilidade');botao.title='Acessibilidade';botao.setAttribute('aria-expanded','false');botao.setAttribute('aria-controls','painel-a11y');botao.innerHTML=icon('access');
  const painel=document.createElement('div');painel.className='a11y-panel';painel.id='painel-a11y';painel.hidden=true;painel.setAttribute('role','dialog');painel.setAttribute('aria-modal','false');painel.setAttribute('aria-labelledby','titulo-a11y');
  painel.innerHTML=`<h2 id="titulo-a11y">Acessibilidade</h2><div class="a11y-row"><label for="sw-tema">Modo escuro</label><span class="switch"><input type="checkbox" id="sw-tema" role="switch"><span class="slider"></span></span></div><div class="a11y-row"><label for="sw-contraste">Alto contraste</label><span class="switch"><input type="checkbox" id="sw-contraste" role="switch"><span class="slider"></span></span></div><div class="a11y-row"><label for="sw-movimento">Reduzir movimento</label><span class="switch"><input type="checkbox" id="sw-movimento" role="switch"><span class="slider"></span></span></div><div class="a11y-row"><span id="rotulo-fonte">Tamanho do texto: <strong id="valor-fonte"></strong></span></div><div class="a11y-row" role="group" aria-labelledby="rotulo-fonte"><button type="button" class="btn btn-outline" id="fonte-menos" aria-label="Diminuir texto">A−</button><button type="button" class="btn btn-outline" id="fonte-padrao" aria-label="Restaurar tamanho padrão">A</button><button type="button" class="btn btn-outline" id="fonte-mais" aria-label="Aumentar texto">A+</button></div><button type="button" class="btn a11y-reset" id="a11y-resetar">Restaurar padrões</button>`;
  document.body.append(painel,botao);
  const swTema=painel.querySelector('#sw-tema'),swContraste=painel.querySelector('#sw-contraste'),swMovimento=painel.querySelector('#sw-movimento'),valorFonte=painel.querySelector('#valor-fonte');
  function atualizar(){swTema.checked=tema==='dark';swContraste.checked=altoContraste==='high';swMovimento.checked=reduzirMovimento==='reduce';valorFonte.textContent=`${tamanhoFonte}%`;}
  function fechar(){painel.hidden=true;botao.setAttribute('aria-expanded','false');botao.focus();}
  botao.addEventListener('click',()=>{painel.hidden=!painel.hidden;botao.setAttribute('aria-expanded',String(!painel.hidden));if(!painel.hidden)swTema.focus();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!painel.hidden)fechar();});
  swTema.addEventListener('change',()=>{tema=swTema.checked?'dark':'light';salvar('tema',tema);aplicarConfiguracoes();});
  swContraste.addEventListener('change',()=>{altoContraste=swContraste.checked?'high':'normal';salvar('contraste',altoContraste);aplicarConfiguracoes();});
  swMovimento.addEventListener('change',()=>{reduzirMovimento=swMovimento.checked?'reduce':'normal';salvar('movimento',reduzirMovimento);aplicarConfiguracoes();document.dispatchEvent(new CustomEvent('motionchange'));});
  const mudarFonte=n=>{tamanhoFonte=Math.max(80,Math.min(150,n));salvar('fonte',String(tamanhoFonte));aplicarConfiguracoes();atualizar();};
  painel.querySelector('#fonte-menos').addEventListener('click',()=>mudarFonte(tamanhoFonte-10));painel.querySelector('#fonte-mais').addEventListener('click',()=>mudarFonte(tamanhoFonte+10));painel.querySelector('#fonte-padrao').addEventListener('click',()=>mudarFonte(100));
  painel.querySelector('#a11y-resetar').addEventListener('click',()=>{tema=prefereEscuro?'dark':'light';tamanhoFonte=100;altoContraste='normal';reduzirMovimento='normal';['tema','fonte','contraste','movimento'].forEach(k=>{try{localStorage.removeItem(k);}catch{}});aplicarConfiguracoes();atualizar();document.dispatchEvent(new CustomEvent('motionchange'));});atualizar();
}
function iniciarMenu(){const botao=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');if(!botao||!nav)return;botao.innerHTML=`${icon('menu')}<span>Menu</span>`;botao.addEventListener('click',()=>{const aberto=nav.classList.toggle('open');botao.setAttribute('aria-expanded',String(aberto));botao.querySelector('svg').outerHTML=icon(aberto?'close':'menu');botao.querySelector('span').textContent=aberto?'Fechar':'Menu';});}
function iniciarCarrossel(){const carrossel=document.getElementById('carrossel');if(!carrossel)return;const trilho=carrossel.querySelector('.carousel-track'),pontos=document.getElementById('carrossel-pontos'),pausa=document.getElementById('carrossel-pausa');let atual=0,timer=null,tocando=true;const contador=document.getElementById('slide-count');
  SLIDES.forEach((s,i)=>{const fig=document.createElement('figure');fig.className='carousel-slide';fig.setAttribute('role','group');fig.setAttribute('aria-roledescription','slide');fig.setAttribute('aria-label',`${String(i+1).padStart(2,'0')} de ${String(SLIDES.length).padStart(2,'0')}`);fig.innerHTML=`<img src="${s.src}" alt="${s.alt}"><figcaption>${s.legenda}</figcaption>`;trilho.append(fig);const p=document.createElement('button');p.type='button';p.className='dot';p.setAttribute('aria-label',`Ir para o slide ${i+1}`);p.addEventListener('click',()=>ir(i));pontos.append(p);});
  function ir(n){atual=(n+SLIDES.length)%SLIDES.length;trilho.style.transform=`translateX(-${atual*100}%)`;pontos.querySelectorAll('.dot').forEach((p,i)=>p.setAttribute('aria-current',String(i===atual)));if(contador)contador.textContent=`${String(atual+1).padStart(2,'0')} / ${String(SLIDES.length).padStart(2,'0')}`;}
  function parar(){clearInterval(timer);timer=null;}function iniciar(){parar();if(tocando&&reduzirMovimento!=='reduce'&&!document.hidden)timer=setInterval(()=>ir(atual+1),6000);}
  carrossel.querySelector('.prev').addEventListener('click',()=>ir(atual-1));carrossel.querySelector('.next').addEventListener('click',()=>ir(atual+1));pausa.addEventListener('click',()=>{tocando=!tocando;pausa.textContent=tocando?'Pausar reprodução automática':'Retomar reprodução automática';if(tocando)iniciar();else parar();});
  carrossel.addEventListener('mouseenter',parar);carrossel.addEventListener('mouseleave',iniciar);carrossel.addEventListener('focusin',parar);carrossel.addEventListener('focusout',e=>{if(!carrossel.contains(e.relatedTarget))iniciar();});carrossel.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')ir(atual-1);if(e.key==='ArrowRight')ir(atual+1);});document.addEventListener('visibilitychange',iniciar);document.addEventListener('motionchange',iniciar);ir(0);iniciar();}
function iniciarAbas(){
  const abas=[...document.querySelectorAll('.tab-btn')];if(!abas.length)return;
  function rolarParaAba(aba){const painel=document.getElementById(aba.getAttribute('aria-controls'));const destino=painel?.querySelector('h2[id]');if(destino)requestAnimationFrame(()=>destino.scrollIntoView({block:'start'}));}
  function selecionar(aba,focar=false,rolar=false){
    abas.forEach(botao=>{const ativa=botao===aba;botao.setAttribute('aria-selected',String(ativa));botao.tabIndex=ativa?0:-1;document.getElementById(botao.getAttribute('aria-controls')).hidden=!ativa;});
    if(focar)aba.focus();const hash=`#${aba.id.replace('aba-','')}`;
    if(location.hash!==hash){try{history.replaceState(null,'',hash);}catch{location.hash=hash.slice(1);}}
    if(rolar)rolarParaAba(aba);
  }
  abas.forEach((botao,indice)=>{
    botao.addEventListener('click',()=>selecionar(botao));
    botao.addEventListener('keydown',evento=>{let proximo=null;if(evento.key==='ArrowRight')proximo=(indice+1)%abas.length;if(evento.key==='ArrowLeft')proximo=(indice-1+abas.length)%abas.length;if(evento.key==='Home')proximo=0;if(evento.key==='End')proximo=abas.length-1;if(proximo!==null){evento.preventDefault();selecionar(abas[proximo],true);}});
  });
  const alvo=abas.find(botao=>`#${botao.id.replace('aba-','')}`===location.hash);selecionar(alvo||abas[0],false,Boolean(alvo));
  window.addEventListener('hashchange',()=>{const aba=abas.find(botao=>`#${botao.id.replace('aba-','')}`===location.hash);if(aba)selecionar(aba,false,true);});
}
function normalizar(t){return t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
function iniciarBuscaGlossario(){
  const lista=document.getElementById('lista-glossario'),campo=document.getElementById('busca-glossario');if(!lista||!campo)return;
  const contador=document.getElementById('contador-glossario'),filtros=[...document.querySelectorAll('[data-glossario-filtro]')];let categoriaAtiva='todas';
  function desenhar(){
    const termo=normalizar(campo.value.trim());
    const achados=GLOSSARIO.filter(item=>{
      const categoriaOk=categoriaAtiva==='todas'||item.categoria===categoriaAtiva;
      const conteudo=normalizar(`${item.termo} ${item.categoria} ${item.texto} ${item.exemploPratico}`);
      return categoriaOk&&conteudo.includes(termo);
    });
    const cartoes=achados.map(item=>{
      const cartao=document.createElement('article');cartao.className='card';
      const categoria=document.createElement('span');categoria.className='glossary-category';categoria.textContent=item.categoria;
      const titulo=document.createElement('h3');titulo.textContent=item.termo;
      const texto=document.createElement('p');texto.textContent=item.texto;
      const exemplo=document.createElement('p');exemplo.className='glossary-example';
      const rotulo=document.createElement('strong');rotulo.textContent='Exemplo prático: ';
      exemplo.append(rotulo,document.createTextNode(item.exemploPratico));cartao.append(categoria,titulo,texto,exemplo);return cartao;
    });
    lista.replaceChildren(...cartoes);
    contador.textContent=achados.length?`${achados.length} de ${GLOSSARIO.length} termos encontrados.`:'Nenhum termo encontrado. Ajuste a busca ou a categoria.';
  }
  filtros.forEach(botao=>botao.addEventListener('click',()=>{categoriaAtiva=botao.dataset.glossarioFiltro;filtros.forEach(filtro=>filtro.setAttribute('aria-pressed',String(filtro===botao)));desenhar();}));
  campo.addEventListener('input',desenhar);
  document.getElementById('limpar-glossario')?.addEventListener('click',()=>{campo.value='';desenhar();campo.focus();});desenhar();
}
function iniciarHeuristicas(){const lista=document.getElementById('lista-heuristicas');if(!lista)return;const campo=document.getElementById('busca-heuristicas'),contador=document.getElementById('contador-heuristicas');function desenhar(q){const itens=HEURISTICAS.filter(h=>normalizar(`${h.n} ${h.titulo} ${h.resumo} ${h.exemplo}`).includes(normalizar(q.trim())));lista.innerHTML='';itens.forEach(h=>{const card=document.createElement('article');card.className='card heuristic-card';card.innerHTML=`<span class="heuristic-number">${String(h.n).padStart(2,'0')}</span><span class="icon" aria-hidden="true">${icon(h.icone)}</span><h3>${h.titulo}</h3><p>${h.resumo}</p><p class="applied"><strong>Aplicado no UX Lab:</strong>${h.exemplo}</p>`;lista.append(card);});contador.textContent=itens.length?`${itens.length} de ${HEURISTICAS.length} heurísticas.`:'Nenhuma heurística encontrada.';}campo.addEventListener('input',()=>desenhar(campo.value));document.getElementById('limpar-heuristicas')?.addEventListener('click',()=>{campo.value='';desenhar('');campo.focus();});desenhar('');}
function iniciarContraste(){const texto=document.getElementById('cor-texto'),fundo=document.getElementById('cor-fundo');if(!texto||!fundo)return;const amostra=document.getElementById('amostra-contraste'),ratioEl=document.getElementById('ratio-contraste');const luminancia=hex=>{const rgb=hex.match(/[a-f\d]{2}/gi).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];};function atualizar(){const a=luminancia(texto.value),b=luminancia(fundo.value),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);ratioEl.textContent=`${ratio.toFixed(2)}:1`;amostra.style.color=texto.value;amostra.style.backgroundColor=fundo.value;[['aa-normal',4.5],['aa-grande',3],['aaa-normal',7]].forEach(([id,min])=>{const el=document.getElementById(id),passa=ratio>=min;el.className=`pass-badge ${passa?'pass':'fail'}`;el.querySelector('span').textContent=passa?'Aprovado':'Reprovado';});}texto.addEventListener('input',atualizar);fundo.addEventListener('input',atualizar);document.querySelectorAll('[data-color-preset]').forEach(btn=>btn.addEventListener('click',()=>{(btn.dataset.target==='text'?texto:fundo).value=btn.dataset.colorPreset;atualizar();}));atualizar();}
const REGEX_EMAIL=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;function erroCampo(campo,mensagem){const grupo=campo.closest('.field'),alvo=grupo.querySelector('.error');alvo.textContent=mensagem;grupo.classList.toggle('invalid',Boolean(mensagem));campo.setAttribute('aria-invalid',mensagem?'true':'false');return !mensagem;}
function iniciarContato(){const form=document.getElementById('form-contato');if(!form)return;const msg=document.getElementById('msg-contato');form.addEventListener('submit',e=>{e.preventDefault();const nome=form.elements.nome,email=form.elements.email,assunto=form.elements.assunto,mensagem=form.elements.mensagem;const ok=[erroCampo(nome,nome.value.trim().length<3?'Digite seu nome (mínimo de 3 letras).':''),erroCampo(email,!REGEX_EMAIL.test(email.value.trim())?'Digite um e-mail válido, como nome@exemplo.com.':''),erroCampo(assunto,!assunto.value?'Escolha um assunto.':''),erroCampo(mensagem,mensagem.value.trim().length<10?'Escreva uma mensagem com pelo menos 10 caracteres.':'')];if(ok.includes(false)){form.querySelector('[aria-invalid="true"]').focus();msg.hidden=true;return;}msg.hidden=false;msg.textContent=`Obrigado, ${nome.value.trim().split(' ')[0]}! Sua mensagem foi registrada. Esta é uma simulação; nada foi enviado a um servidor.`;form.reset();document.getElementById('contagem').textContent='0 caracteres';});const area=form.elements.mensagem,contagem=document.getElementById('contagem');area.addEventListener('input',()=>contagem.textContent=`${area.value.length} caracteres`);}
function iniciarLogin(){const form=document.getElementById('form-login');if(!form)return;const msg=document.getElementById('msg-login'),senha=form.elements.senha,mostrar=document.getElementById('mostrar-senha');mostrar.addEventListener('change',()=>{senha.type=mostrar.checked?'text':'password';});form.addEventListener('submit',e=>{e.preventDefault();const email=form.elements.email,ok=[erroCampo(email,!REGEX_EMAIL.test(email.value.trim())?'Digite um e-mail válido, como nome@exemplo.com.':''),erroCampo(senha,senha.value.length<6?'A senha precisa ter pelo menos 6 caracteres.':'')];if(ok.includes(false)){form.querySelector('[aria-invalid="true"]').focus();msg.hidden=true;return;}msg.hidden=false;msg.textContent='Login simulado com sucesso. Este projeto acadêmico não envia nem armazena sua senha.';form.reset();senha.type='password';});}

function iniciarDemoAntesDepois(){
  const stage=document.getElementById('demo-stage');
  if(!stage)return;
  const controles=[...document.querySelectorAll('[data-demo-mode]')];
  const titulo=document.getElementById('demo-audit-title');
  const kicker=document.getElementById('demo-audit-kicker');
  const lista=document.getElementById('demo-audit-list');
  const versoes={
    problematic:{
      titulo:'Problemas identificados',kicker:'REVISÃO DA INTERFACE',
      itens:[
        'Contraste insuficiente: o texto cinza claro sobre branco não alcança 4,5:1 (WCAG 1.4.3).',
        'Campo sem rótulo visível: o placeholder desaparece durante a digitação (WCAG 3.3.2).',
        'Ação genérica “OK” não informa o que acontecerá (Heurística 2).',
        'Feedback “Erro!” não orienta a correção e os controles não mostram foco claro (Heurísticas 9 e WCAG 2.4.7).'
      ],
      markup:'<form class="demo-card is-problematic" aria-label="Exemplo de formulário com falhas"><span class="demo-card-label">PREFERÊNCIAS DA CONTA</span><h3>Atualizar perfil</h3><input id="demo-input" type="text" placeholder="Nome"><button type="submit">OK</button><p class="demo-feedback" id="demo-feedback" role="status">Erro!</p></form>'
    },
    corrected:{
      titulo:'Melhorias aplicadas',kicker:'REVISÃO DA INTERFACE',
      itens:[
        'Texto carvão sobre superfície clara: contraste de 18:1, acima do mínimo AA de 4,5:1.',
        'Rótulo visível e persistente associado ao campo de nome.',
        'Ação específica: “Salvar alteração” descreve o resultado esperado.',
        'Foco de teclado visível e confirmação construtiva após salvar.'
      ],
      markup:'<form class="demo-card is-corrected" aria-label="Exemplo de formulário corrigido"><span class="demo-card-label">PREFERÊNCIAS DA CONTA</span><h3>Atualizar perfil</h3><label for="demo-input">Nome</label><input id="demo-input" type="text" placeholder="Ex.: Ana Silva"><button class="btn" type="submit">Salvar alteração</button><p class="demo-feedback" id="demo-feedback" role="status" aria-live="polite">As alterações serão confirmadas aqui.</p></form>'
    }
  };
  function renderizar(modo){
    const versao=versoes[modo];
    controles.forEach(botao=>botao.setAttribute('aria-pressed',String(botao.dataset.demoMode===modo)));
    titulo.textContent=versao.titulo;kicker.textContent=versao.kicker;
    const itens=versao.itens.map(texto=>{const li=document.createElement('li');li.textContent=texto;return li;});
    lista.replaceChildren(...itens);
    stage.innerHTML=versao.markup;
    const form=stage.querySelector('form');
    form.addEventListener('submit',evento=>{
      evento.preventDefault();
      const feedback=stage.querySelector('#demo-feedback');
      feedback.textContent=modo==='corrected'?'Alteração salva. O perfil foi atualizado com sucesso.':'Erro!';
    });
  }
  controles.forEach(botao=>botao.addEventListener('click',()=>renderizar(botao.dataset.demoMode)));
  renderizar('problematic');
}

function iniciarChecklistAuditoria(){
  const itens=[...document.querySelectorAll('[data-auditoria]')];
  const barra=document.querySelector('.audit-progress-track[role="progressbar"]');
  const resumo=document.getElementById('auditoria-resumo');
  const preenchimento=document.getElementById('auditoria-progresso');
  if(!itens.length||!barra||!resumo||!preenchimento)return;
  const chave='uxlab-wcag-checklist';
  try{const salvos=JSON.parse(ler(chave,'[]'));if(Array.isArray(salvos))itens.forEach(item=>item.checked=salvos.includes(Number(item.dataset.auditoria)));}catch{}
  function atualizar(){
    const marcados=itens.filter(item=>item.checked).length;
    resumo.textContent=`${marcados} de ${itens.length} itens conferidos`;
    barra.setAttribute('aria-valuenow',String(marcados));
    barra.setAttribute('aria-valuetext',`${marcados} de ${itens.length} itens conferidos`);
    preenchimento.style.width=`${marcados/itens.length*100}%`;
    salvar(chave,JSON.stringify(itens.filter(item=>item.checked).map(item=>Number(item.dataset.auditoria))));
  }
  itens.forEach(item=>item.addEventListener('change',atualizar));
  document.getElementById('limpar-auditoria')?.addEventListener('click',()=>{itens.forEach(item=>item.checked=false);try{localStorage.removeItem(chave);}catch{}atualizar();});
  atualizar();
}

function iniciarQuizDiagnostico(){
  const app=document.getElementById('quiz-app');if(!app)return;
  const config=document.getElementById('quiz-config'),jogo=document.getElementById('quiz-game');
  const tema=document.getElementById('quiz-tema'),quantidade=document.getElementById('quiz-quantidade');
  const dica=document.getElementById('quiz-config-hint'),conteudo=document.getElementById('quiz-content');
  const rotulo=document.getElementById('quiz-progress-label'),placar=document.getElementById('quiz-score');
  const barra=app.querySelector('[role="progressbar"]'),preenchimento=document.getElementById('quiz-progress-fill');
  if(!config||!jogo||!tema||!quantidade||!conteudo||!barra)return;
  const nomes={heuristicas:'Heurísticas de Nielsen',wcag:'WCAG e Acessibilidade','ux-ui-cores':'UX, UI e Cores'};
  let rodada=[],respostas=[],pontos=0,respondidas=0;
  const marca=acertou=>acertou
    ?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>'
    :'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
  function atualizarConfig(){
    const todos=tema.value==='todos',completo=quantidade.querySelector('option[value="10"]');
    completo.disabled=!todos;if(!todos&&quantidade.value==='10')quantidade.value='todas';
    dica.textContent=todos?'“Completo” seleciona 10 questões variadas; “Todas do tema” carrega os 18 cenários.':'Este tema tem 6 cenários. “Completo” fica indisponível para evitar repetição; “Todas do tema” usa os 6.';
  }
  tema.addEventListener('change',atualizarConfig);atualizarConfig();
  function embaralhar(lista){const copia=[...lista];for(let i=copia.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copia[i],copia[j]]=[copia[j],copia[i]];}return copia;}
  function atualizarProgresso(indice){
    const total=rodada.length;rotulo.textContent=`Pergunta ${Math.min(indice+1,total)} de ${total}`;
    placar.textContent=`Pontuação: ${pontos} de ${total}`;barra.setAttribute('aria-valuemax',String(total));
    barra.setAttribute('aria-valuenow',String(respondidas));barra.setAttribute('aria-valuetext',`${respondidas} de ${total} perguntas respondidas`);
    preenchimento.style.width=`${respondidas/total*100}%`;
  }
  function iniciarRodada(focar=true){
    const pool=tema.value==='todos'?QUIZ_DIAGNOSTICO:QUIZ_DIAGNOSTICO.filter(item=>item.categoria===tema.value);
    const total=quantidade.value==='todas'?pool.length:Math.min(Number(quantidade.value),pool.length);
    rodada=embaralhar(pool).slice(0,total);respostas=[];pontos=0;respondidas=0;config.hidden=true;jogo.hidden=false;
    barra.setAttribute('aria-valuemax',String(total));renderizarPergunta(0,focar);
  }
  document.getElementById('iniciar-quiz').addEventListener('click',()=>iniciarRodada(true));
  function mostrarResultado(){
    const total=rodada.length,percentual=Math.round(pontos/total*100);
    const classificacao=percentual===100?'Leitura afiada':percentual>=80?'Boa leitura de interface':percentual>=50?'Ponto de partida':'Olhar em formação';
    rotulo.textContent=`Quiz concluído · ${total} de ${total}`;placar.textContent=`Pontuação final: ${pontos} de ${total}`;
    barra.setAttribute('aria-valuenow',String(total));barra.setAttribute('aria-valuetext',`${total} de ${total} perguntas respondidas`);preenchimento.style.width='100%';
    conteudo.innerHTML=`<section class="quiz-result"><span class="eyebrow">DIAGNÓSTICO CONCLUÍDO</span><h3 id="quiz-result-title" tabindex="-1">${pontos} / ${total}</h3><p class="quiz-classification">${classificacao} · ${percentual}% de aproveitamento</p><section aria-labelledby="quiz-category-title"><h4 id="quiz-category-title">Desempenho por categoria</h4><div id="quiz-category-list"></div></section><section class="quiz-review" aria-labelledby="quiz-review-title"><h4 id="quiz-review-title">Revisão das respostas</h4><div id="quiz-review-list"></div></section><div class="quiz-result-actions"><button type="button" class="btn" id="quiz-restart">Refazer tema</button><button type="button" class="btn btn-outline" id="quiz-change-theme">Trocar tema</button></div></section>`;
    const grupos=new Map();
    rodada.forEach((item,i)=>{const contagem=grupos.get(item.categoria)||{total:0,corretas:0};contagem.total++;if(respostas[i].correta)contagem.corretas++;grupos.set(item.categoria,contagem);});
    const listaCategorias=conteudo.querySelector('#quiz-category-list');
    Object.entries(nomes).forEach(([chave,nome])=>{const dado=grupos.get(chave)||{total:0,corretas:0};const linha=document.createElement('p');linha.className='quiz-category-row';const rotuloCategoria=document.createElement('strong');rotuloCategoria.textContent=nome;const valor=document.createElement('span');valor.textContent=dado.total?`${dado.corretas} de ${dado.total} corretas`:'Não apareceu nesta rodada';linha.append(rotuloCategoria,valor);listaCategorias.append(linha);});
    const revisao=conteudo.querySelector('#quiz-review-list');
    rodada.forEach((item,i)=>{const marcada=respostas[i].marcado,certa=item.resposta;const detalhe=document.createElement('details');const resumo=document.createElement('summary');resumo.textContent=`${String(i+1).padStart(2,'0')} · ${item.cenario}`;const corpo=document.createElement('div');corpo.className='quiz-review-content';const pergunta=document.createElement('p');pergunta.textContent=item.pergunta;const respostaMarcada=document.createElement('p');respostaMarcada.className=marcada===certa?'review-correct':'review-wrong';respostaMarcada.textContent=`Você marcou: ${item.opcoes[marcada]}`;const respostaCorreta=document.createElement('p');respostaCorreta.className='review-correct';respostaCorreta.textContent=`Resposta certa: ${item.opcoes[certa]}`;const explicacao=document.createElement('p');explicacao.textContent=`Explicação: ${item.explicacao}`;corpo.append(pergunta,respostaMarcada,respostaCorreta,explicacao);detalhe.append(resumo,corpo);revisao.append(detalhe);});
    conteudo.querySelector('#quiz-result-title').focus();
    conteudo.querySelector('#quiz-restart').addEventListener('click',()=>iniciarRodada(true));
    conteudo.querySelector('#quiz-change-theme').addEventListener('click',()=>{jogo.hidden=true;config.hidden=false;tema.focus();});
  }
  function renderizarPergunta(indice,focar=false){
    if(indice>=rodada.length){mostrarResultado();return;}
    const item=rodada[indice];
    conteudo.innerHTML=`<article class="quiz-question"><p class="quiz-scenario"></p><h3 class="quiz-question-title" id="quiz-pergunta" tabindex="-1"></h3><div class="quiz-options" role="group" aria-labelledby="quiz-pergunta"></div><div class="quiz-feedback" id="quiz-feedback" hidden role="status" aria-live="polite" tabindex="-1"></div><button type="button" class="btn quiz-next" id="quiz-next" disabled>Próxima pergunta</button></article>`;
    conteudo.querySelector('.quiz-scenario').textContent=item.cenario;conteudo.querySelector('.quiz-question-title').textContent=item.pergunta;
    const opcoes=conteudo.querySelector('.quiz-options');
    item.opcoes.forEach((texto,indiceOpcao)=>{const botao=document.createElement('button');botao.type='button';botao.className='quiz-option';botao.textContent=texto;botao.setAttribute('aria-pressed','false');botao.addEventListener('click',()=>{
      if(opcoes.dataset.respondida==='true')return;opcoes.dataset.respondida='true';respondidas++;const correta=indiceOpcao===item.resposta;if(correta)pontos++;respostas[indice]={marcado:indiceOpcao,correta};
      opcoes.querySelectorAll('button').forEach((alternativa,i)=>{alternativa.disabled=true;if(i===item.resposta)alternativa.classList.add('is-correct');if(i===indiceOpcao){alternativa.setAttribute('aria-pressed','true');if(!correta)alternativa.classList.add('is-incorrect');}});
      const feedback=conteudo.querySelector('#quiz-feedback');feedback.className=`quiz-feedback ${correta?'is-correct':'is-incorrect'}`;feedback.innerHTML=`<span class="quiz-feedback-title">${marca(correta)}<strong>${correta?'Correto.':'Resposta incorreta.'}</strong></span><span>${correta?'':`A resposta é: ${item.opcoes[item.resposta]}. `}${item.explicacao}</span>`;feedback.hidden=false;
      atualizarProgresso(indice);conteudo.querySelector('#quiz-next').disabled=false;feedback.focus();
    });opcoes.append(botao);});
    conteudo.querySelector('#quiz-next').addEventListener('click',()=>renderizarPergunta(indice+1,true));
    atualizarProgresso(indice);if(focar)conteudo.querySelector('.quiz-question-title').focus();
  }
}
document.addEventListener('DOMContentLoaded',()=>{criarPainelAcessibilidade();iniciarMenu();iniciarCarrossel();iniciarAbas();iniciarBuscaGlossario();iniciarHeuristicas();iniciarContraste();iniciarChecklistAuditoria();iniciarContato();iniciarLogin();iniciarDemoAntesDepois();iniciarQuizDiagnostico();const ano=document.getElementById('ano');if(ano)ano.textContent=new Date().getFullYear();});

var CATEGORIAS = {
  deslizar: "Deslizar",
  suave: "Suave",
  zoom: "Zoom",
  girar: "Girar e virar",
  elastico: "Elástico e pulo",
  especial: "Especial"
};
var SUAVE = "cubic-bezier(.22, 1, .36, 1)";

/* keyframes: o mesmo texto aparece na prévia e no código copiado */
var ANIMACOES = [
  /* Deslizar */
  {id:"subir", nome:"Subir", cat:"deslizar", demo:"cartao", timing:SUAVE,
   desc:"O clássico: o elemento surge de baixo para cima, aparecendo aos poucos. Serve para quase tudo.",
   keyframes:"  from { opacity: 0; transform: translateY(48px); }\n  to   { opacity: 1; transform: translateY(0); }"},
  {id:"descer", nome:"Descer", cat:"deslizar", demo:"titulo", timing:SUAVE,
   desc:"Desce de cima para o lugar. Ótimo para o título e o menu no topo da página.",
   keyframes:"  from { opacity: 0; transform: translateY(-48px); }\n  to   { opacity: 1; transform: translateY(0); }"},
  {id:"da-esquerda", nome:"Da esquerda", cat:"deslizar", demo:"titulo", timing:SUAVE,
   desc:"Entra deslizando da esquerda. Combine com “Da direita” em duas colunas lado a lado.",
   keyframes:"  from { opacity: 0; transform: translateX(-72px); }\n  to   { opacity: 1; transform: translateX(0); }"},
  {id:"da-direita", nome:"Da direita", cat:"deslizar", demo:"cartao", timing:SUAVE,
   desc:"Entra deslizando da direita, perfeito para a foto ou o cartão da coluna oposta.",
   keyframes:"  from { opacity: 0; transform: translateX(72px); }\n  to   { opacity: 1; transform: translateX(0); }"},
  {id:"diagonal", nome:"Diagonal", cat:"deslizar", demo:"foto", timing:SUAVE,
   desc:"Vem do canto inferior esquerdo em diagonal, com um ar mais dinâmico.",
   keyframes:"  from { opacity: 0; transform: translate(-56px, 56px); }\n  to   { opacity: 1; transform: translate(0, 0); }"},

  /* Suave */
  {id:"aparecer", nome:"Aparecer", cat:"suave", demo:"cartao", timing:"ease",
   desc:"Só o desvanecimento, sem movimento. O mais discreto de todos — elegante em textos longos.",
   keyframes:"  from { opacity: 0; }\n  to   { opacity: 1; }"},
  {id:"desfoque", nome:"Desfoque", cat:"suave", demo:"titulo", timing:"ease-out",
   desc:"Começa borrado e vai focando, como uma câmera ajustando. Lindo em títulos grandes.",
   keyframes:"  from { opacity: 0; filter: blur(16px); }\n  to   { opacity: 1; filter: blur(0); }"},
  {id:"foco", nome:"Foco aproximando", cat:"suave", demo:"foto", timing:SUAVE,
   desc:"Desfoque com uma leve aproximação, efeito de foto entrando em foco.",
   keyframes:"  from { opacity: 0; filter: blur(10px); transform: scale(1.08); }\n  to   { opacity: 1; filter: blur(0); transform: scale(1); }"},
  {id:"revelar", nome:"Revelar de baixo", cat:"suave", demo:"foto", timing:SUAVE,
   desc:"Uma “cortina” invisível revela o elemento de baixo para cima, sem ele se mover.",
   keyframes:"  from { opacity: 0; clip-path: inset(100% 0 0 0); }\n  to   { opacity: 1; clip-path: inset(0 0 0 0); }"},
  {id:"elevar", nome:"Elevar suave", cat:"suave", demo:"cartao", timing:SUAVE,
   desc:"Sobe só um pouquinho e cresce quase nada. Refinado para cartões e depoimentos.",
   keyframes:"  from { opacity: 0; transform: translateY(24px) scale(.97); }\n  to   { opacity: 1; transform: translateY(0) scale(1); }"},

  /* Zoom */
  {id:"zoom", nome:"Zoom", cat:"zoom", demo:"cartao", timing:SUAVE,
   desc:"Cresce do centro até o tamanho normal. Chama atenção sem exagerar.",
   keyframes:"  from { opacity: 0; transform: scale(.55); }\n  to   { opacity: 1; transform: scale(1); }"},
  {id:"zoom-saida", nome:"Zoom de saída", cat:"zoom", demo:"foto", timing:SUAVE,
   desc:"Começa grande e diminui até encaixar, como uma foto pousando na página.",
   keyframes:"  from { opacity: 0; transform: scale(1.45); }\n  to   { opacity: 1; transform: scale(1); }"},
  {id:"pop", nome:"Pop", cat:"zoom", demo:"botao", timing:"ease-out",
   desc:"Estoura um pouquinho além do tamanho e volta. Perfeito para botões e selos.",
   keyframes:"  0%   { opacity: 0; transform: scale(.5); }\n  70%  { opacity: 1; transform: scale(1.07); }\n  100% { opacity: 1; transform: scale(1); }"},
  {id:"crescer-canto", nome:"Crescer do canto", cat:"zoom", demo:"cartao", timing:"cubic-bezier(.34, 1.4, .64, 1)", origem:"bottom left",
   desc:"Nasce do canto inferior esquerdo e se expande, como um balãozinho abrindo.",
   keyframes:"  from { opacity: 0; transform: scale(0); }\n  to   { opacity: 1; transform: scale(1); }"},
  {id:"expandir", nome:"Expandir na horizontal", cat:"zoom", demo:"foto", timing:SUAVE, origem:"left center",
   desc:"Abre da esquerda para a direita, como uma faixa se desenrolando.",
   keyframes:"  from { opacity: 0; transform: scaleX(0); }\n  to   { opacity: 1; transform: scaleX(1); }"},

  /* Girar e virar */
  {id:"girar-leve", nome:"Girar leve", cat:"girar", demo:"cartao", timing:SUAVE,
   desc:"Sobe girando só um pouquinho até endireitar. Dá um toque divertido a cartões.",
   keyframes:"  from { opacity: 0; transform: translateY(36px) rotate(-10deg); }\n  to   { opacity: 1; transform: translateY(0) rotate(0); }"},
  {id:"virar-horizontal", nome:"Virar na horizontal", cat:"girar", demo:"cartao", timing:SUAVE,
   desc:"Vira como uma carta sendo mostrada, em 3D. Ótimo para cartões de preço e perfil.",
   keyframes:"  from { opacity: 0; transform: perspective(700px) rotateY(90deg); }\n  to   { opacity: 1; transform: perspective(700px) rotateY(0); }"},
  {id:"virar-vertical", nome:"Virar na vertical", cat:"girar", demo:"foto", timing:SUAVE, origem:"top center",
   desc:"Desdobra de cima para baixo, como uma placa pendurada caindo no lugar.",
   keyframes:"  from { opacity: 0; transform: perspective(700px) rotateX(-90deg); }\n  to   { opacity: 1; transform: perspective(700px) rotateX(0); }"},
  {id:"balancar", nome:"Balançar", cat:"girar", demo:"cartao", timing:"ease-out", origem:"top center",
   desc:"Entra balançando como um quadro pendurado, até parar. Charmoso em avisos e selos.",
   keyframes:"  0%   { opacity: 0; transform: rotate(14deg); }\n  40%  { opacity: 1; transform: rotate(-10deg); }\n  70%  { opacity: 1; transform: rotate(5deg); }\n  100% { opacity: 1; transform: rotate(0); }"},
  {id:"giro-completo", nome:"Giro completo", cat:"girar", demo:"selo", timing:SUAVE,
   desc:"Gira meia volta crescendo até parar de frente. Feito para selos, ícones e logos.",
   keyframes:"  from { opacity: 0; transform: rotate(-200deg) scale(.4); }\n  to   { opacity: 1; transform: rotate(0) scale(1); }"},

  /* Elástico e pulo */
  {id:"pulo", nome:"Pulo", cat:"elastico", demo:"botao", timing:"ease-out",
   desc:"Cai de cima e quica duas vezes até assentar, igual a uma bolinha.",
   keyframes:"  0%   { opacity: 0; transform: translateY(-90px); }\n  55%  { opacity: 1; transform: translateY(0); }\n  70%  { opacity: 1; transform: translateY(-22px); }\n  85%  { opacity: 1; transform: translateY(0); }\n  93%  { opacity: 1; transform: translateY(-8px); }\n  100% { opacity: 1; transform: translateY(0); }"},
  {id:"elastico", nome:"Elástico", cat:"elastico", demo:"cartao", timing:"ease-out",
   desc:"Estica e encolhe como borracha até firmar. Divertido em páginas leves e infantis.",
   keyframes:"  0%   { opacity: 0; transform: scale(.3); }\n  50%  { opacity: 1; transform: scale(1.12, .88); }\n  70%  { opacity: 1; transform: scale(.94, 1.05); }\n  85%  { opacity: 1; transform: scale(1.03, .98); }\n  100% { opacity: 1; transform: scale(1); }"},
  {id:"gelatina", nome:"Gelatina", cat:"elastico", demo:"botao", timing:"ease-out",
   desc:"Treme de ladinho como gelatina ao aparecer. Um charme em botões de chamada.",
   keyframes:"  0%   { opacity: 0; transform: scale(.5); }\n  35%  { opacity: 1; transform: scale(1.1, .9) skewX(-8deg); }\n  55%  { opacity: 1; transform: scale(.95, 1.05) skewX(6deg); }\n  75%  { opacity: 1; transform: scale(1.03, .98) skewX(-3deg); }\n  100% { opacity: 1; transform: scale(1) skewX(0); }"},
  {id:"quicar-lado", nome:"Quicar de lado", cat:"elastico", demo:"cartao", timing:"ease-out",
   desc:"Vem da esquerda quicando até parar no lugar, como quem chega deslizando.",
   keyframes:"  0%   { opacity: 0; transform: translateX(-110px); }\n  55%  { opacity: 1; transform: translateX(0); }\n  70%  { opacity: 1; transform: translateX(18px); }\n  85%  { opacity: 1; transform: translateX(0); }\n  93%  { opacity: 1; transform: translateX(6px); }\n  100% { opacity: 1; transform: translateX(0); }"},
  {id:"mola", nome:"Mola", cat:"elastico", demo:"cartao", timing:"cubic-bezier(.34, 1.8, .64, 1)",
   desc:"Sobe com impulso e passa um pouquinho do ponto, efeito de mola macia.",
   keyframes:"  from { opacity: 0; transform: translateY(64px); }\n  to   { opacity: 1; transform: translateY(0); }"},

  /* Especial */
  {id:"cascata", nome:"Cascata (lista)", cat:"especial", demo:"lista", timing:SUAVE, cascata:3,
   desc:"Os itens entram um depois do outro, em cascata. A classe vai no pai da lista.",
   keyframes:"  from { opacity: 0; transform: translateY(28px); }\n  to   { opacity: 1; transform: translateY(0); }"},
  {id:"cascata-grade", nome:"Cascata (grade)", cat:"especial", demo:"grade", timing:SUAVE, cascata:4,
   desc:"Grade de cartões surgindo um a um. Ideal para serviços, produtos e portfólio.",
   keyframes:"  from { opacity: 0; transform: translateY(16px) scale(.6); }\n  to   { opacity: 1; transform: translateY(0) scale(1); }"},
  {id:"cortina", nome:"Cortina", cat:"especial", demo:"foto", timing:SUAVE,
   desc:"Revela de cima para baixo como uma cortina abrindo, sem mover a foto.",
   keyframes:"  from { opacity: 1; clip-path: inset(0 0 100% 0); }\n  to   { opacity: 1; clip-path: inset(0 0 0 0); }"},
  {id:"circulo", nome:"Círculo", cat:"especial", demo:"foto", timing:SUAVE,
   desc:"Abre em círculo a partir do centro, como uma lente se abrindo sobre a foto.",
   keyframes:"  from { opacity: 1; clip-path: circle(0% at 50% 50%); }\n  to   { opacity: 1; clip-path: circle(75% at 50% 50%); }"},
  {id:"inclinar", nome:"Inclinar subindo", cat:"especial", demo:"titulo", timing:SUAVE,
   desc:"O título sobe inclinado e se endireita no caminho — bem moderno em capas de site.",
   keyframes:"  from { opacity: 0; transform: translateY(44px) skewY(7deg); }\n  to   { opacity: 1; transform: translateY(0) skewY(0); }"}
];

var estado = { busca:"", cat:"todas", modo:"rolar", duracao:0.8, aberta:null };
var grade = document.getElementById("grade");
var toastEl = document.getElementById("toast");
var toastTimer = null;

/* ----- prévia: gera o CSS das animações a partir dos mesmos dados do código copiado ----- */
(function gerarPrevia(){
  var css = "";
  ANIMACOES.forEach(function(a){
    css += "@keyframes pv-" + a.id + " {\n" + a.keyframes + "\n}\n";
    if (a.cascata){
      css += ".tocando-" + a.id + " > * { animation: pv-" + a.id + " var(--dur) " + a.timing + " both; }\n";
      for (var i = 2; i <= a.cascata; i++){
        css += ".tocando-" + a.id + " > *:nth-child(" + i + ") { animation-delay: " + ((i-1)*0.12).toFixed(2) + "s; }\n";
      }
    } else {
      css += ".tocando-" + a.id + " { animation: pv-" + a.id + " var(--dur) " + a.timing + " both; }\n";
      if (a.origem) css += ".tocando-" + a.id + " { transform-origin: " + a.origem + "; }\n";
    }
  });
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);
})();

function demoHTML(tipo){
  if (tipo === "titulo") return '<div class="demo-titulo">Bem-vindo ao<br><em>meu site</em></div>';
  if (tipo === "botao") return '<span class="demo-botao">Começar agora</span>';
  if (tipo === "selo") return '<div class="demo-selo"><svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg></div>';
  if (tipo === "foto") return '<div class="demo-foto"><svg viewBox="0 0 216 132" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c5cff"/><stop offset=".55" stop-color="#ff7a59"/><stop offset="1" stop-color="#ffb25e"/></linearGradient></defs><rect width="216" height="132" fill="url(#ceu)"/><circle cx="158" cy="42" r="17" fill="#ffe9b8"/><path d="M0 132 L58 66 L104 108 L140 78 L216 132 Z" fill="#2b2350" opacity=".85"/><path d="M0 132 L40 92 L92 132 Z" fill="#1c173d"/></svg></div>';
  if (tipo === "lista") return '<div class="demo-lista"><div><i>✓</i>Primeiro item</div><div><i>✓</i>Segundo item</div><div><i>✓</i>Terceiro item</div></div>';
  if (tipo === "grade") return '<div class="demo-grade"><div>1</div><div>2</div><div>3</div><div>4</div></div>';
  return '<div class="demo-card"><div class="demo-icone"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5z"/></svg></div><strong>Título do cartão</strong><span>Um textinho de exemplo para você ver o efeito acontecendo.</span></div>';
}

function tocar(el, a){
  if (!el) return;
  el.classList.remove("tocando-" + a.id);
  void el.offsetWidth;
  el.classList.add("tocando-" + a.id);
}

function semAcento(s){ return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(); }

var observador = new IntersectionObserver(function(entradas){
  entradas.forEach(function(e){
    var demo = e.target.querySelector(".demo-alvo");
    var a = ANIMACOES.filter(function(x){ return x.id === e.target.dataset.id; })[0];
    if (e.isIntersecting && a) tocar(demo, a);
  });
}, { threshold: 0.35 });

function render(){
  var termo = semAcento(estado.busca.trim());
  var lista = ANIMACOES.filter(function(a){
    if (estado.cat !== "todas" && a.cat !== estado.cat) return false;
    if (!termo) return true;
    return semAcento(a.nome + " " + a.desc + " " + CATEGORIAS[a.cat]).indexOf(termo) !== -1;
  });
  grade.innerHTML = "";
  if (!lista.length){
    grade.innerHTML = '<div class="empty"><h3>Nenhuma animação encontrada</h3><p>Tente outra palavra, como “zoom”, “subir” ou “pulo”.</p></div>';
    return;
  }
  lista.forEach(function(a){
    var card = document.createElement("article");
    card.className = "card";
    card.dataset.id = a.id;
    card.innerHTML =
      '<div class="stage"><div class="demo-alvo">' + demoHTML(a.demo) + '</div></div>' +
      '<div class="card-body">' +
        '<div class="card-top"><h3>' + a.nome + '</h3><span class="tag">' + CATEGORIAS[a.cat] + '</span></div>' +
        '<p>' + a.desc + '</p>' +
        '<div class="classe">classe: <b>.entra-' + a.id + '</b></div>' +
        '<div class="actions">' +
          '<button class="btn repetir" type="button"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg>Repetir</button>' +
          '<button class="btn copiar-css" type="button">Copiar CSS</button>' +
          '<button class="btn primary ver-codigo" type="button">Ver código</button>' +
        '</div>' +
      '</div>';
    var demo = card.querySelector(".demo-alvo");
    card.querySelector(".repetir").addEventListener("click", function(){ tocar(demo, a); });
    card.querySelector(".copiar-css").addEventListener("click", function(){ copiar(cssCode(a), "CSS de “" + a.nome + "” copiado!"); });
    card.querySelector(".ver-codigo").addEventListener("click", function(){ abrirModal(a); });
    grade.appendChild(card);
    observador.observe(card);
  });
}

/* ----- geração do código para copiar ----- */
function dur(){ return estado.duracao.toFixed(1) + "s"; }

function htmlCode(a){
  var c = "entra-" + a.id;
  if (a.demo === "titulo") return '<h1 class="' + c + '">Bem-vindo ao meu site</h1>';
  if (a.demo === "botao") return '<a class="botao ' + c + '" href="#">Começar agora</a>';
  if (a.demo === "foto") return '<img class="' + c + '" src="foto.jpg" alt="Descreva a foto aqui">';
  if (a.demo === "selo") return '<div class="selo ' + c + '">★</div>';
  if (a.demo === "lista") return '<ul class="' + c + '">\n  <li>Primeiro item</li>\n  <li>Segundo item</li>\n  <li>Terceiro item</li>\n</ul>';
  if (a.demo === "grade") return '<div class="grade ' + c + '">\n  <div class="item">1</div>\n  <div class="item">2</div>\n  <div class="item">3</div>\n  <div class="item">4</div>\n</div>';
  return '<div class="cartao ' + c + '">\n  <h2>Título do cartão</h2>\n  <p>Texto do cartão aqui.</p>\n</div>';
}

function cssCode(a){
  var c = ".entra-" + a.id;
  var linhas = ["/* Animação de entrada: " + a.nome + " */"];
  if (a.cascata){
    if (estado.modo === "rolar"){
      linhas.push(c + " > * { opacity: 0; }");
      linhas.push(c + ".visivel > * {");
    } else {
      linhas.push(c + " > * {");
    }
    linhas.push("  animation: entra-" + a.id + " " + dur() + " " + a.timing + " both;");
    linhas.push("}");
    var prefixo = estado.modo === "rolar" ? c + ".visivel" : c;
    for (var i = 2; i <= a.cascata; i++){
      linhas.push(prefixo + " > *:nth-child(" + i + ") { animation-delay: " + ((i-1)*0.12).toFixed(2) + "s; }");
    }
  } else if (estado.modo === "rolar"){
    linhas.push(c + " {");
    linhas.push("  opacity: 0;");
    if (a.origem) linhas.push("  transform-origin: " + a.origem + ";");
    linhas.push("}");
    linhas.push(c + ".visivel {");
    linhas.push("  animation: entra-" + a.id + " " + dur() + " " + a.timing + " both;");
    linhas.push("}");
  } else {
    linhas.push(c + " {");
    if (a.origem) linhas.push("  transform-origin: " + a.origem + ";");
    linhas.push("  animation: entra-" + a.id + " " + dur() + " " + a.timing + " both;");
    linhas.push("}");
  }
  linhas.push("@keyframes entra-" + a.id + " {");
  linhas.push(a.keyframes);
  linhas.push("}");
  return linhas.join("\n");
}

function jsCode(a){
  return [
    "// Faz a animação acontecer quando o elemento aparece na tela.",
    "// Cole antes do fechamento da tag body. Serve para todas as animações entra-*.",
    "const observador = new IntersectionObserver((entradas) => {",
    "  entradas.forEach((entrada) => {",
    "    if (entrada.isIntersecting) {",
    "      entrada.target.classList.add('visivel');",
    "      observador.unobserve(entrada.target);",
    "    }",
    "  });",
    "}, { threshold: 0.2 });",
    "",
    "document.querySelectorAll('[class*=\"entra-\"]')",
    "  .forEach((el) => observador.observe(el));"
  ].join("\n");
}

/* ----- copiar ----- */
function copiar(texto, mensagem){
  function ok(){ mostrarToast(mensagem || "Copiado! É só colar no seu código."); }
  if (navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(texto).then(ok, function(){ copiarFallback(texto); ok(); });
  } else { copiarFallback(texto); ok(); }
}
function copiarFallback(texto){
  var ta = document.createElement("textarea");
  ta.value = texto; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); } catch(e){}
  document.body.removeChild(ta);
}
function mostrarToast(msg){
  toastEl.textContent = msg;
  toastEl.classList.add("mostra");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ toastEl.classList.remove("mostra"); }, 2400);
}

/* ----- modal ----- */
var overlay = document.getElementById("overlay");
function blocoCodigo(titulo, codigo){
  var div = document.createElement("div");
  div.className = "codebox";
  div.innerHTML = '<div class="codebox-head"><span>' + titulo + '</span><button class="copy-btn" type="button">Copiar</button></div><pre></pre>';
  div.querySelector("pre").textContent = codigo;
  div.querySelector(".copy-btn").addEventListener("click", function(){ copiar(codigo, titulo + " copiado!"); });
  return div;
}
function abrirModal(a){
  estado.aberta = a;
  document.getElementById("modalTitulo").textContent = a.nome;
  document.getElementById("modalDesc").textContent = a.desc + " Classe: .entra-" + a.id;
  var stage = document.getElementById("modalStage");
  stage.innerHTML = '<div class="demo-scale"><div class="demo-alvo">' + demoHTML(a.demo) + "</div></div>";
  var caixa = document.getElementById("modalCodigos");
  caixa.innerHTML = "";
  caixa.appendChild(blocoCodigo("HTML", htmlCode(a)));
  caixa.appendChild(blocoCodigo("CSS", cssCode(a)));
  if (estado.modo === "rolar"){
    caixa.appendChild(blocoCodigo("JavaScript", jsCode(a)));
  } else {
    var aviso = document.createElement("div");
    aviso.className = "sem-js";
    aviso.textContent = "No modo “ao carregar” não precisa de JavaScript: a animação roda sozinha quando a página abre. Ideal para o título e a capa do site.";
    caixa.appendChild(aviso);
  }
  overlay.classList.add("aberto");
  document.body.style.overflow = "hidden";
  document.getElementById("fechar").focus();
  tocar(stage.querySelector(".demo-alvo"), a);
}
function fecharModal(){
  overlay.classList.remove("aberto");
  document.body.style.overflow = "";
  estado.aberta = null;
}
document.getElementById("fechar").addEventListener("click", fecharModal);
overlay.addEventListener("click", function(e){ if (e.target === overlay) fecharModal(); });
document.addEventListener("keydown", function(e){ if (e.key === "Escape" && overlay.classList.contains("aberto")) fecharModal(); });
document.getElementById("modalRepetir").addEventListener("click", function(){
  if (estado.aberta) tocar(document.querySelector("#modalStage .demo-alvo"), estado.aberta);
});
document.getElementById("copiarTudo").addEventListener("click", function(){
  var a = estado.aberta; if (!a) return;
  var tudo = "<!-- HTML -->\n" + htmlCode(a) + "\n\n/* CSS (cole no style.css) */\n" + cssCode(a);
  if (estado.modo === "rolar") tudo += "\n\n// JavaScript (cole antes do fechamento do body)\n" + jsCode(a);
  copiar(tudo, "Código completo de “" + a.nome + "” copiado!");
});

/* ----- controles ----- */
document.getElementById("totalStat").textContent = ANIMACOES.length;

var chipsEl = document.getElementById("chips");
function montarChips(){
  var defs = [{id:"todas", nome:"Todas", n:ANIMACOES.length}];
  Object.keys(CATEGORIAS).forEach(function(k){
    defs.push({id:k, nome:CATEGORIAS[k], n:ANIMACOES.filter(function(a){return a.cat===k;}).length});
  });
  chipsEl.innerHTML = "";
  defs.forEach(function(d){
    var b = document.createElement("button");
    b.className = "chip"; b.type = "button";
    b.setAttribute("aria-pressed", estado.cat === d.id ? "true" : "false");
    b.innerHTML = d.nome + "<small>" + d.n + "</small>";
    b.addEventListener("click", function(){ estado.cat = d.id; montarChips(); render(); });
    chipsEl.appendChild(b);
  });
}

document.getElementById("busca").addEventListener("input", function(e){
  estado.busca = e.target.value; render();
});

var btnRolar = document.getElementById("modoRolar");
var btnCarregar = document.getElementById("modoCarregar");
var modeNote = document.getElementById("modeNote");
function definirModo(modo){
  estado.modo = modo;
  btnRolar.setAttribute("aria-pressed", modo === "rolar" ? "true" : "false");
  btnCarregar.setAttribute("aria-pressed", modo === "carregar" ? "true" : "false");
  modeNote.innerHTML = modo === "rolar"
    ? "<b>Ao rolar a página:</b> o código inclui um JavaScript curtinho que dispara a animação quando o elemento aparece na tela. É o modo das seções do site."
    : "<b>Ao carregar:</b> só HTML + CSS, a animação roda assim que a página abre. É o modo da capa e do título principal.";
  if (estado.aberta) abrirModal(estado.aberta);
}
btnRolar.addEventListener("click", function(){ definirModo("rolar"); });
btnCarregar.addEventListener("click", function(){ definirModo("carregar"); });

var durInput = document.getElementById("duracao");
var durValor = document.getElementById("duracaoValor");
durInput.addEventListener("input", function(){
  estado.duracao = parseFloat(durInput.value);
  document.documentElement.style.setProperty("--dur", estado.duracao + "s");
  durValor.textContent = estado.duracao.toFixed(1).replace(".", ",") + "s";
});
durInput.addEventListener("change", function(){
  /* ao soltar o controle, repete as animações visíveis com o novo tempo */
  document.querySelectorAll(".card").forEach(function(card){
    var r = card.getBoundingClientRect();
    if (r.bottom > 0 && r.top < window.innerHeight){
      var a = ANIMACOES.filter(function(x){ return x.id === card.dataset.id; })[0];
      if (a) tocar(card.querySelector(".demo-alvo"), a);
    }
  });
  if (estado.aberta) abrirModal(estado.aberta);
});

document.getElementById("repetirTodas").addEventListener("click", function(){
  document.querySelectorAll(".card").forEach(function(card, i){
    var a = ANIMACOES.filter(function(x){ return x.id === card.dataset.id; })[0];
    if (!a) return;
    setTimeout(function(){ tocar(card.querySelector(".demo-alvo"), a); }, i * 90);
  });
});

document.getElementById("tema").addEventListener("click", function(){
  var atual = document.documentElement.getAttribute("data-theme");
  var escuroSistema = window.matchMedia("(prefers-color-scheme: dark)").matches;
  var ehEscuro = atual ? atual === "dark" : escuroSistema;
  document.documentElement.setAttribute("data-theme", ehEscuro ? "light" : "dark");
  document.getElementById("temaTexto").textContent = ehEscuro ? "Tema escuro" : "Tema claro";
});

document.querySelectorAll("[data-copy]").forEach(function(btn){
  btn.addEventListener("click", function(){
    var pre = document.getElementById("code-" + btn.dataset.copy);
    copiar(pre.textContent, "Trecho copiado!");
  });
});

montarChips();
definirModo("rolar");
render();

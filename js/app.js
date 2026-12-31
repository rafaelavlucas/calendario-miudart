// Liga os botões e a escolha das cores à imagem do calendário.

const porId = id => document.getElementById(id);

const canvas = porId('calendario');
const opcoes = porId('opcoes');
const avisos = porId('avisos');
const resumo = porId('resumo');
const botoesVista = document.querySelectorAll('[data-vista]');

const escolha = { ...COMBINACOES.claro, ...lerEndereco() };
const preferencias = lerPreferencias();
let vistaAtual = 'frente';
let ultimoDesenho = 0;

const TEXTOS = {
  pt: {
    titulo: 'Cores do calendário',
    nomeSite: 'Calendário Perpétuo Miudart',
    marcaTitulo: 'Calendário Perpétuo',
    idiomaLabel: 'Idioma',
    vista: 'Vista',
    vistas: { frente: 'Frente', tras: 'Trás', lado: 'De lado' },
    combinacoes: 'Combinações',
    claro: 'Claro',
    escuro: 'Escuro',
    acaso: 'Ao acaso',
    preferencias: 'Preferências',
    calendarEnglish: 'Calendário em inglês',
    weekSunday: 'Semana começa ao domingo',
    finalizar: 'Finalizar',
    resumoTitulo: 'O teu calendário',
    resumoDescricao: 'Tira um screenshot para guardares a tua escolha.',
    resumoPreferencias: 'Preferências escolhidas',
    resumoIdiomaCalendario: 'Idioma do calendário',
    resumoInicioSemana: 'Início da semana',
    portugues: 'Português',
    ingles: 'Inglês',
    segunda: 'Segunda-feira',
    domingo: 'Domingo',
    voltar: 'Voltar à personalização',
    resumoAlt: 'Calendário com as cores escolhidas',
    coresLabel: 'Escolhe as cores dos elementos do calendário',
    elementos: {
      painel: 'Painel',
      base: 'Base',
      grelha: 'Grelha',
      aneis: 'Anéis de datas especiais',
      hoje: 'Anel de hoje e moldura do mês',
    },
    cores: {
      branco: 'Branco',
      preto: 'Preto',
      cinza: 'Cinza',
      cyan: 'Azul Ciano',
      vermelho: 'Vermelho',
      amarelo: 'Amarelo',
      turquesa: 'Turquesa',
      roxo: 'Roxo',
      bege: 'Bege',
      laranja: 'Laranja',
      verdeEscuro: 'Verde Escuro',
      verde: 'Verde',
      verdeAlface: 'Verde Alface',
      rosaChoque: 'Rosa Choque',
    },
    avisos: {
      grelha: 'A grelha tem pouco contraste com o painel.',
      aneisGrelha: 'Os anéis têm pouco contraste com a grelha.',
      aneisPainel: 'Os anéis e a moldura do mês têm pouco contraste com o painel.',
      aneisIguais: 'O anel de hoje e os anéis de datas especiais devem ter cores diferentes.',
    },
    erroFicheiro: 'Para ver o calendário, abre esta página com o Live Server do VS Code.',
    erroRender: 'Não foi possível mostrar o calendário. Recarrega a página.',
  },
  en: {
    titulo: 'Calendar colours',
    nomeSite: 'Miudart Perpetual Calendar',
    marcaTitulo: 'Perpetual Calendar',
    idiomaLabel: 'Language',
    vista: 'View',
    vistas: { frente: 'Front', tras: 'Back', lado: 'Side' },
    combinacoes: 'Presets',
    claro: 'Light',
    escuro: 'Dark',
    acaso: 'Random',
    preferencias: 'Preferences',
    calendarEnglish: 'Calendar in English',
    weekSunday: 'Week starts on Sunday',
    finalizar: 'Finish',
    resumoTitulo: 'Your calendar',
    resumoDescricao: 'Take a screenshot to save your choice.',
    resumoPreferencias: 'Selected preferences',
    resumoIdiomaCalendario: 'Calendar language',
    resumoInicioSemana: 'Week starts',
    portugues: 'Portuguese',
    ingles: 'English',
    segunda: 'Monday',
    domingo: 'Sunday',
    voltar: 'Back to customisation',
    resumoAlt: 'Calendar in the selected colours',
    coresLabel: 'Choose the calendar element colours',
    elementos: {
      painel: 'Panel',
      base: 'Base',
      grelha: 'Grid',
      aneis: 'Special-date rings',
      hoje: "Today's ring and month frame",
    },
    cores: {
      branco: 'White',
      preto: 'Black',
      cinza: 'Grey',
      cyan: 'Cyan',
      vermelho: 'Red',
      amarelo: 'Yellow',
      turquesa: 'Turquoise',
      roxo: 'Purple',
      bege: 'Beige',
      laranja: 'Orange',
      verdeEscuro: 'Dark green',
      verde: 'Green',
      verdeAlface: 'Lime green',
      rosaChoque: 'Hot pink',
    },
    avisos: {
      grelha: 'The grid has low contrast against the panel.',
      aneisGrelha: 'The rings have low contrast against the grid.',
      aneisPainel: 'The rings and month frame have low contrast against the panel.',
      aneisIguais: "Today's ring and the special-date rings should have different colours.",
    },
    erroFicheiro: 'To view the calendar, open this page with VS Code Live Server.',
    erroRender: 'The calendar could not be displayed. Reload the page.',
  },
};

/* ---------- Endereço: guarda a escolha depois do # ---------- */

function lerEndereco() {
  const guardada = {};
  for (const [id, cor] of new URLSearchParams(location.hash.slice(1))) {
    if (Object.hasOwn(ELEMENTOS, id) && Object.hasOwn(CORES, cor)) guardada[id] = cor;
  }
  // Endereços antigos: a base tinha sempre a cor do painel.
  if (guardada.painel && !guardada.base) guardada.base = guardada.painel;
  return guardada;
}

function lerPreferencias() {
  const guardadas = new URLSearchParams(location.hash.slice(1));
  return {
    interface: guardadas.get('interface') === 'en' ? 'en' : 'pt',
    calendario: guardadas.get('calendario') === 'en' ? 'en' : 'pt',
    inicioSemana: guardadas.get('inicio') === 'domingo' ? 'domingo' : 'segunda',
  };
}

function guardarEndereco() {
  const endereco = new URLSearchParams(escolha);
  endereco.set('interface', preferencias.interface);
  endereco.set('calendario', preferencias.calendario);
  endereco.set('inicio', preferencias.inicioSemana);
  history.replaceState(null, '', '#' + endereco);
}

/* ---------- Lista de cores ---------- */

function criarOpcoes() {
  const textos = TEXTOS[preferencias.interface];
  opcoes.innerHTML = Object.entries(ELEMENTOS).map(([id]) => `
    <fieldset>
      <legend><span>${textos.elementos[id]}</span><output id="cor-${id}"></output></legend>
      <div class="cores">
        ${Object.entries(CORES).map(([cor, { hex }]) => `
          <label style="--cor: ${hex}" title="${textos.cores[cor]}">
            <input type="radio" name="${id}" value="${cor}" aria-label="${textos.cores[cor]}">
          </label>`).join('')}
      </div>
    </fieldset>`).join('');
}

function aplicarIdioma() {
  const textos = TEXTOS[preferencias.interface];
  document.documentElement.lang = preferencias.interface === 'en' ? 'en' : 'pt-PT';
  document.title = textos.nomeSite;
  porId('marca-nome').textContent = textos.marcaTitulo;
  porId('idioma-interface-label').textContent = textos.idiomaLabel;
  porId('idioma-interface').value = preferencias.interface;
  document.querySelector('.vista-botoes').setAttribute('aria-label', textos.vista);
  botoesVista.forEach(botao => {
    botao.textContent = textos.vistas[botao.dataset.vista];
  });
  document.querySelector('.combinacoes').setAttribute('aria-label', textos.combinacoes);
  porId('btn-claro').textContent = textos.claro;
  porId('btn-escuro').textContent = textos.escuro;
  porId('btn-acaso').textContent = textos.acaso;
  porId('preferencias-titulo').textContent = textos.preferencias;
  porId('calendar-english-label').textContent = textos.calendarEnglish;
  porId('week-sunday-label').textContent = textos.weekSunday;
  porId('cores-titulo').textContent = textos.titulo;
  porId('resumo-titulo').textContent = textos.resumoTitulo;
  porId('resumo-descricao').textContent = textos.resumoDescricao;
  porId('resumo-preferencias-titulo').textContent = textos.resumoPreferencias;
  porId('resumo-imagem').alt = textos.resumoAlt;
  porId('btn-finalizar').textContent = textos.finalizar;
  porId('btn-voltar').textContent = textos.voltar;
  opcoes.setAttribute('aria-label', textos.coresLabel);
  criarOpcoes();
  atualizar();
}

function atualizarOpcoesIdioma() {
  const compacto = window.matchMedia('(max-width: 760px)').matches;
  for (const opcao of porId('idioma-interface').options) {
    opcao.textContent = compacto ? opcao.dataset.curto : opcao.dataset.completo;
  }
}

/* ---------- Avisos ---------- */

function luminosidade(cor) {
  const [r, g, b] = hexParaLinear(CORES[cor].hex);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contraste(corA, corB) {
  const a = luminosidade(corA);
  const b = luminosidade(corB);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

// Componentes a e b do OKLab: o tom da cor, sem contar com o brilho.
function tom(cor) {
  const [r, g, b] = hexParaLinear(CORES[cor].hex);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

// Duas cores só não se destacam se forem parecidas no brilho e também no tom.
function confundemSe(corA, corB) {
  const [a1, b1] = tom(corA);
  const [a2, b2] = tom(corB);
  return contraste(corA, corB) < 1.3 && Math.hypot(a1 - a2, b1 - b2) < 0.22;
}

function listarAvisos({ painel, grelha, aneis, hoje }) {
  const textos = TEXTOS[preferencias.interface].avisos;
  const lista = [];
  if (confundemSe(grelha, painel)) lista.push(textos.grelha);
  if (confundemSe(aneis, grelha) || confundemSe(hoje, grelha)) lista.push(textos.aneisGrelha);
  if (confundemSe(aneis, painel) || confundemSe(hoje, painel)) lista.push(textos.aneisPainel);
  if (aneis === hoje) lista.push(textos.aneisIguais);
  return lista;
}

/* ---------- Atualizar a página ---------- */

function atualizar() {
  const textos = TEXTOS[preferencias.interface];
  for (const id in ELEMENTOS) {
    porId(`cor-${id}`).textContent = textos.cores[escolha[id]];
    opcoes.elements[id].value = escolha[id];
  }

  porId('idioma-interface').value = preferencias.interface;
  porId('calendar-english').checked = preferencias.calendario === 'en';
  porId('week-sunday').checked = preferencias.inicioSemana === 'domingo';

  for (const [nome, combinacao] of Object.entries(COMBINACOES)) {
    const emUso = Object.keys(ELEMENTOS).every(id => escolha[id] === combinacao[id]);
    porId(`btn-${nome}`).setAttribute('aria-pressed', emUso);
  }

  avisos.textContent = listarAvisos(escolha).join(' ');
  guardarEndereco();
  desenhar();
}

async function desenhar() {
  const desenho = ++ultimoDesenho;
  const vista = vistaAtual;
  const textos = TEXTOS[preferencias.interface];
  try {
    const camadas = await carregarVista(vista, preferencias.calendario, preferencias.inicioSemana);
    if (desenho !== ultimoDesenho) return; // entretanto a pessoa mudou de vista ou de cor
    pintar(camadas, canvas, escolha);
    canvas.setAttribute('aria-label', `${textos.resumoAlt}: ${textos.vistas[vista]}`);
  } catch (erro) {
    console.error(erro);
    avisos.textContent = location.protocol === 'file:'
      ? textos.erroFicheiro
      : textos.erroRender;
  }
}

function mudarVista(vista) {
  vistaAtual = vista;
  botoesVista.forEach(botao => botao.setAttribute('aria-pressed', botao.dataset.vista === vista));
  desenhar();
}

function aplicarCombinacao(combinacao) {
  Object.assign(escolha, combinacao);
  atualizar();
}

// Sorteia até encontrar uma combinação sem avisos. A base fica da cor do painel ou da grelha.
function combinacaoAoAcaso() {
  const cores = Object.keys(CORES);
  const sortear = () => cores[Math.floor(Math.random() * cores.length)];
  let c;
  do {
    c = Object.fromEntries(Object.keys(ELEMENTOS).map(id => [id, sortear()]));
    c.base = Math.random() < 0.5 ? c.painel : c.grelha;
  } while (listarAvisos(c).length > 0);
  return c;
}

/* ---------- Resumo ---------- */

async function abrirResumo() {
  const textos = TEXTOS[preferencias.interface];
  porId('resumo-imagem').src = await criarImagemResumo(escolha, preferencias.calendario, preferencias.inicioSemana);
  porId('resumo-lista').innerHTML = Object.entries(ELEMENTOS).map(([id]) => {
    const cor = CORES[escolha[id]];
    return `<div><i class="amostra" style="--cor: ${cor.hex}"></i><dt>${textos.elementos[id]}</dt><dd>${textos.cores[escolha[id]]}</dd></div>`;
  }).join('');
  porId('resumo-preferencias').innerHTML = [
    [textos.resumoIdiomaCalendario, preferencias.calendario === 'en' ? textos.ingles : textos.portugues],
    [textos.resumoInicioSemana, preferencias.inicioSemana === 'domingo' ? textos.domingo : textos.segunda],
  ].map(([nome, valor]) => `<div><dt>${nome}</dt><dd>${valor}</dd></div>`).join('');
  resumo.showModal();
}

/* ---------- Arranque ---------- */

opcoes.addEventListener('change', evento => {
  escolha[evento.target.name] = evento.target.value;
  atualizar();
});

for (const [nome, combinacao] of Object.entries(COMBINACOES)) {
  porId(`btn-${nome}`).addEventListener('click', () => aplicarCombinacao(combinacao));
}
porId('btn-acaso').addEventListener('click', () => aplicarCombinacao(combinacaoAoAcaso()));
porId('btn-finalizar').addEventListener('click', abrirResumo);
porId('btn-voltar').addEventListener('click', () => resumo.close());
botoesVista.forEach(botao => botao.addEventListener('click', () => mudarVista(botao.dataset.vista)));
window.addEventListener('resize', atualizarOpcoesIdioma);
porId('idioma-interface').addEventListener('change', evento => {
  preferencias.interface = evento.target.value;
  aplicarIdioma();
});
porId('preferencias').addEventListener('change', evento => {
  if (evento.target.id === 'calendar-english') {
    preferencias.calendario = evento.target.checked ? 'en' : 'pt';
    atualizar();
  } else if (evento.target.id === 'week-sunday') {
    preferencias.inicioSemana = evento.target.checked ? 'domingo' : 'segunda';
    atualizar();
  }
});

atualizarOpcoesIdioma();
aplicarIdioma();
mudarVista('frente');

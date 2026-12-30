// Desenha o calendário com as cores escolhidas.
//
// Cada imagem tem 8 camadas em tons de cinza, empilhadas na vertical:
// primeiro o fundo e depois a luz que cada parte recebe, pela ordem de PARTES.
// A cor final de cada ponto é: fundo + soma de (cor do elemento x luz do elemento).

const LARGURA = 1400;
const ALTURA = 1120;
const PONTOS = LARGURA * ALTURA;

// Ordem das camadas guardadas nas imagens: não mudar.
const PARTES = ['painel', 'letras', 'grelha', 'semana', 'aneis', 'hoje', 'base'];
const CAMADAS = 1 + PARTES.length;

// Aumenta este número quando trocares as imagens, para o browser não usar as antigas.
const VERSAO_IMAGENS = 2;

// As contas fazem-se em luz linear; estas tabelas convertem de e para sRGB.
const paraLinear = v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const paraSrgb = v => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);

const PRECISAO = 4096;
const TABELA_LINEAR = Float32Array.from({ length: 256 }, (_, i) => paraLinear(i / 255));
const TABELA_SRGB = Uint8ClampedArray.from(
  { length: PRECISAO + 1 },
  (_, i) => 255 * paraSrgb(i / PRECISAO) + 0.5,
);

// '#rrggbb' -> [r, g, b] em luz linear
function hexParaLinear(hex) {
  return [1, 3, 5].map(i => paraLinear(parseInt(hex.slice(i, i + 2), 16) / 255));
}

// Tom do fundo (#c9cccb). O brilho vem da própria imagem.
const TOM_FUNDO = (() => {
  const rgb = hexParaLinear('#c9cccb');
  const media = (rgb[0] + rgb[1] + rgb[2]) / 3;
  return rgb.map(v => v / media);
})();

const vistasCarregadas = {};

// Carrega uma vista uma só vez para cada idioma e início de semana.
function carregarVista(vista, idioma, semana) {
  const chave = `${idioma}-${semana}-${vista}`;
  if (!vistasCarregadas[chave]) {
    vistasCarregadas[chave] = lerCamadas(`imagens/camadas/${idioma}-${semana}/${vista}.webp?v=${VERSAO_IMAGENS}`);
  }
  return vistasCarregadas[chave];
}

async function lerCamadas(caminho) {
  const imagem = new Image();
  await new Promise((resolve, reject) => {
    imagem.onload = resolve;
    imagem.onerror = () => reject(new Error(`Não foi possível carregar ${caminho}`));
    imagem.src = caminho;
  });

  const tela = document.createElement('canvas');
  tela.width = LARGURA;
  tela.height = ALTURA * CAMADAS;
  const contexto = tela.getContext('2d', { willReadFrequently: true });
  contexto.drawImage(imagem, 0, 0);

  // Falha se a página for aberta com duplo clique (file://): é preciso um servidor local.
  const rgba = contexto.getImageData(0, 0, tela.width, tela.height).data;
  const camadas = new Uint8Array(PONTOS * CAMADAS);
  for (let i = 0; i < camadas.length; i++) camadas[i] = rgba[i * 4];
  return camadas;
}

// Pinta as camadas num canvas. escolha = { painel: 'branco', base: 'cinza', ... }
function pintar(camadas, canvas, escolha) {
  const contexto = canvas.getContext('2d');
  const resultado = contexto.createImageData(LARGURA, ALTURA);
  const saida = resultado.data;
  const coresPartes = juntarTextos(escolha);
  const cores = PARTES.map(parte => hexParaLinear(CORES[coresPartes[parte]].hex));
  const converter = v => TABELA_SRGB[Math.min(PRECISAO, (v * PRECISAO + 0.5) | 0)];

  for (let i = 0; i < PONTOS; i++) {
    const fundo = TABELA_LINEAR[camadas[i]];
    let r = fundo * TOM_FUNDO[0];
    let g = fundo * TOM_FUNDO[1];
    let b = fundo * TOM_FUNDO[2];

    for (let c = 0; c < cores.length; c++) {
      const valor = camadas[i + PONTOS * (c + 1)];
      if (valor === 0) continue;
      const luz = TABELA_LINEAR[valor];
      r += cores[c][0] * luz;
      g += cores[c][1] * luz;
      b += cores[c][2] * luz;
    }

    const p = i * 4;
    saida[p] = converter(r);
    saida[p + 1] = converter(g);
    saida[p + 2] = converter(b);
    saida[p + 3] = 255;
  }

  contexto.putImageData(resultado, 0, 0);
}

// Imagem do calendário visto de frente, para o resumo.
async function criarImagemResumo(escolha, idioma, semana) {
  const canvas = document.createElement('canvas');
  canvas.width = LARGURA;
  canvas.height = ALTURA;
  pintar(await carregarVista('frente', idioma, semana), canvas, escolha);
  return canvas.toDataURL('image/png');
}

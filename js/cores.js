// Cores, elementos e combinações. É aqui que se muda o que a pessoa pode escolher.

// Filamentos disponíveis. Se mudares a quantidade, acerta o repeat(7, 1fr) de .cores no CSS.
// texto: cor das letras impressas por cima desta cor ('branco' ou 'preto').
const CORES = {
  branco:   { nome: 'Branco',     hex: '#ffffff', texto: 'preto' },
  bege:     { nome: 'Bege',       hex: '#f7e6de', texto: 'preto' },
  cinza:    { nome: 'Cinza',      hex: '#8e9089', texto: 'branco' },
  preto:    { nome: 'Preto',      hex: '#1d1e20', texto: 'branco' },
  roxo:     { nome: 'Roxo',       hex: '#5e43b7', texto: 'branco' },
  cyan:     { nome: 'Azul Ciano', hex: '#0086d6', texto: 'branco' },
  turquesa: { nome: 'Turquesa',   hex: '#00b1b7', texto: 'preto' },
  verdeEscuro: { nome: 'Verde Escuro', hex: '#1e5b3a', texto: 'branco' },
  verde:       { nome: 'Verde',        hex: '#00ae42', texto: 'branco' },
  verdeAlface: { nome: 'Verde Alface', hex: '#becf00', texto: 'preto' },
  amarelo:  { nome: 'Amarelo',    hex: '#fec600', texto: 'preto' },
  laranja:  { nome: 'Laranja',    hex: '#ff6a13', texto: 'branco' },
  vermelho: { nome: 'Vermelho',   hex: '#c12e1f', texto: 'branco' },
  rosaChoque: { nome: 'Rosa Choque', hex: '#f5547c', texto: 'preto' },
};

// Partes do calendário que a pessoa pode escolher, pela ordem em que aparecem na página.
// Os textos (dias, meses e dias da semana) não estão aqui: a cor deles é automática.
const ELEMENTOS = {
  painel: 'Painel',
  base:   'Base',
  grelha: 'Grelha',
  aneis:  'Anéis de datas especiais',
  hoje:   'Anel de hoje e moldura do mês',
};

// A página abre com a combinação "claro".
const COMBINACOES = {
  claro: {
    painel: 'branco',
    base: 'cinza',
    grelha: 'cinza',
    aneis: 'preto',
    hoje: 'vermelho',
  },
  escuro: {
    painel: 'preto',
    base: 'preto',
    grelha: 'cinza',
    aneis: 'branco',
    hoje: 'vermelho',
  },
};

// Junta à escolha a cor dos textos: os dias e os meses dependem do painel,
// os dias da semana dependem da grelha.
function juntarTextos(escolha) {
  return {
    ...escolha,
    letras: CORES[escolha.painel].texto,
    semana: CORES[escolha.grelha].texto,
  };
}

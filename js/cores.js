// Cores, elementos e combinações. É aqui que se muda o que a pessoa pode escolher.

// Filamentos disponíveis. Se mudares a quantidade, acerta o repeat(8, 1fr) de .cores no CSS.
// texto: cor das letras impressas por cima desta cor ('branco' ou 'preto').
const CORES = {
  branco:   { nome: 'Branco',     hex: '#ffffff', texto: 'preto' },
  preto:    { nome: 'Preto',      hex: '#1d1e20', texto: 'branco' },
  cinza:    { nome: 'Cinza',      hex: '#8b8f92', texto: 'branco' },
  cyan:     { nome: 'Azul Ciano', hex: '#00a0dd', texto: 'preto' },
  vermelho: { nome: 'Vermelho',   hex: '#d92b1c', texto: 'branco' },
  amarelo:  { nome: 'Amarelo',    hex: '#f6cf1f', texto: 'preto' },
  alperce:  { nome: 'Alperce',    hex: '#f7ab78', texto: 'preto' },
  turquesa: { nome: 'Turquesa',   hex: '#00b1b7', texto: 'preto' },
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

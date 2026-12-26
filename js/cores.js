// Cores, elementos e combinações. É aqui que se muda o que a pessoa pode escolher.

// Filamentos disponíveis. Se mudares a quantidade, acerta o repeat(8, 1fr) de .cores no CSS.
const CORES = {
  branco:   { nome: 'Branco',   hex: '#ffffff' },
  preto:    { nome: 'Preto',    hex: '#1d1e20' },
  cinza:    { nome: 'Cinza',    hex: '#8b8f92' },
  cyan:     { nome: 'Azul Ciano', hex: '#00a0dd' },
  vermelho: { nome: 'Vermelho', hex: '#d92b1c' },
  amarelo:  { nome: 'Amarelo',  hex: '#f6cf1f' },
  alperce:  { nome: 'Alperce',  hex: '#f7ab78' },
  turquesa: { nome: 'Turquesa', hex: '#12b3ab' },
};

// Partes do calendário. Podes mudar os nomes, mas não a ordem nem a quantidade:
// correspondem às camadas guardadas nas imagens.
const ELEMENTOS = {
  painel: 'Painel e base',
  letras: 'Dias e meses',
  grelha: 'Grelha',
  semana: 'Letras da grelha',
  aneis:  'Anéis de datas especiais',
  hoje:   'Anel de hoje e moldura do mês',
};

// A página abre com a combinação "claro".
const COMBINACOES = {
  claro: {
    painel: 'branco',
    letras: 'preto',
    grelha: 'cinza',
    semana: 'branco',
    aneis: 'preto',
    hoje: 'vermelho',
  },
  escuro: {
    painel: 'preto',
    letras: 'branco',
    grelha: 'cinza',
    semana: 'branco',
    aneis: 'branco',
    hoje: 'vermelho',
  },
};

/*
 * CATÁLOGO DE PRODUTOS — edite aqui para adicionar/remover peças.
 *
 * Campos:
 *   id        identificador único (texto, sem espaços)
 *   nome      nome do produto
 *   categoria um dos ids de CATEGORIAS abaixo
 *   marca     marca (opcional)
 *   aplicacao veículos compatíveis (opcional)
 *   preco     número em reais (ex.: 89.9). Use null para "Consultar preço"
 *   imagem    caminho/URL da foto (opcional). Sem foto, aparece o ícone da categoria
 *   destaque  true para mostrar o selo "Destaque"
 *
 * Os preços abaixo são EXEMPLOS — substitua pelos valores reais da loja.
 */

const CATEGORIAS = [
  { id: "motor",      nome: "Motor",       icone: "🔧" },
  { id: "freios",     nome: "Freios",      icone: "🛑" },
  { id: "suspensao",  nome: "Suspensão",   icone: "🔩" },
  { id: "eletrica",   nome: "Elétrica",    icone: "🔋" },
  { id: "filtros",    nome: "Filtros e Óleo", icone: "🛢️" },
  { id: "iluminacao", nome: "Iluminação",  icone: "💡" },
  { id: "acessorios", nome: "Acessórios",  icone: "🚗" },
];

const PRODUTOS = [
  { id: "kit-correia",    nome: "Kit correia dentada + tensor", categoria: "motor", marca: "Contitech", aplicacao: "VW Gol / Fox / Voyage 1.0 e 1.6", preco: 289.9, destaque: true },
  { id: "bomba-agua",     nome: "Bomba d'água", categoria: "motor", marca: "Urba", aplicacao: "Fiat Palio / Uno / Siena Fire", preco: 129.9 },
  { id: "vela-ignicao",   nome: "Jogo de velas de ignição (4 un.)", categoria: "motor", marca: "NGK", aplicacao: "Diversos modelos 1.0 a 2.0", preco: 99.9 },
  { id: "junta-cabecote", nome: "Junta do cabeçote", categoria: "motor", marca: "Sabó", aplicacao: "Chevrolet Onix / Prisma 1.4", preco: null },

  { id: "pastilha-diant", nome: "Pastilha de freio dianteira", categoria: "freios", marca: "Cobreq", aplicacao: "HB20 / Onix / Ka / Gol", preco: 79.9, destaque: true },
  { id: "disco-freio",    nome: "Par de discos de freio ventilados", categoria: "freios", marca: "Fremax", aplicacao: "Fiat Argo / Cronos", preco: 259.9 },
  { id: "fluido-freio",   nome: "Fluido de freio DOT 4 – 500 ml", categoria: "freios", marca: "Bosch", aplicacao: "Universal", preco: 34.9 },
  { id: "lona-freio",     nome: "Lona / sapata de freio traseira", categoria: "freios", marca: "Fras-le", aplicacao: "VW Gol / Voyage / Saveiro", preco: 89.9 },

  { id: "amortecedor",    nome: "Amortecedor dianteiro (par)", categoria: "suspensao", marca: "Cofap", aplicacao: "Fiat Palio / Strada", preco: 399.9, destaque: true },
  { id: "bandeja",        nome: "Bandeja de suspensão com pivô", categoria: "suspensao", marca: "Nakata", aplicacao: "Chevrolet Celta / Prisma", preco: 169.9 },
  { id: "kit-batente",    nome: "Kit batente + coifa do amortecedor", categoria: "suspensao", marca: "Axios", aplicacao: "VW Gol G5 / G6", preco: 59.9 },
  { id: "terminal-dir",   nome: "Terminal de direção", categoria: "suspensao", marca: "Viemar", aplicacao: "Ford Ka / Fiesta", preco: null },

  { id: "bateria-60",     nome: "Bateria 60Ah", categoria: "eletrica", marca: "Moura", aplicacao: "Diversos modelos", preco: 519.9, destaque: true },
  { id: "alternador",     nome: "Alternador remanufaturado", categoria: "eletrica", marca: "Bosch", aplicacao: "Consulte aplicação", preco: null },
  { id: "motor-partida",  nome: "Motor de partida", categoria: "eletrica", marca: "Valeo", aplicacao: "Fiat Fire 1.0 / 1.4", preco: null },
  { id: "bobina",         nome: "Bobina de ignição", categoria: "eletrica", marca: "Magneti Marelli", aplicacao: "VW / Fiat / GM", preco: 189.9 },

  { id: "kit-filtros",    nome: "Kit filtros (óleo, ar, combustível, cabine)", categoria: "filtros", marca: "Tecfil", aplicacao: "Consulte aplicação", preco: 119.9, destaque: true },
  { id: "oleo-5w30",      nome: "Óleo de motor 5W30 sintético – 1 L", categoria: "filtros", marca: "Mobil", aplicacao: "Universal", preco: 44.9 },
  { id: "aditivo-rad",    nome: "Aditivo para radiador – 1 L", categoria: "filtros", marca: "Paraflu", aplicacao: "Universal", preco: 29.9 },

  { id: "lampada-led",    nome: "Lâmpada LED H4 / H7 (par)", categoria: "iluminacao", marca: "Philips", aplicacao: "Universal", preco: 149.9 },
  { id: "farol-milha",    nome: "Farol de milha", categoria: "iluminacao", marca: "Arteb", aplicacao: "Consulte aplicação", preco: null },
  { id: "lanterna-tras",  nome: "Lanterna traseira", categoria: "iluminacao", marca: "Fitam", aplicacao: "Consulte aplicação", preco: null },

  { id: "tapete",         nome: "Jogo de tapetes de borracha", categoria: "acessorios", marca: "—", aplicacao: "Universal", preco: 69.9 },
  { id: "capa-volante",   nome: "Capa de volante", categoria: "acessorios", marca: "—", aplicacao: "Universal", preco: 39.9 },
  { id: "palheta",        nome: "Palhetas limpador (par)", categoria: "acessorios", marca: "Bosch", aplicacao: "Diversos modelos", preco: 64.9 },
  { id: "multimidia",     nome: "Central multimídia 7\" Android", categoria: "acessorios", marca: "—", aplicacao: "Universal 2 DIN", preco: 699.9, destaque: true },
];

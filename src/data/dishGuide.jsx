// Plain-language "what is it" note shown inside each dish card.
const entries = [
  {
    match: ["gyoza"],
    term: "Gyoza",
    es: "Empanadilla japonesa de masa fina, sellada a la plancha y terminada al vapor.",
    pt: "Pastelzinho japonês de massa fina, selado na chapa e finalizado no vapor.",
  },
  {
    match: ["siomai"],
    term: "Siomai",
    es: "Dumpling abierto de origen chino-filipino, relleno de cerdo o camarón, cocido al vapor.",
    pt: "Dumpling aberto de origem chino-filipina, recheado de porco ou camarão, no vapor.",
  },
  {
    match: ["siopao"],
    term: "Siopao",
    es: "Pan blanco esponjoso al vapor, relleno de cerdo o pollo. Se come con la mano.",
    pt: "Pão branco fofinho no vapor, recheado de porco ou frango. Come-se com a mão.",
  },
  {
    match: ["xiao long bao"],
    term: "Xiao Long Bao",
    es: "Dumpling de sopa shanghainés: dentro del envoltorio hay caldo caliente que se bebe al primer mordisco.",
    pt: "Dumpling de sopa de Xangai: dentro da massa vem caldo quente, bebido na primeira mordida.",
  },
  {
    match: ["har gow"],
    term: "Har Gow",
    es: "Dumpling cantonés de camarón con envoltura translúcida y elástica.",
    pt: "Dumpling cantonês de camarão com massa translúcida e elástica.",
  },
  {
    match: ["wonton"],
    term: "Wonton",
    es: "Pasta fina rellena de cerdo y camarón; acá se sirve frito y crujiente.",
    pt: "Massa fina recheada de porco e camarão; aqui servimos frito e crocante.",
  },
  {
    match: ["lumpia", "arrolladito"],
    term: "Lumpia",
    es: "Arrolladito primavera filipino de masa muy fina, frito al momento. Se moja en salsa agridulce.",
    pt: "Rolinho primavera filipino de massa bem fina, frito na hora. Vai com molho agridoce.",
  },
  {
    match: ["adobo"],
    term: "Adobo",
    es: "El plato nacional filipino: carne estofada en soja, vinagre, ajo y laurel.",
    pt: "O prato nacional filipino: carne cozida em soja, vinagre, alho e louro.",
  },
  {
    match: ["tocilog", "tapsilog", "silog"],
    term: "Silog",
    es: "Plato completo: arroz al vapor, huevo frito y una carne (tocino dulce o tapa de res marinada).",
    pt: "Prato completo: arroz no vapor, ovo frito e uma carne (bacon doce ou tapa de boi marinada).",
  },
  {
    match: ["tonkatsu", "torikatsu", "katsu"],
    term: "Katsu",
    es: "Milanesa japonesa de cerdo o pollo, con pan rallado grueso y salsa tonkatsu.",
    pt: "Milanesa japonesa de porco ou frango, com farinha panko e molho tonkatsu.",
  },
  {
    match: ["lechon"],
    term: "Lechon Kawali",
    es: "Panceta de cerdo frita con piel crocante, servida con salsa de hígado.",
    pt: "Barriga de porco frita com pele crocante, servida com molho de fígado.",
  },
];

const normalize = (s = "") =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export const guideFor = (name) => {
  const n = normalize(name);
  return entries.find((e) => e.match.some((m) => n.includes(m))) || null;
};
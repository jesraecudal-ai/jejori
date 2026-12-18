// Spanish (Uruguay) content for the Montevideo SEO pages.
import { operations } from "@/data/operations";

export const SITE = {
  name: "Jejori Asian Haus",
  url: "https://jejori.com",
  logo: "https://media.base44.com/images/public/69f7a7217f4aea931ae30c1c/28f4dca2e_JEJORILOGO1.png",
  ogImage:
    "https://media.base44.com/images/public/69f7a7217f4aea931ae30c1c/712f804fc180e5ba2147247a93ea4d07_generated_image.png",
  phoneDisplay: "097 282 938",
  phoneTel: "+59897282938",
  whatsapp: "https://wa.me/59897282938",
  whatsappOrder:
    "https://wa.me/59897282938?text=Hola%20Jejori%2C%20quiero%20hacer%20un%20pre-pedido%20para%20retirar",
  street: "Av. Uruguay 1453",
  locality: "Montevideo",
  region: "Montevideo",
  country: "UY",
  hours: "Todos los días · 11:00 – 23:00",
  hoursSchema: "Mo-Su 11:00-23:00",
  instagram: "https://instagram.com/jejori_uruguay",
  tiktok: "https://tiktok.com/@jejori_uruguay",
  pedidosya: operations.uruguai.orderUrl,
  openedNote: "Pre-pedidos abiertos · aún no abierto al público",
  rappi: "https://www.rappi.com.uy/",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Av.+Uruguay+1453,+Montevideo,+Uruguay",
  mapEmbed:
    "https://maps.google.com/maps?q=Av.%20Uruguay%201453%2C%20Montevideo%2C%20Uruguay&z=16&output=embed",
};

export const HOME = {
  title: "Dim Sum en Montevideo | Jejori Asian Haus",
  description:
    "Dim sum artesanal y comida filipina en el Centro de Montevideo. Pre-pedidos para delivery por PedidosYa o Rappi y retiro por WhatsApp. Aún no abrimos al público.",
  h1: "Dim sum artesanal y comida filipina en Montevideo",
  heroImage: "https://media.base44.com/images/public/69f7a7217f4aea931ae30c1c/9dc10e0eb_jejoriuruguay.jpg",
  heroAlt: "Mesa de dim sum de Jejori Asian Haus en Montevideo con dumplings al vapor",
  intro: [
    "Jejori Asian Haus es una casa de dim sum y cocina filipina en el Centro de Montevideo. Nacimos en una cocina familiar, con recetas que pasaron de mano en mano antes de llegar a Brasil y ahora a Uruguay. Todo lo que servimos se arma a mano cada día: gyozas, siomai, siopao, xiao long bao y arrolladitos de cerdo.",
    "Nos vas a encontrar en Av. Uruguay 1453, a pasos del Centro. Todavía no abrimos al público: tomamos pre-pedidos para delivery por PedidosYa o Rappi, y para retirar en el local coordinando día y horario por WhatsApp. La idea es simple: dim sum fresco, hecho el mismo día, sin esperar una ocasión especial.",
    "Nuestra cocina mezcla tres influencias que conviven en la mesa filipina: la china del vapor y los dumplings, la japonesa del gyoza y la filipina del adobo, el siopao y la lumpia. El resultado es un menú corto, honesto y pensado para compartir en el centro de la mesa.",
  ],
};

export const dishes = [
  {
    slug: "gyozas",
    path: "/gyozas",
    navLabel: "Gyozas",
    title: "Gyozas en Montevideo | Jejori Asian Haus",
    description:
      "Gyozas artesanales hechas a mano en el Centro de Montevideo: cerdo y repollo, base crocante y salsa de soja, vinagre y jengibre. Pedí por PedidosYa o Rappi.",
    h1: "Gyozas artesanales en Montevideo",
    menuName: "Gyozas de cerdo y repollo",
    image: "https://media.base44.com/images/public/69f7a7217f4aea931ae30c1c/710564c53_Gyoza.jpg",
    imageAlt: "Gyozas de cerdo y repollo doradas a la sartén de Jejori en Montevideo",
    lead: "Base crocante, relleno jugoso y una masa sellada a mano. Así son las gyozas de Jejori, hechas cada día en el Centro de Montevideo.",
    paragraphs: [
      "Cada gyoza de Jejori se arma a mano en nuestra cocina del Centro de Montevideo. Estiramos la masa fina, la rellenamos con cerdo y repollo sazonados con jengibre, ajo y un toque de salsa de soja, y sellamos pieza por pieza para que el jugo se quede adentro. Después van a la sartén caliente: base crocante, resto tierno y jugoso.",
      "Las servimos con nuestra mezcla de soja, vinagre de arroz, aceite de sésamo y jengibre fresco. Si te gusta el picante, pedí el aceite de ajo con ají al costado: levanta el sabor sin taparlo. Es el acompañamiento que más nos piden en Montevideo.",
      "¿Para cuántos pedís? Calculá cuatro a seis piezas por persona si es una entrada, y diez o más si la idea es compartir en el centro de la mesa. Por eso las ofrecemos por 12, 20 y 30 piezas: hay para una noche tranquila o para una juntada grande.",
      "Las gyozas viajan bien: llegan calientes y crocantes a tu casa por delivery. Pedilas por PedidosYa o Rappi, o escribinos por WhatsApp si querés coordinar un pedido grande para un cumpleaños o una reunión de trabajo.",
    ],
    details: [
      "Relleno de cerdo y repollo",
      "Selladas a mano, una por una",
      "Base crocante a la sartén",
      "Salsa de soja, vinagre de arroz y jengibre",
    ],
    orderNote: "Se piden por 12, 20 o 30 piezas. Precios y disponibilidad en PedidosYa y Rappi.",
  },
  {
    slug: "siomai",
    path: "/siomai",
    navLabel: "Siomai",
    title: "Siomai en Montevideo | Jejori Asian Haus",
    description:
      "Siomai al vapor de cerdo y camarón, receta filipina hecha a mano en Montevideo. Pedí por 6 o 9 piezas en PedidosYa y Rappi.",
    h1: "Siomai de cerdo y camarón en Montevideo",
    menuName: "Siomai de cerdo y camarón",
    image: "https://media.base44.com/images/public/69f7a7217f4aea931ae30c1c/cc08aea29_Siomai.jpg",
    imageAlt: "Siomai de cerdo y camarón al vapor de Jejori en Montevideo",
    lead: "El bocado filipino que abre cualquier mesa de dim sum: cerdo y camarón al vapor, con salsa de soja y calamansi.",
    paragraphs: [
      "El siomai es la puerta de entrada al dim sum filipino, y en Jejori lo hacemos como se hace en casa: carne de cerdo y camarón picados a cuchillo, cebollín, jengibre y un toque de salsa de soja, envueltos en una lámina fina que se cocina al vapor hasta quedar brillante.",
      "No usamos relleno congelado ni atajos. Cada pieza se cierra a mano en nuestra cocina del Centro de Montevideo y se sirve con salsa de soja con calamansi, aceite de ajo con ají y el tempero de la casa. Es un bocado suave, jugoso y con el aroma del vapor recién abierto.",
      "Si nunca probaste siomai, empezá por seis piezas: es la cantidad justa para una entrada compartida. Si ya conocés el sabor de Manila, pedí nueve y sumá un siopao para completar. Los precios y la disponibilidad están en PedidosYa y Rappi.",
      "Los pedidos salen calientes y listos para comer. Escribinos por WhatsApp si necesitás una cantidad grande para un evento, una oficina o una reunión familiar en Montevideo.",
    ],
    details: [
      "Cerdo y camarón picados a cuchillo",
      "Cocción al vapor, por tandas",
      "Salsa de soja con calamansi",
      "Aceite de ajo con ají de la casa",
    ],
    orderNote: "Se piden por 6 o 9 piezas. Precios y disponibilidad en PedidosYa y Rappi.",
  },
  {
    slug: "siopao",
    path: "/siopao",
    navLabel: "Siopao",
    title: "Siopao en Montevideo | Jejori Asian Haus",
    description:
      "Siopao al vapor relleno de cerdo asado, hecho a mano en Montevideo. Panecillos esponjosos para take-away y delivery por PedidosYa y Rappi.",
    h1: "Siopao recién hecho en Montevideo",
    menuName: "Siopao relleno de cerdo asado",
    image: "https://media.base44.com/images/public/69f7a7217f4aea931ae30c1c/27a44ff76_SiopaoAllflavors.jpg",
    imageAlt: "Siopao al vapor relleno de cerdo asado de Jejori en Montevideo",
    lead: "Pan al vapor, suave y esponjoso, con cerdo asado cocido lento. Un clásico de la calle filipina, ahora en el Centro de Montevideo.",
    paragraphs: [
      "El siopao es un panecillo chino al vapor que en Filipinas se volvió parte de la vida diaria: se compra en la calle, se come con la mano y se comparte. En Jejori lo amasamos cada día y lo rellenamos con cerdo asado desmenuzado, cocido lento con soja, ajo y un poco de azúcar.",
      "La masa tiene que levar lo suficiente para quedar aireada y suave, pero firme para sostener el relleno. Lo logramos con fermentación lenta y una cocción al vapor que deja la superficie limpia y tibia. Cuando lo abrís, sale el vapor y el aroma dulce del asado.",
      "Es perfecto para un almuerzo rápido en el Centro de Montevideo, para llevar al trabajo o para acompañar una ronda de gyozas. También funciona como merienda de tarde con un café, o como compañero de un siomai bien caliente.",
      "Lo vas a encontrar en PedidosYa y Rappi, listo para take-away. Si querés reservar varios para una juntada, escribinos por WhatsApp y coordinamos el horario de retiro.",
    ],
    details: [
      "Masa fermentada lentamente",
      "Relleno de cerdo asado",
      "Cocción al vapor",
      "Ideal para take-away",
    ],
    orderNote: "Con pre-pedido: retiro en el local o delivery. Precios en PedidosYa y Rappi.",
  },
  {
    slug: "xiao-long-bao",
    path: "/xiao-long-bao",
    navLabel: "Xiao Long Bao",
    title: "Xiao Long Bao en Montevideo | Jejori Asian Haus",
    description:
      "Xiao long bao artesanales en Montevideo: masa fina, cerdo y caldo que estalla al morder. Pedí por 6 o 9 piezas en PedidosYa y Rappi.",
    h1: "Xiao long bao en Montevideo",
    menuName: "Xiao long bao de cerdo y caldo",
    image: "https://media.base44.com/images/public/69f7a7217f4aea931ae30c1c/5e8bb8fdb_XiaoLongBao.jpg",
    imageAlt: "Xiao long bao rellenos de cerdo y caldo de Jejori en Montevideo",
    lead: "El dumpling de sopa de Shanghái: masa muy fina, cerdo y un caldo que se toma antes del primer mordisco.",
    paragraphs: [
      "El xiao long bao es el dumpling más delicado de la cocina de Shanghái: una masa muy fina que envuelve carne de cerdo y un caldo gelatinoso que se derrite con el vapor. Armarlo a mano lleva tiempo y pulso, y en Jejori lo hacemos pieza por pieza en nuestra cocina del Centro de Montevideo.",
      "El secreto está en el caldo. Lo cocinamos con hueso de cerdo, jengibre y cebollín, lo dejamos enfriar hasta que cuaje y recién ahí lo mezclamos con la carne. Al cocinarse al vapor, el relleno se vuelve sopa. La masa tiene que ser lo bastante fina para no taparlo y lo bastante firme para no romperse.",
      "Se come con cuchara: lo levantás con cuidado, lo apoyás, le hacés un pequeño agujero al costado y tomás el caldo antes de morder. Si te animás, agregale jengibre en hebras y un poco de vinagre negro. Es el bocado que más sorprende a quien lo prueba por primera vez.",
      "Pedilos por seis o nueve piezas en PedidosYa y Rappi. Llegan calientes, listos para abrir. Si es tu primera vez con el xiao long bao, escribinos y te contamos cómo servirlos sin perder el caldo.",
    ],
    details: [
      "Masa fina armada a mano",
      "Caldo de cerdo, jengibre y cebollín",
      "Cocción al vapor",
      "Se sirven con jengibre y vinagre",
    ],
    orderNote: "Se piden por 6 o 9 piezas. Precios y disponibilidad en PedidosYa y Rappi.",
  },
  {
    slug: "arrolladitos-de-cerdo-lumpia",
    path: "/arrolladitos-de-cerdo-lumpia",
    navLabel: "Arrolladitos primavera",
    title: "Arrolladitos de cerdo (lumpia) en Montevideo | Jejori",
    description:
      "Lumpia filipina: arrolladitos de cerdo crujientes hechos a mano en Montevideo. Pedí por 6 o 9 piezas en PedidosYa y Rappi.",
    h1: "Arrolladitos de cerdo (lumpia) en Montevideo",
    menuName: "Arrolladitos de cerdo (lumpia)",
    image: "https://media.base44.com/images/public/69f7a7217f4aea931ae30c1c/4262a44a6_LumpiaRolinhoPrimaveraAllFlavors.jpg",
    imageAlt: "Arrolladitos de cerdo lumpia crujientes de Jejori en Montevideo",
    lead: "La entrada que no falta en ninguna mesa filipina: envoltura fina y crocante, relleno de cerdo y verduras, frita al momento.",
    paragraphs: [
      "La lumpia es el arrolladito filipino por excelencia: una envoltura fina y crocante con relleno de cerdo, zanahoria y cebolla, frita hasta quedar dorada. En Filipinas no falta en cumpleaños, fiestas y mesas de domingo, y en Montevideo la hacemos con la misma receta de familia.",
      "Rellenamos a mano, enrollamos apretado para que no se abra en el aceite y freímos en tandas pequeñas para que la envoltura quede quebradiza y el relleno jugoso. Se sirven calientes, con salsa agridulce o con la salsa de soja con ajo de la casa.",
      "Son ideales para picar antes del plato principal, para llevar a una juntada o para compartir frente a una serie. También son la entrada que más se repite en nuestras mesas de Montevideo: cuando una bandeja llega, desaparece rápido.",
      "Pedilas por seis o nueve piezas en PedidosYa y Rappi. Si querés una cantidad mayor para un cumpleaños o un evento, escribinos por WhatsApp y coordinamos la producción con tiempo.",
    ],
    details: [
      "Relleno de cerdo, zanahoria y cebolla",
      "Enrolladas a mano",
      "Fritas en tandas pequeñas",
      "Salsa agridulce o soja con ajo",
    ],
    orderNote: "Se piden por 6 o 9 piezas. Precios y disponibilidad en PedidosYa y Rappi.",
  },
];

export const BLOG = {
  path: "/blog/mejores-dim-sum-montevideo",
  title: "Los mejores dim sum en Montevideo: guía 2026 | Jejori",
  description:
    "Cómo reconocer un buen dim sum en Montevideo: masa fina, vapor reciente, salsas propias y variedad real. Guía de Jejori Asian Haus, Centro de Montevideo.",
  h1: "Los mejores dim sum en Montevideo: cómo elegir",
  intro:
    "Buscar los mejores dim sum en Montevideo es más fácil cuando sabés qué estás mirando. El dim sum no es un plato, es una forma de comer: bocados chicos al vapor o fritos, pensados para compartir en el centro de la mesa. Estas son las claves para elegir bien.",
  sections: [
    {
      heading: "Masa fina, relleno generoso",
      body: "Un dumpling se juzga por el equilibrio entre la masa y el relleno. Si la masa es gruesa, tapa el sabor; si es demasiado fina, se rompe al cocinarse. En el siomai y en el xiao long bao la envoltura tiene que dejar ver el relleno, no esconderlo.",
    },
    {
      heading: "Vapor reciente, nunca recalentado",
      body: "El dim sum se come cuando sale del vapor. Un bocado que esperó veinte minutos pierde jugo y textura. Fijate que la cocina trabaje por tandas y que el delivery salga directo a la olla, no de una bandeja tibia.",
    },
    {
      heading: "Salsas propias, no genéricas",
      body: "La salsa dice mucho del lugar. Soja, vinagre de arroz, aceite de sésamo y jengibre fresco para las gyozas; soja con calamansi y aceite de ajo con ají para el siomai. Si la salsa es la misma para todo, el resto también lo va a ser.",
    },
    {
      heading: "Variedad real en la carta",
      body: "Un buen lugar de dim sum en Montevideo ofrece al menos tres familias: al vapor, frito y pan al vapor. En Jejori son siomai y xiao long bao al vapor, gyozas a la sartén, arrolladitos de cerdo fritos y siopao recién hecho.",
    },
  ],
  closing:
    "En Jejori Asian Haus hacemos todo a mano en el Centro de Montevideo, en Av. Uruguay 1453. Podés pedir por PedidosYa y Rappi, o escribirnos por WhatsApp para coordinar un pedido grande.",
  faqs: [
    {
      q: "¿Dónde comer dim sum en Montevideo?",
      a: "En Jejori Asian Haus, Av. Uruguay 1453, Centro de Montevideo. Por ahora solo pre-pedidos: delivery por PedidosYa o Rappi y retiro coordinado por WhatsApp. Aún no abrimos al público.",
    },
    {
      q: "¿Cuál es la diferencia entre siomai y xiao long bao?",
      a: "El siomai es cerdo y camarón al vapor con masa de trigo; el xiao long bao lleva caldo gelatinoso adentro y una masa mucho más fina que se rompe al morder.",
    },
    {
      q: "¿Se puede pedir dim sum para llevar?",
      a: "Sí, con pre-pedido: delivery por PedidosYa o Rappi y retiro en Av. Uruguay 1453 coordinado por WhatsApp. Los pedidos grandes se piden con un día de aviso.",
    },
    {
      q: "¿Hay opciones sin cerdo?",
      a: "Tenemos opciones de camarón, como el har gow, y versiones vegetarianas de arrolladitos. Consultanos por WhatsApp según el día.",
    },
  ],
};
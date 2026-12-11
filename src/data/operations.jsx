// Single source of truth for branch/operation data across the app.
export const operations = {
  brasil: {
    key: "brasil",
    lang: "pt",
    name: "Brasil",
    tagline: "Centro Gravataí + Cidade Baixa",
    cities: "Gravataí · Porto Alegre",
    upcoming: false,
    cardImage:
      "https://media.base44.com/images/public/69f7a7217f4aea931ae30c1c/f2ecc5321_WhatsAppImage2026-05-03at180312.jpg",
    heroImage:
      "https://media.base44.com/images/public/69f7a7217f4aea931ae30c1c/f2ecc5321_WhatsAppImage2026-05-03at180312.jpg",
    locations: [
      {
        key: "centro_gravatai",
        name: "Centro — Gravataí",
        short: "Gravataí",
        address: "R. Cônego Pedro Wagner, 782",
        fullAddress: "R. Cônego Pedro Wagner, 782 — Centro, Gravataí, RS",
        hours: ["Seg–Sáb: 11h–15h (almoço)"],
        badge: null,
        cardImage:
          "https://media.base44.com/images/public/69f7a7217f4aea931ae30c1c/f2ecc5321_WhatsAppImage2026-05-03at180312.jpg",
      },
      {
        key: "cidade_baixa",
        name: "Cidade Baixa — Porto Alegre",
        short: "Cidade Baixa — POA",
        address: "R. Luís Afonso, 26",
        fullAddress: "R. Luís Afonso, 26 — Cidade Baixa, Porto Alegre, RS",
        hours: ["Seg–Sáb: 19h–23h (jantar)"],
        badge: null,
        cardImage:
          "https://media.base44.com/images/public/69f7a7217f4aea931ae30c1c/24262e9e2_Screenshot2026-08-13at94746PM.png",
      },
    ],
    social: {
      instagram: "https://instagram.com/jejoriasianhaus",
      tiktok: "https://tiktok.com/@jejoriasianhaus",
      whatsapp: "https://wa.me/5551920027578",
      whatsappLabel: "+55 51 92002-7578",
      handle: "@jejoriasianhaus",
    },
    footerTitle: "Endereços",
    footerHoursTitle: "Horários",
    taglineFooter: "Onde a noite encontra o sabor. Culinária asiática e filipina autêntica, feita para a alma.",
  },
  uruguai: {
    key: "uruguai",
    lang: "es",
    name: "Uruguai",
    shortName: "Montevideo",
    tagline: "Delivery abierto · Montevideo",
    city: "Montevideo, Uruguay",
    cities: "Montevideo · Uruguay",
    address: "Av. Uruguay 1453 y Dr. Javier Barrios Amorín",
    hours: ["11:00 – 23:00"],
    upcoming: false,
    openingNote: "Delivery abierto desde el 6 de octubre de 2026",
    cardImage:
      "https://media.base44.com/images/public/69f7a7217f4aea931ae30c1c/e4b6fa32a_WhatsAppImage2026-05-03at180310.jpg",
    heroImage:
      "https://media.base44.com/images/public/69f7a7217f4aea931ae30c1c/9dc10e0eb_jejoriuruguay.jpg",
    locations: [],
    hero: {
      eyebrow: "Delivery abierto · Montevideo",
      title: "Donde la noche",
      highlight: "encuentra el sabor",
      subtitle:
        "Una familia filipina trae Asia a Uruguay. Cocina filipina y asiática auténtica, ya disponible para delivery en Montevideo.",
    },
    teaser: {
      title: "Una nueva mesa para Uruguay",
      body:
        "Antes de Singapur, antes de Hong Kong, antes de Brasil y Uruguay — hay una familia filipina. Portamos una identidad cultural rica y la traemos a Montevideo: dim sum en el corazón, sin fronteras en el menú, raigambre filipina lo primero.",
    },
    serviceModel: {
      title: "Cómo empezamos en Montevideo",
      intro:
        "Ya estamos abiertos para delivery y take-away en Montevideo. Dine-in aún no está confirmado — depende del local que consigamos.",
      takeAway: { label: "Take-away", desc: "Retirá tu pedido en Av. Uruguay 1453, Centro de Montevideo." },
      delivery: { label: "Entregas a domicilio", desc: "Pedidos por PedidosYa. Delivery abierto desde el 6 de octubre de 2026." },
      dineIn: { label: "Dine-in", desc: "Aún no confirmado — por depender, en cuanto tengamos un local apto lo habilitamos." },
    },
    notify: {
      title: "Quiero ser avisado",
      subtitle: "Dejanos tu mail y te avisamos cuando habilitemos el salón",
      namePlaceholder: "Tu nombre *",
      emailPlaceholder: "Email *",
      submit: "Quiero ser avisado",
      success: "¡ Gracias ! Te avisamos en cuanto habilitemos el salón.",
    },
    orderUrl:
      "https://www.pedidosya.com.uy/restaurantes/montevideo/jejori-18d4767e-dc09-42de-903e-f556371aecf2-menu",
    social: {
      instagram: "https://instagram.com/jejori_uruguay",
      tiktok: "https://tiktok.com/@jejori_uruguay",
      handle: "@jejori_uruguay",
    },
    footerTitle: "Ubicación",
    footerHoursTitle: "Delivery abierto desde el 6 de octubre de 2026",
    taglineFooter:
      "Donde la noche encuentra el sabor. Cocina asiática y filipina auténtica, ya disponible para delivery en Montevideo.",
  },
};

export const operationOrder = ["brasil", "uruguai"];
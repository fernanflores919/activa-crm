/**
 * Estructura de casos de éxito. El contenido de cada campo es un placeholder
 * editable: reemplazar con la información real de cada proyecto antes de
 * publicar. Los valores de "kpis" y "results" deben ser datos reales
 * verificados del cliente, nunca cifras inventadas.
 */

export interface CaseKpi {
  label: string;
  value: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  industry: string;
  initials: string;
  tags: string[];
  summary: string;
  problem: string;
  goal: string;
  whatIDid: string[];
  results: CaseKpi[];
  detail: {
    research: string;
    buyerPersona: string;
    calendar: string;
    creatives: string;
    campaigns: string;
    optimization: string;
    kpis: CaseKpi[];
    finalResults: string;
  };
}

const PLACEHOLDER_RESULTS: CaseKpi[] = [
  { label: "Resultado 1", value: "Agregar dato" },
  { label: "Resultado 2", value: "Agregar dato" },
  { label: "Resultado 3", value: "Agregar dato" },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "geminis",
    client: "Geminis Beauty",
    industry: "Belleza y cosmética",
    initials: "GB",
    tags: ["Meta Ads", "Community Management", "Contenido"],
    summary:
      "Agregar una línea que resuma el reto principal de Geminis Beauty y el enfoque usado para resolverlo.",
    problem:
      "Describir aquí la situación inicial de la marca: qué no estaba funcionando en redes o en publicidad antes de este proyecto.",
    goal: "Describir el objetivo medible que se definió junto al cliente (ej. aumentar mensajes calificados, bajar el costo por resultado, etc.).",
    whatIDid: [
      "Agregar la primera acción clave ejecutada en la estrategia.",
      "Agregar la segunda acción clave (contenido, segmentación, creativos, etc.).",
      "Agregar la tercera acción clave (optimización, automatización, remarketing, etc.).",
    ],
    results: PLACEHOLDER_RESULTS,
    detail: {
      research: "Agregar hallazgos de la investigación inicial: mercado, competencia y diagnóstico de cuentas.",
      buyerPersona:
        "Agregar la descripción del buyer persona definido para esta marca: demografía, intereses y motivaciones de compra.",
      calendar:
        "Agregar el enfoque de calendario de contenido: frecuencia, pilares de contenido y formatos usados.",
      creatives:
        "Agregar ejemplos o descripción de los creativos publicitarios usados en campaña.",
      campaigns:
        "Agregar el detalle de las campañas lanzadas: objetivos de Meta Ads, presupuesto y segmentación.",
      optimization:
        "Agregar el proceso de optimización: pruebas A/B, ajustes de audiencia y de creativos.",
      kpis: PLACEHOLDER_RESULTS,
      finalResults:
        "Agregar el resumen final de resultados y el impacto real en el negocio del cliente.",
    },
  },
  {
    slug: "n4",
    client: "N4 Sportwear",
    industry: "Ropa deportiva",
    initials: "N4",
    tags: ["Meta Ads", "E-commerce", "Paid Media"],
    summary:
      "Agregar una línea que resuma el reto principal de N4 Sportwear y el enfoque usado para resolverlo.",
    problem:
      "Describir aquí la situación inicial de la marca: qué no estaba funcionando en redes o en publicidad antes de este proyecto.",
    goal: "Describir el objetivo medible que se definió junto al cliente (ej. aumentar ventas online, mejorar el ROAS, etc.).",
    whatIDid: [
      "Agregar la primera acción clave ejecutada en la estrategia.",
      "Agregar la segunda acción clave (contenido, segmentación, creativos, etc.).",
      "Agregar la tercera acción clave (optimización, automatización, remarketing, etc.).",
    ],
    results: PLACEHOLDER_RESULTS,
    detail: {
      research: "Agregar hallazgos de la investigación inicial: mercado, competencia y diagnóstico de cuentas.",
      buyerPersona:
        "Agregar la descripción del buyer persona definido para esta marca: demografía, intereses y motivaciones de compra.",
      calendar:
        "Agregar el enfoque de calendario de contenido: frecuencia, pilares de contenido y formatos usados.",
      creatives:
        "Agregar ejemplos o descripción de los creativos publicitarios usados en campaña.",
      campaigns:
        "Agregar el detalle de las campañas lanzadas: objetivos de Meta Ads, presupuesto y segmentación.",
      optimization:
        "Agregar el proceso de optimización: pruebas A/B, ajustes de audiencia y de creativos.",
      kpis: PLACEHOLDER_RESULTS,
      finalResults:
        "Agregar el resumen final de resultados y el impacto real en el negocio del cliente.",
    },
  },
  {
    slug: "belle-ame",
    client: "Belle Ame",
    industry: "Moda y estilo de vida",
    initials: "BA",
    tags: ["Community Management", "Copywriting", "Meta Ads"],
    summary:
      "Agregar una línea que resuma el reto principal de Belle Ame y el enfoque usado para resolverlo.",
    problem:
      "Describir aquí la situación inicial de la marca: qué no estaba funcionando en redes o en publicidad antes de este proyecto.",
    goal: "Describir el objetivo medible que se definió junto al cliente (ej. aumentar el reconocimiento de marca, generar más mensajes, etc.).",
    whatIDid: [
      "Agregar la primera acción clave ejecutada en la estrategia.",
      "Agregar la segunda acción clave (contenido, segmentación, creativos, etc.).",
      "Agregar la tercera acción clave (optimización, automatización, remarketing, etc.).",
    ],
    results: PLACEHOLDER_RESULTS,
    detail: {
      research: "Agregar hallazgos de la investigación inicial: mercado, competencia y diagnóstico de cuentas.",
      buyerPersona:
        "Agregar la descripción del buyer persona definido para esta marca: demografía, intereses y motivaciones de compra.",
      calendar:
        "Agregar el enfoque de calendario de contenido: frecuencia, pilares de contenido y formatos usados.",
      creatives:
        "Agregar ejemplos o descripción de los creativos publicitarios usados en campaña.",
      campaigns:
        "Agregar el detalle de las campañas lanzadas: objetivos de Meta Ads, presupuesto y segmentación.",
      optimization:
        "Agregar el proceso de optimización: pruebas A/B, ajustes de audiencia y de creativos.",
      kpis: PLACEHOLDER_RESULTS,
      finalResults:
        "Agregar el resumen final de resultados y el impacto real en el negocio del cliente.",
    },
  },
  {
    slug: "edu-studio",
    client: "Edu Studio",
    industry: "Educación",
    initials: "ES",
    tags: ["Meta Ads", "Consultoría", "Auditoría"],
    summary:
      "Agregar una línea que resuma el reto principal de Edu Studio y el enfoque usado para resolverlo.",
    problem:
      "Describir aquí la situación inicial de la marca: qué no estaba funcionando en redes o en publicidad antes de este proyecto.",
    goal: "Describir el objetivo medible que se definió junto al cliente (ej. aumentar inscripciones o generar más leads calificados).",
    whatIDid: [
      "Agregar la primera acción clave ejecutada en la estrategia.",
      "Agregar la segunda acción clave (contenido, segmentación, creativos, etc.).",
      "Agregar la tercera acción clave (optimización, automatización, remarketing, etc.).",
    ],
    results: PLACEHOLDER_RESULTS,
    detail: {
      research: "Agregar hallazgos de la investigación inicial: mercado, competencia y diagnóstico de cuentas.",
      buyerPersona:
        "Agregar la descripción del buyer persona definido para esta marca: demografía, intereses y motivaciones de compra.",
      calendar:
        "Agregar el enfoque de calendario de contenido: frecuencia, pilares de contenido y formatos usados.",
      creatives:
        "Agregar ejemplos o descripción de los creativos publicitarios usados en campaña.",
      campaigns:
        "Agregar el detalle de las campañas lanzadas: objetivos de Meta Ads, presupuesto y segmentación.",
      optimization:
        "Agregar el proceso de optimización: pruebas A/B, ajustes de audiencia y de creativos.",
      kpis: PLACEHOLDER_RESULTS,
      finalResults:
        "Agregar el resumen final de resultados y el impacto real en el negocio del cliente.",
    },
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

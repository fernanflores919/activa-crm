/**
 * KPIs agregados mostrados en la sección "Resultados" del home.
 * Placeholder editable — reemplazar con cifras reales y verificadas
 * antes de publicar el sitio en producción.
 */

export interface ResultMetric {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export const resultMetrics: ResultMetric[] = [
  { label: "CTR promedio", value: 3.2, suffix: "%", decimals: 1 },
  { label: "CPC promedio", value: 0.18, prefix: "$", decimals: 2 },
  { label: "Mensajes generados", value: 1200, suffix: "+" },
  { label: "Clientes atendidos", value: 20, suffix: "+" },
  { label: "ROAS promedio", value: 4.5, suffix: "x", decimals: 1 },
  { label: "Conversiones", value: 850, suffix: "+" },
];

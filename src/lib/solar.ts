/** Planning assumptions, shown to visitors beside the result. */
export const solarAssumptions = {
  /** Wattage of one modern panel. */
  panelWatts: 550,
  /** Useful full-sun hours per day: cautious and good cases for Pakistan. */
  sunHours: { low: 4, high: 5.5 },
  /** Share of panel output that reaches the appliances after heat, dust, wiring and inverter losses. */
  systemEfficiency: 0.75,
  /** Extra inverter capacity above the running load. */
  inverterMargin: 1.25,
} as const;

export type LoadItem = { id: string; name: string; watts: number; quantity: number; hours: number };

const within = (value: number, min: number, max: number) =>
  Number.isFinite(value) ? Math.min(Math.max(value, min), max) : min;

export const itemDailyKwh = (item: LoadItem) =>
  (within(item.watts, 0, 50000) * within(item.quantity, 0, 1000) * within(item.hours, 0, 24)) / 1000;

export function estimateSolar(items: LoadItem[]) {
  const dailyKwh = items.reduce((total, item) => total + itemDailyKwh(item), 0);
  const peakKw = items.reduce((total, item) => total + (within(item.watts, 0, 50000) * within(item.quantity, 0, 1000)) / 1000, 0);
  const { panelWatts, sunHours, systemEfficiency, inverterMargin } = solarAssumptions;
  const panels = (hours: number) =>
    dailyKwh > 0 ? Math.ceil(dailyKwh / (hours * systemEfficiency) / (panelWatts / 1000)) : 0;
  return {
    dailyKwh,
    peakKw,
    /** Rounded up to the next half kilowatt. */
    inverterKw: Math.max(0, Math.ceil(peakKw * inverterMargin * 2 - 1e-9) / 2),
    panelsMin: panels(sunHours.high),
    panelsMax: panels(sunHours.low),
  };
}

const number = (value: number, digits = 1) => value.toLocaleString("en", { maximumFractionDigits: digits });

/** Plain-text load list that the visitor can send with an enquiry. */
export function loadListMessage(items: LoadItem[]) {
  const result = estimateSolar(items);
  return [
    "Solar load list:",
    ...items.filter((item) => itemDailyKwh(item) > 0).map((item) => `- ${item.name.trim() || "Appliance"}: ${item.quantity} x ${number(item.watts)} W, ${number(item.hours)} h/day`),
    `Estimate: ${number(result.dailyKwh)} kWh/day, ${number(result.peakKw, 2)} kW running load, about ${number(result.inverterKw)} kW inverter and ${result.panelsMin}–${result.panelsMax} panels.`,
  ].join("\n");
}

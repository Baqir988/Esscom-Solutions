/**
 * Starting points for the solar load calculator.
 * Wattages are typical figures for common appliances, not measurements of any product ESSCOM sells.
 * Visitors are told to replace them with the rating on their own appliance.
 */
export type AppliancePreset = { id: string; name: string; watts: number; hours: number };
export const appliancePresets: AppliancePreset[] = [
  { id: "led-light", name: "LED light", watts: 12, hours: 6 },
  { id: "fan", name: "Ceiling fan", watts: 75, hours: 12 },
  { id: "television", name: "Television", watts: 100, hours: 5 },
  { id: "refrigerator", name: "Refrigerator", watts: 150, hours: 10 },
  { id: "air-conditioner", name: "Air conditioner (1.5 ton)", watts: 1600, hours: 6 },
  { id: "washing-machine", name: "Washing machine", watts: 500, hours: 1 },
  { id: "microwave", name: "Microwave oven", watts: 1200, hours: 0.5 },
  { id: "water-pump", name: "Water pump motor", watts: 750, hours: 1 },
  { id: "water-heater", name: "Electric water heater", watts: 2000, hours: 1 },
  { id: "computer", name: "Computer", watts: 150, hours: 8 },
  { id: "wifi", name: "Wi-Fi router", watts: 10, hours: 24 },
  { id: "cctv", name: "CCTV recorder and cameras", watts: 60, hours: 24 },
];

"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Check, Plus, RotateCcw, Trash2 } from "lucide-react";
import { appliancePresets } from "@/data/appliance-presets";
import { enquiryHref } from "@/lib/contact";
import { estimateSolar, itemDailyKwh, loadListMessage, solarAssumptions, type LoadItem } from "@/lib/solar";
import { useHydrated } from "@/hooks/use-hydrated";

const preset = (id: string, quantity = 1): LoadItem => {
  const { name, watts, hours } = appliancePresets.find((item) => item.id === id)!;
  return { id, name, watts, hours, quantity };
};
const startingList = () => [preset("led-light", 8), preset("fan", 4), preset("refrigerator"), preset("television")];
const format = (value: number, digits = 1) => value.toLocaleString("en", { maximumFractionDigits: digits });
const fields = [
  { key: "watts", label: "Watts each", max: 50000, step: 1 },
  { key: "quantity", label: "Quantity", max: 1000, step: 1 },
  { key: "hours", label: "Hours a day", max: 24, step: 0.5 },
] as const;

export function SolarCalculator() {
  const hydrated = useHydrated();
  const [items, setItems] = useState<LoadItem[]>(startingList);
  const [nextId, setNextId] = useState(1);
  const result = estimateSolar(items);
  const used = items.filter((item) => itemDailyKwh(item) > 0).sort((a, b) => itemDailyKwh(b) - itemDailyKwh(a));
  const largest = used.length ? itemDailyKwh(used[0]) : 0;
  const change = (id: string, values: Partial<LoadItem>) => setItems(items.map((item) => (item.id === id ? { ...item, ...values } : item)));
  const addCustom = () => {
    setItems([...items, { id: `custom-${nextId}`, name: "", watts: 100, quantity: 1, hours: 4 }]);
    setNextId(nextId + 1);
  };
  return (
    <div className="solar-calculator">
      <div className="solar-inputs visual-panel">
        <h2>1. List what you want to run</h2>
        <div className="filter-chips" role="group" aria-label="Add an appliance">
          {appliancePresets.map((item) => {
            const added = items.some((entry) => entry.id === item.id);
            return (
              <button type="button" className={added ? "chip is-added" : "chip"} key={item.id} disabled={!hydrated || added} onClick={() => setItems([...items, preset(item.id)])}>
                {added ? <Check size={14} aria-hidden="true" /> : <Plus size={14} aria-hidden="true" />}{item.name}{added && <span className="sr-only"> (already in your list)</span>}
              </button>
            );
          })}
          <button type="button" className="chip chip-strong" disabled={!hydrated} onClick={addCustom}><Plus size={14} aria-hidden="true" />Something else</button>
        </div>
        {items.length ? (
          <ul className="load-list">
            {items.map((item, index) => {
              const name = item.name.trim() || `item ${index + 1}`;
              return (
                <li key={item.id}>
                  <div className="load-name">
                    {item.id.startsWith("custom-") ? (
                      <label><span>Name</span><input type="text" maxLength={60} value={item.name} placeholder="For example, freezer" onChange={(event) => change(item.id, { name: event.target.value })} /></label>
                    ) : <strong>{item.name}</strong>}
                    <button type="button" className="icon-button" aria-label={`Remove ${name}`} disabled={!hydrated} onClick={() => setItems(items.filter((entry) => entry.id !== item.id))}><Trash2 size={17} aria-hidden="true" /></button>
                  </div>
                  <div className="load-fields">
                    {fields.map((field) => (
                      <label key={field.key}>
                        <span>{field.label}<span className="sr-only"> for {name}</span></span>
                        <input
                          type="number"
                          inputMode="decimal"
                          min={0}
                          max={field.max}
                          step={field.step}
                          disabled={!hydrated}
                          value={Number.isNaN(item[field.key]) ? "" : item[field.key]}
                          onChange={(event) => {
                            const value = event.target.valueAsNumber;
                            change(item.id, { [field.key]: Number.isNaN(value) ? value : Math.min(Math.max(value, 0), field.max) });
                          }}
                        />
                      </label>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        ) : <p className="load-empty">Your list is empty. Add an appliance above to start.</p>}
        <button type="button" className="filter-reset" disabled={!hydrated} onClick={() => setItems(startingList())}><RotateCcw size={16} aria-hidden="true" />Start again</button>
      </div>
      <div className="solar-results visual-panel">
        <h2>2. Your estimate</h2>
        <dl className="solar-figures" aria-live="polite">
          <div><dt>Energy used per day</dt><dd>{format(result.dailyKwh)} <small>kWh</small></dd></div>
          <div><dt>Load with everything on</dt><dd>{format(result.peakKw, 2)} <small>kW</small></dd></div>
          <div><dt>Suggested inverter size</dt><dd>{result.inverterKw ? <>{format(result.inverterKw)} <small>kW</small></> : "–"}</dd></div>
          <div><dt>Solar panels ({solarAssumptions.panelWatts} W each)</dt><dd>{result.panelsMax ? (result.panelsMin === result.panelsMax ? result.panelsMax : `${result.panelsMin}–${result.panelsMax}`) : "–"}</dd></div>
        </dl>
        {used.length > 0 && (
          <figure className="load-chart">
            <figcaption>Energy used per day by appliance (kWh)</figcaption>
            <ul>
              {used.map((item) => {
                const kwh = itemDailyKwh(item);
                return (
                  <li key={item.id}>
                    <span className="load-chart-name">{item.name.trim() || "Other item"}</span>
                    <span className="load-chart-track" aria-hidden="true"><span style={{ width: `${Math.max((kwh / largest) * 100, 1)}%` }} /></span>
                    <span className="load-chart-value">{format(kwh, 2)} <small>({Math.round((kwh / result.dailyKwh) * 100)}%)</small></span>
                  </li>
                );
              })}
            </ul>
          </figure>
        )}
        <p className="visual-note">
          <strong>This is an estimate, not a quotation.</strong> It assumes {solarAssumptions.sunHours.low}–{solarAssumptions.sunHours.high} hours of full sun a day, {Math.round((1 - solarAssumptions.systemEfficiency) * 100)}% system losses and a {Math.round((solarAssumptions.inverterMargin - 1) * 100)}% inverter margin. Motors and compressors can draw far more power for a moment when they start. Batteries are not included.
        </p>
        {used.length > 0 && (
          <Link className="button button-primary" rel="nofollow" prefetch={false} href={enquiryHref({ topic: "Solar Products", message: `I would like a quotation for a solar system.\n\n${loadListMessage(items)}` })}>
            Send this list for a quote <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}

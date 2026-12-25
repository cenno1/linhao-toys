"use client";

import { useState } from "react";
import type { industryGuides } from "@/lib/industry-guides";
import { MINIMUM_ORDER_QUANTITY as minimum } from "@/lib/order-minimum";

type Industry = keyof typeof industryGuides;
const examples = {
  finance: {
    fields: ["Summit pieces", "Expo pieces"],
    defaults: ["620", "380"],
    note: "Both events use one bull design, color and print. Confirm the minimum for each event card and the cost of two deliveries.",
  },
  bakery: {
    fields: ["Stores", "Pillows per store"],
    defaults: ["25", "40"],
    note: "Example A holds 10 per 0.12 m³ carton. B holds 8 per 0.16 m³ carton. Each store receives its own cartons, with the same outer dimensions for a partial carton. Pallets and spare stock are excluded.",
  },
  creator: {
    fields: ["Lead figures sold singly", "Boxed pairs"],
    defaults: ["800", "600"],
    note: "Each pair contains one lead and one sidekick. Each character has one color scheme. Confirm the minimum for printed boxes separately.",
  },
};

const format = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format;
const order = (pieces: number) => pieces ? Math.max(pieces, minimum) : 0;

function estimate(industry: Industry, a: number, b: number) {
  if (industry === "finance") {
    const total = a + b;
    return [
      `Plan for ${format(order(total))} identical bulls.`,
      `${format(total)} allocated across both events. ${format(order(total) - total)} left in reserve.`,
    ];
  }
  if (industry === "bakery") {
    const volume = (count: number, cbm: number) => {
      const cartons = Math.ceil(b / count) * a;
      return `${format(cartons)} cartons (${format(cartons * cbm)} m³)`;
    };
    return [
      `${format(a * b)} pillows to distribute. Order at least ${format(order(a * b))} for one size.`,
      `A · ${volume(10, 0.12)}. B · ${volume(8, 0.16)}.`,
    ];
  }
  const lead = order(a + b);
  const sidekick = order(b);
  return [
    `Order ${format(lead + sidekick)} figures (${format(lead)} lead, ${format(sidekick)} sidekick).`,
    `Left after packing the singles and pairs — ${format(lead - a - b)} lead, ${format(sidekick - b)} sidekick.`,
  ];
}

export default function OrderPlanner({ industry }: { industry: Industry }) {
  const { fields, defaults, note } = examples[industry];
  const [values, setValues] = useState(defaults);
  const valid = values.every((v) => /^\d{1,6}$/.test(v)) &&
    (industry === "bakery" ? values.every(Number) : values.some(Number));
  const [result, detail] = valid
    ? estimate(industry, Number(values[0]), Number(values[1]))
    : [industry === "bakery" ? "Enter a positive whole number in both fields." : "Use whole numbers and include at least one item.", "Use up to six digits per field."];

  return (
    <fieldset className="mt-5 min-w-0 rounded-2xl bg-[#eef5ff] px-4 pb-4 pt-3 sm:px-5">
      <legend className="sr-only">Estimate order quantities</legend>
      <div className="flex items-center justify-between gap-2 text-sm font-bold">
        <span>Try your quantities</span>
        <button type="button" className="cursor-pointer py-2 text-blue-800 hover:underline" onClick={() => setValues(defaults)}>
          Reset example
        </button>
      </div>
      <div className="mt-1 grid grid-cols-2 items-end gap-3">
        {fields.map((field, i) => (
          <label key={field} className="min-w-0 text-sm font-medium">
            {field}
            <input type="text" inputMode="numeric" value={values[i]}
              onChange={(event) => setValues(values.map((v, n) => i === n ? event.target.value : v))}
              className="mt-1 block min-h-11 w-full rounded-lg border border-blue-200 bg-white px-3 text-base font-bold tabular-nums focus:outline-2 focus:outline-blue-700" />
          </label>
        ))}
      </div>
      <output className="mt-4 block text-sm leading-6 tabular-nums" aria-live="polite" aria-atomic="true">
        <strong className="block text-base">{result}</strong>
        {detail}
      </output>
      <p className="mt-2 text-xs leading-5 text-slate-600">{note}</p>
    </fieldset>
  );
}

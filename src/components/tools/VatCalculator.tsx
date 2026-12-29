"use client";

import { useState } from "react";
import { addVat, formatGBP, removeVat, vatForList, vatListCsv } from "@/lib/tools-calc";
import { Choice, NumberField, ResultRow, Results, toNumber } from "./fields";

type Mode = "add" | "remove";
type Entry = "one" | "list";
type Rate = "20" | "5" | "0" | "custom";

export function VatCalculator() {
  const [mode, setMode] = useState<Mode>("add");
  const [entry, setEntry] = useState<Entry>("one");
  const [list, setList] = useState("10.00\n24.99\n1,250.00");
  const [amount, setAmount] = useState("100");
  const [rate, setRate] = useState<Rate>("20");
  const [custom, setCustom] = useState("");

  const ratePct = rate === "custom" ? toNumber(custom) : Number(rate);
  const value = toNumber(amount);
  const r = mode === "add" ? addVat(value, ratePct) : removeVat(value, ratePct);
  const bulk = vatForList(list, ratePct, mode);
  const priceLabel = mode === "add" ? "excluding VAT" : "including VAT";

  function downloadCsv() {
    const url = URL.createObjectURL(new Blob([vatListCsv(bulk)], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "vat-list.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-5">
        <Choice
          legend="What do you want to do?"
          value={mode}
          onChange={setMode}
          options={[
            { value: "add", label: "Add VAT" },
            { value: "remove", label: "Remove VAT" },
          ]}
        />
        <Choice
          legend="How many prices?"
          value={entry}
          onChange={setEntry}
          options={[
            { value: "one", label: "One price" },
            { value: "list", label: "A list of prices" },
          ]}
        />
        {entry === "one" ? (
          <NumberField id="vat-amount" label={`Price ${priceLabel}`} value={amount} onChange={setAmount} prefix="£" />
        ) : (
          <div>
            <label htmlFor="vat-list" className="block text-sm font-medium text-(--color-deep-blue) mb-1.5">
              {`Prices ${priceLabel}, one per line`}
            </label>
            <textarea
              id="vat-list"
              rows={7}
              value={list}
              onChange={(e) => setList(e.target.value)}
              aria-describedby="vat-list-hint"
              className="w-full rounded-lg border border-(--color-border) bg-white px-3 py-2 text-sm text-(--color-deep-blue)"
            />
            <p id="vat-list-hint" className="text-xs text-(--color-muted) mt-1.5">
              Paste a column from a spreadsheet. The prices stay in your browser.
            </p>
          </div>
        )}
        <Choice
          legend="VAT rate"
          value={rate}
          onChange={setRate}
          options={[
            { value: "20", label: "20%" },
            { value: "5", label: "5%" },
            { value: "0", label: "0%" },
            { value: "custom", label: "Other" },
          ]}
        />
        {rate === "custom" && <NumberField id="vat-custom" label="Your VAT rate" value={custom} onChange={setCustom} suffix="%" />}
      </div>
      {entry === "one" ? (
        <Results>
          <ResultRow label="Net (excluding VAT)" value={formatGBP(r.net)} />
          <ResultRow label={`VAT at ${ratePct}%`} value={formatGBP(r.vat)} />
          <ResultRow label="Gross (including VAT)" value={formatGBP(r.gross)} strong />
        </Results>
      ) : (
        <div className="space-y-4 min-w-0">
          <Results>
            <ResultRow label="Total net" value={formatGBP(bulk.total.net)} />
            <ResultRow label={`Total VAT at ${ratePct}%`} value={formatGBP(bulk.total.vat)} />
            <ResultRow label="Total gross" value={formatGBP(bulk.total.gross)} strong />
          </Results>
          {bulk.skipped.length > 0 && (
            <p role="status" className="text-sm text-(--color-text)">
              {`Not counted, because it isn't a price: ${bulk.skipped.slice(0, 3).join(", ")}${
                bulk.skipped.length > 3 ? ` and ${bulk.skipped.length - 3} more` : ""
              }`}
            </p>
          )}
          {bulk.rows.length > 0 && (
            <>
              <div className="max-h-72 overflow-auto rounded-xl border border-(--color-border)">
                <table className="w-full text-sm text-(--color-deep-blue)">
                  <caption className="sr-only">VAT worked out for each price</caption>
                  <thead className="bg-(--color-mist)">
                    <tr>
                      {["Net", "VAT", "Gross"].map((h) => (
                        <th key={h} scope="col" className="px-3 py-2 text-right font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {bulk.rows.map((row, i) => (
                      <tr key={i} className="border-t border-(--color-border)">
                        <td className="px-3 py-2 text-right">{formatGBP(row.net)}</td>
                        <td className="px-3 py-2 text-right">{formatGBP(row.vat)}</td>
                        <td className="px-3 py-2 text-right">{formatGBP(row.gross)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button
                type="button"
                onClick={downloadCsv}
                className="min-h-10 px-4 rounded-lg border border-(--color-border) bg-white text-sm font-medium text-(--color-deep-blue) hover:border-(--color-cyan) transition-colors"
              >
                Download as CSV
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

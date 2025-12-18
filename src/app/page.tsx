"use client"

import { useState } from "react";

const defaultData: [number, number][] = [
  [6, 1],
  [4, 3],
  [5, 1],
  [3, 4],
  [1, 1],
  [3, 4],
  [1, 2],
];

export default function DominoesApp() {
  const [data, setData] = useState<[number, number][]>([...defaultData]);
  const [removeTotal, setRemoveTotal] = useState<number | "">("");

  const doubleCount = data.filter(d => d[0] === d[1]).length;

  const sortAsc = () => {
    const sorted = [...data].sort(
      (a, b) => a[0] + a[1] - (b[0] + b[1]) || Math.min(a[0], a[1]) - Math.min(b[0], b[1])
    );
    setData(sorted);
  };

  const sortDesc = () => {
    const sorted = [...data].sort(
      (a, b) => b[0] + b[1] - (a[0] + a[1]) || Math.max(b[0], b[1]) - Math.max(a[0], a[1])
    );
    setData(sorted);
  };

  const flip = () => {
    setData(data.map(d => [d[1], d[0]]));
  };

  const removeDup = () => {
    const seen = new Set<string>();
    const filtered = data.filter(d => {
      const key = `${d[0]}-${d[1]}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    setData(filtered);
  };

  const removeByTotalFn = () => {
    if (removeTotal === "") return;
    setData(data.filter(d => d[0] + d[1] !== removeTotal));
    setRemoveTotal("");
  };

  const resetData = () => setData([...defaultData]);

  return (
    <div style={{ padding: 24, fontFamily: "Arial" }}>
      <h1>Dominoes</h1>

      <div style={{ border: "1px solid #ccc", padding: 12, marginBottom: 12 }}>
        <strong>Source</strong>
        <div>{JSON.stringify(data)}</div>
      </div>

      <div style={{ border: "1px solid #ccc", padding: 12, marginBottom: 12 }}>
        <strong>Double Numbers</strong>
        <div>{doubleCount}</div>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        {data.map((d, i) => (
          <div
            key={i}
            style={{
              width: 40,
              height: 80,
              border: "1px solid #333",
              borderRadius: 4,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
            }}
          >
            {d[0]}
            <div style={{ width: "100%", height: 1, background: "#333", margin: "4px 0" }} />
            {d[1]}
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 12 }}>
        <button className="rounded-full border-blue" onClick={sortAsc}>Sort (ASC)</button>{" "}
        <button className="rounded-full border-blue" onClick={sortDesc}>Sort (DESC)</button>{" "}
        <button className="rounded-full border-blue" onClick={flip}>Flip</button>{" "}
        <button className="rounded-full border-blue" onClick={removeDup}>Remove Dup</button>{" "}
        <button className="rounded-full border-blue" onClick={resetData}>Reset</button>
      </div>

      <div>
        <input
          type="number"
          value={removeTotal}
          onChange={e => setRemoveTotal(e.target.value === "" ? "" : Number(e.target.value))}
          placeholder="Input total number"
        />{" "}
        <button onClick={removeByTotalFn}>Remove</button>
      </div>
    </div>
  );
}

"use client";

import React, { useState, useMemo } from "react";

/**
 * ViewOptions — OSRS boosting service catalog
 * Mirrors manualboosts.com structure: groups -> methods -> variants.
 * - "Starting from" price = first variant by sort_order
 * - Quantity incrementer integrates per-variant pricing (subtotal = qty * price)
 * - Category cards + option expansion in the cyberpunk glass style
 */
export default function ViewOptions({ initialGroups = [] }) {
  const [query, setQuery] = useState("");
  const [activeGroup, setActiveGroup] = useState(null);
  const [selected, setSelected] = useState({}); // methodId -> {variantId, qty}
  const [open, setOpen] = useState({}); // methodId -> bool (option panel)

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return initialGroups
      .map((g) => ({
        ...g,
        methods: g.methods.filter((m) => !q || m.name.toLowerCase().includes(q)),
      }))
      .filter((g) => g.methods.length > 0)
      .filter((g) => !activeGroup || g.id === activeGroup);
  }, [initialGroups, query, activeGroup]);

  const methodCount = useMemo(
    () => initialGroups.reduce((n, g) => n + g.methods.length, 0),
    [initialGroups]
  );

  function money(n) {
    if (n <= 0) return "Quote only";
    return "$" + n.toFixed(2);
  }

  function startingPrice(method) {
    const first = method.variants[0];
    return first ? first.price_usd : 0;
  }

  function toggleOptions(methodId) {
    setOpen((prev) => ({ ...prev, [methodId]: !prev[methodId] }));
  }

  function chooseVariant(method, variant) {
    setSelected((prev) => ({
      ...prev,
      [method.id]: { variantId: variant.id, qty: 1 },
    }));
  }

  function inc(methodId, delta) {
    setSelected((prev) => {
      const cur = prev[methodId];
      if (!cur) return prev;
      return { ...prev, [methodId]: { ...cur, qty: Math.max(1, cur.qty + delta) } };
    });
  }

  function selectedVariant(method) {
    const sel = selected[method.id];
    if (!sel) return null;
    return method.variants.find((v) => v.id === sel.variantId) || null;
  }

  function lineTotal(method) {
    const v = selectedVariant(method);
    const sel = selected[method.id];
    return v && sel ? v.price_usd * sel.qty : null;
  }

  const imgFor = (item, size = 64) =>
    item.img || item.emoji_id
      ? item.img || (item.emoji_id && item.emoji_id.startsWith("http")
          ? item.emoji_id
          : `https://cdn.discordapp.com/emojis/${item.emoji_id}.webp?size=${size}&quality=lossless`)
      : "";

  return (
    <div className="container" style={{ padding: "32px 16px", maxWidth: 1200, margin: "0 auto" }}>
      {/* Page header */}
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <h1 className="title-lg" style={{ fontSize: 36, fontWeight: 900, color: "var(--text-main)" }}>
          Our Services
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: 16, marginTop: 8 }}>
          Browse our wide selection of services and bundles.
        </p>
      </div>

      <div style={{ display: "flex", gap: 16, alignItems: "flex-start", flexWrap: "wrap" }}>
        {/* Sidebar */}
        <aside style={{ flex: "0 0 280px", display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="glass-panel" style={{ padding: 16, display: "flex", gap: 12 }}>
            <input
              type="text"
              placeholder="Search services..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                width: "100%", background: "transparent", border: "none", outline: "none",
                color: "var(--text-main)", fontSize: 15,
              }}
            />
          </div>
          <div className="glass-panel" style={{ padding: 16 }}>
            <h3 style={{ fontSize: 16, fontWeight: 800, color: "var(--text-main)", marginBottom: 12 }}>
              Service Category
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <button
                onClick={() => setActiveGroup(null)}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "10px 12px", borderRadius: 8, cursor: "pointer",
                  background: !activeGroup ? "var(--color-primary-faint, rgba(0,255,65,0.12))" : "var(--bg-glass)",
                  border: !activeGroup ? "1px solid var(--color-primary)" : "1px solid var(--border-glass)",
                  color: !activeGroup ? "var(--color-primary)" : "var(--text-muted)",
                  fontFamily: "inherit", fontSize: 14, fontWeight: 600,
                }}
              >
                All Services <span>{methodCount}</span>
              </button>
              {initialGroups.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setActiveGroup(activeGroup === g.id ? null : g.id)}
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8,
                    padding: "10px 12px", borderRadius: 8, cursor: "pointer",
                    background: activeGroup === g.id ? "var(--color-primary-faint, rgba(0,255,65,0.12))" : "var(--bg-glass)",
                    border: activeGroup === g.id ? "1px solid var(--color-primary)" : "1px solid var(--border-glass)",
                    color: activeGroup === g.id ? "var(--color-primary)" : "var(--text-muted)",
                    fontFamily: "inherit", fontSize: 14, fontWeight: 600,
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {imgFor(g) && (
                      <img
                        src={imgFor(g, 24)}
                        alt=""
                        width={24}
                        height={24}
                        style={{ borderRadius: 4, objectFit: "contain" }}
                      />
                    )}
                    {g.name}
                  </span>
                  <span>{g.methods.length}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Product grid */}
        <div className="grid" style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
          {groups.map((g) =>
            g.methods.map((m) => (
              <ProductCard
                key={m.id}
                group={g}
                method={m}
                open={!!open[m.id]}
                selected={selected[m.id]}
                selectedVariant={selectedVariant(m)}
                lineTotal={lineTotal(m)}
                onToggle={() => toggleOptions(m.id)}
                onChoose={(v) => chooseVariant(m, v)}
                onInc={(d) => inc(m.id, d)}
                startingPrice={startingPrice(m)}
                money={money}
                imgFor={imgFor}
              />
            ))
          )}
          {!groups.length && (
            <div className="glass-panel" style={{ gridColumn: "1 / -1", padding: 32, textAlign: "center", color: "var(--text-muted)" }}>
              No services match your search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProductCard({ group, method, open, selected, selectedVariant, lineTotal, onToggle, onChoose, onInc, startingPrice, money, imgFor }) {
  const thumb = imgFor(method);

  return (
    <div className="glass-panel" style={{ padding: 0, display: "flex", flexDirection: "column", overflow: "hidden", height: "100%" }}>
      <div
        style={{
          height: 100, background: "var(--surface-inset, rgba(2,2,5,0.3))",
          display: "flex", alignItems: "center", justifyContent: "center",
          borderBottom: "1px solid var(--border-glass)", padding: 16,
        }}
      >
        {thumb ? (
          <img
            src={thumb}
            alt={method.name}
            loading="lazy"
            decoding="async"
            style={{
              width: 64, height: 64, objectFit: "contain",
              filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.5))",
            }}
          />
        ) : (
          <span style={{ fontSize: 40 }}>{group.name === "Ironman & Gathering" ? "⚔️" : "🎮"}</span>
        )}
      </div>

      <div style={{ padding: 20, display: "flex", flexDirection: "column", flex: 1 }}>
        <h3 style={{ fontSize: 20, fontWeight: 800, color: "var(--text-main)", textAlign: "center", margin: "0 0 12px" }}>
          {method.name}
        </h3>
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 12 }}>
          <span style={{ padding: "2px 8px", fontSize: 12, fontWeight: 700, color: "var(--color-primary)", background: "var(--color-primary-faint, rgba(0,255,65,0.08))", borderRadius: 4 }}>
            {group.name}
          </span>
        </div>
        <p style={{ fontSize: 13, color: "var(--text-muted)", textAlign: "center", marginBottom: 24, flex: 1 }}>
          {method.description || "Professional OSRS service by verified experts"}
        </p>

        {/* Footer: price + View Options */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto", paddingTop: 16, borderTop: "1px solid var(--border-glass)" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 12, color: "var(--text-muted)" }}>Starting from</span>
            <span style={{ fontSize: 20, fontWeight: 800, color: "var(--color-primary)" }}>
              {money(startingPrice)}
            </span>
          </div>
          <button className="btn btn-primary" onClick={onToggle} style={{ padding: "8px 16px", fontSize: 14 }}>
            {open ? "Hide Options" : "View Options"}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginLeft: 6 }}>
              <path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path>
            </svg>
          </button>
        </div>

        {/* Expanded options panel */}
        {open && (
          <div style={{ marginTop: 16, borderTop: "1px solid var(--border-glass)", paddingTop: 12 }}>
            <h4 style={{ fontSize: 14, fontWeight: 700, color: "var(--text-main)", marginBottom: 8 }}>
              Options for {method.name}
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 6 }}>
              {method.variants.map((v) => {
                const isSel = selected && selected.variantId === v.id;
                return (
                  <li
                    key={v.id}
                    onClick={() => onChoose(v)}
                    style={{
                      display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 6, cursor: "pointer",
                      background: isSel ? "var(--color-primary-faint, rgba(0,255,65,0.10))" : "transparent",
                      border: isSel ? "1px solid var(--color-primary)" : "1px solid var(--border-glass)",
                      color: "var(--text-main)", fontSize: 13,
                    }}
                  >
                    {imgFor(v) && (
                      <img src={imgFor(v, 32)} alt="" width={28} height={28} style={{ objectFit: "contain" }} />
                    )}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 700 }}>{v.label}</div>
                      {v.description && (
                        <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{v.description}</div>
                      )}
                    </div>
                    <div style={{ fontWeight: 800, color: "var(--color-primary)", whiteSpace: "nowrap" }}>
                      {money(v.price_usd)}
                      <div style={{ fontSize: 10, color: "var(--text-muted)", fontWeight: 600 }}>{v.unit_label}</div>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* Quantity + total for the selected variant */}
            {selectedVariant && (
              <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid var(--border-glass)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Quantity ({method.killcount_label || "qty"}):</span>
                  <div style={{ display: "flex", alignItems: "center", border: "1px solid var(--border-glass)", borderRadius: 8, overflow: "hidden" }}>
                    <button onClick={() => onInc(-1)} aria-label="Decrease" style={stepperBtnStyle}>−</button>
                    <span style={{ minWidth: 44, textAlign: "center", fontWeight: 800, color: "var(--text-main)", fontSize: 15 }}>
                      {selected.qty}
                    </span>
                    <button onClick={() => onInc(1)} aria-label="Increase" style={stepperBtnStyle}>+</button>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Total</div>
                  <div style={{ fontSize: 22, fontWeight: 900, color: "var(--color-primary)" }}>{money(lineTotal)}</div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const stepperBtnStyle = {
  background: "transparent",
  border: "none",
  width: 34,
  height: 32,
  fontSize: 18,
  fontWeight: 700,
  color: "var(--text-main)",
  cursor: "pointer",
};

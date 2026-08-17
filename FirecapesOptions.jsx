import { useState } from "react";
import categories from "./firecapes-data.json";

export default function FirecapesOptions() {
  const [activeCat, setActiveCat] = useState(categories.categories[0].id);
  const [activeOpt, setActiveOpt] = useState({});
  const [qty, setQty] = useState({});

  const cat = categories.categories.find((c) => c.id === activeCat);
  const selected = activeOpt[cat.id];
  const total = selected ? (selected.price * (qty[cat.id] || 1)).toFixed(2) : "0.00";

  const pick = (opt) => {
    setActiveOpt({ ...activeOpt, [cat.id]: opt });
    setQty({ ...qty, [cat.id]: 1 });
  };

  const changeQty = (delta) => {
    const next = Math.max(1, (qty[cat.id] || 1) + delta);
    setQty({ ...qty, [cat.id]: next });
  };

  return (
    <div className="fc-section">
      {/* Sub-category tabs */}
      <div className="fc-tabs">
        {categories.categories.map((c) => (
          <button
            key={c.id}
            className={`fc-tab ${c.id === activeCat ? "active" : ""}`}
            onClick={() => setActiveCat(c.id)}
          >
            <img src={c.icon} alt={c.name} />
            {c.name}
          </button>
        ))}
      </div>

      {/* Select Option list for the active sub-category */}
      <div className="fc-options">
        {cat.options.map((opt) => (
          <label
            key={opt.id}
            className={`fc-option ${selected?.id === opt.id ? "selected" : ""}`}
          >
            <input type="radio" name={`opt-${cat.id}`} onClick={() => pick(opt)} />
            <img src={opt.icon} alt={opt.name} />
            <span className="fc-name">{opt.name}</span>
            <span className="fc-unit">{opt.unit}</span>
            <span className="fc-price">${opt.price.toFixed(2)}</span>
          </label>
        ))}
      </div>

      {/* Quantity incrementer + live total */}
      {selected && (
        <div className="fc-cart">
          <div className="fc-qty">
            <button onClick={() => changeQty(-1)}>-</button>
            <input value={qty[cat.id] || 1} readOnly />
            <button onClick={() => changeQty(1)}>+</button>
          </div>
          <div className="fc-total">
            Total: <strong>${total}</strong>
            <small>{selected.name} x {qty[cat.id] || 1}</small>
          </div>
        </div>
      )}
    </div>
  );
}

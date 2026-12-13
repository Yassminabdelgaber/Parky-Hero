import { useState } from "react";
import { useLang } from "../../i18n/LangContext.jsx";
import TopCar from "../TopCar.jsx";
import "./LiveGarage.css";

// Demo layout: a colour = occupied bay, null = free bay.
const BAYS = ["#e9e4e6", null, "#c96a2e", "#8b8890", null, null, "#8f2444", "#e8a9b8", null, "#35466b"];

export default function LiveGarage() {
  const { t, isRTL } = useLang();
  const b = t.bays;
  const [picked, setPicked] = useState(null);
  const free = BAYS.filter((c) => !c).length - (picked === null ? 0 : 1);

  return (
    <section className="lg" aria-label={b.live}>
      <h2>{b.headline}</h2>
      <p>{b.description}</p>
      <div className="lg__lot">
        {BAYS.map((c, i) => (
          <button key={i} disabled={!!c} aria-pressed={picked === i} onClick={() => setPicked(picked === i ? null : i)}
            className={`lg__bay ${i < 5 ? "top" : "bottom"}`} aria-label={`${i + 1}`}>
            {c || picked === i ? <i className={picked === i ? "in" : ""}><TopCar color={c || "#f2a48d"} /></i> : <b>P{i + 1}</b>}
          </button>
        ))}
        <div className="lg__lane" aria-hidden="true">{isRTL ? "← ← ←" : "→ → →"}</div>
      </div>
      <output className="lg__count"><strong>{free}</strong> {b.freeNow}</output>
    </section>
  );
}

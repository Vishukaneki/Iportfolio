import { useState } from "react";

function Slider() {
  const [active, setActive] = useState(0);

  return (
    <section id="projects">
      <div className="slides">
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className={`slide ${active === i ? "active" : ""}`}
          >
            Slide {i + 1}
          </div>
        ))}
      </div>

      <div className="radio-buttons">
        {[0, 1, 2].map(i => (
          <label key={i} onClick={() => setActive(i)}>
            ●
          </label>
        ))}
      </div>
    </section>
  );
}

export default Slider;

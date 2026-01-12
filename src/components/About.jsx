import { useEffect, useRef, useState } from "react";

function About() {
  const ref = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show2");
          observer.disconnect();
        }
      },
      { threshold: 0.6 }
    );

    if (ref.current) observer.observe(ref.current);
  }, []);

  return (
    <section ref={ref} id="about" className="about-slider-section">
      <div className="slides">

        <div className={`slide ${activeSlide === 0 ? "active" : ""}`}>
          <h1>Academics</h1>
          <p>
            Academically, I focus heavily on data structures, algorithms,
            and core computer science fundamentals. I spend most of my time
            strengthening problem-solving skills through consistent practice,
            especially in areas like dynamic programming, graphs, and trees.
          </p>
          <p>
            Alongside DSA, I actively study system design, operating systems,
            and low-level concepts to understand how software works beyond
            surface-level abstractions.
          </p>
        </div>

        <div className={`slide ${activeSlide === 1 ? "active" : ""}`}>
          <h1>Hobbies & Interests</h1>
          <p>
            Outside structured study, I enjoy exploring technology out of
            curiosity. From blockchain and decentralized systems to AI and
            large language models.
          </p>
          <p>
            Reading is a big part of my routine, especially psychology and
            thinking-focused books like <em>Thinking, Fast and Slow</em>.
          </p>
          <p>
            In my free time, I also watch anime and read manga for the
            storytelling and world-building.
          </p>
        </div>

        <div className={`slide ${activeSlide === 2 ? "active" : ""}`}>
          <h1>What I’m Working Toward</h1>
          <p>
            I’m working toward becoming a strong backend and systems-oriented
            engineer with a deep understanding of fundamentals rather than
            just frameworks.
          </p>
          <p>
            My focus is on building scalable, reliable systems, understanding
            performance and security, and applying technology to real-world
            problems.
          </p>
          <p>
            I prefer steady progress, depth, and clarity over shortcuts.
          </p>
        </div>
      </div>

      {/* NAV DOTS */}
      <div className="radio-buttons">
        {[0, 1, 2].map(i => (
          <span
            key={i}
            className={activeSlide === i ? "dot active" : "dot"}
            onClick={() => setActiveSlide(i)}
          />
        ))}
      </div>
    </section>
  );
}

export default About;

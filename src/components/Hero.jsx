import { useEffect, useRef } from "react";

function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    ref.current.classList.add("show");
  }, []);

  return (
    <section ref={ref} className="Div hidden">
      <div className="welcome-text">Welcome to my portfolio page</div>
      <div className="text2">I am VishuKaneki</div>

      <img
        src="/images/final_imgs/nichirin_1.png"
        className="nichirin"
        alt=""
      />

      <img
        src="/images/Benimaru/benimaru.png"
        className="beni"
        alt=""
      />
    </section>
  );
}

export default Hero;

import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SiLeetcode, SiCodeforces } from "react-icons/si";

export default function ContactForm() {
  return (
    <section className="contact-section" id="contact">

      {/* Background image */}
     <img src="/images/death/lordD.png" className="contact-bg bg-left" />
     <img src="/images/death/lordD.png" className="contact-bg bg-right" />


      <h2>Find Me</h2>

      <div className="contact-icons">
        <a href="https://www.linkedin.com/in/vishal-kaneki/" target="_blank">
          <FaLinkedin />
        </a>

        <a href="https://github.com/Vishukaneki" target="_blank">
          <FaGithub />
        </a>

        <a href="https://leetcode.com/u/VishuKaneki/" target="_blank">
          <SiLeetcode />
        </a>

        <a href="https://codeforces.com/profile/VISHUKANEKI" target="_blank">
          <SiCodeforces />
        </a>
      </div>

    </section>
  );
}

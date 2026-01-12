import Header from "./components/Header";
import ThemeToggle from "./components/ThemeToggle";
import Hero from "./components/Hero";
import About from "./components/About";
import Slider from "./components/Slider";
import ContactForm from "./components/ContactForm";
import useRevealOnScroll from "./hooks/useRevealOnScroll";
import TechLoop from "./components/TechLoop";
function App() {
  useRevealOnScroll();

  return (
    <>
      <Header>
       <ThemeToggle /></Header>
      <Hero />
      <About />
      <TechLoop />
      <ContactForm />
    </>
  );
}

export default App;

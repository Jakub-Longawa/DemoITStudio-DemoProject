import { useEffect, useState } from "react";
import { content } from "./data/content";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Clients from "./components/Clients";
import CTASection from "./components/CTASection";
import Pricing from "./components/Pricing";
import Team from "./components/Team";
import Testimonials from "./components/Testimonials";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import CustomCursor from "./components/CustomCursor";

export default function App() {
  const [lang, setLang] = useState("pl");
  const [isLoading, setIsLoading] = useState(true);
  const t = content[lang];

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 950);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Loader isLoading={isLoading} />
      <CustomCursor />
      <Navigation t={t} lang={lang} setLang={setLang} />
      <Hero t={t} />
      <About t={t} lang={lang} />
      <Services t={t} lang={lang} />
      <Projects t={t} lang={lang} />
      <Clients t={t} />
      <CTASection t={t} />
      <Pricing t={t} lang={lang} />
      <Team t={t} lang={lang} />
      <Testimonials t={t} lang={lang} />
      <Faq t={t} lang={lang} />
      <Contact t={t} />
      <Footer t={t} />
    </>
  );
}

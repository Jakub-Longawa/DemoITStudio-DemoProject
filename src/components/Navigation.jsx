import { useEffect, useState } from "react";
import { Button, Container, Nav, Navbar } from "react-bootstrap";
import { navIds } from "../data/content";

export default function Navigation({ t, lang, setLang }) {
  const [activeId, setActiveId] = useState("hero");
  const [clicks, setClicks] = useState(0);
  const [devMode, setDevMode] = useState(false);

  useEffect(() => {
    const sections = ["hero", ...navIds].map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.15, 0.3, 0.6] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleBrandClick = () => {
    setClicks((value) => {
      const next = value + 1;
      if (next >= 5) {
        setDevMode(true);
        setTimeout(() => setDevMode(false), 1800);
        return 0;
      }
      return next;
    });
  };

  return (
    <>
      <Navbar expand="lg" fixed="top" className="glass-nav">
        <Container>
          <Navbar.Brand href="#hero" className="brand" onClick={handleBrandClick}>DemoIT<span>Studio</span></Navbar.Brand>
          <Navbar.Toggle aria-controls="main-navbar" />
          <Navbar.Collapse id="main-navbar">
            <Nav className="ms-auto align-items-lg-center">
              {t.nav.map((item, index) => (
                <Nav.Link key={item} href={`#${navIds[index]}`} className={activeId === navIds[index] ? "active-section" : ""}>{item}</Nav.Link>
              ))}
              <Button className="lang-btn ms-lg-3" onClick={() => setLang(lang === "pl" ? "en" : "pl")}>{lang === "pl" ? "EN" : "PL"}</Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      {devMode && <div className="dev-toast">Developer Mode Activated 🚀</div>}
    </>
  );
}

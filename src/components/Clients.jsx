import { Container } from "react-bootstrap";
import { clients } from "../data/siteData";
import AnimatedSection from "./AnimatedSection";

export default function Clients({ t }) {
  return (
    <AnimatedSection id="clients" className="clients-section compact-section">
      <Container>
        <h2 className="text-center">{t.clientsTitle}</h2>
        <div className="client-strip mt-5">
          {clients.map((client) => (
            <div className="client-logo" key={client}>{client}</div>
          ))}
        </div>
        <p className="clients-note text-center mt-4">{t.clientsNote}</p>
      </Container>
    </AnimatedSection>
  );
}

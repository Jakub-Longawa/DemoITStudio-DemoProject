import { Accordion, Container } from "react-bootstrap";
import AnimatedSection from "./AnimatedSection";
import { faqs } from "../data/siteData";

export default function Faq({ t, lang }) {
  return (
    <AnimatedSection id="faq" className="dark-section">
      <Container>
        <h2 className="text-center mb-5">{t.faqTitle}</h2>

        <Accordion>
          {faqs.map((item, index) => (
            <Accordion.Item eventKey={String(index)} key={item.question.pl}>
              <Accordion.Header>{item.question[lang]}</Accordion.Header>
              <Accordion.Body>{item.answer[lang]}</Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </Container>
    </AnimatedSection>
  );
}

import { Card, Col, Container, Row } from "react-bootstrap";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { services } from "../data/siteData";

export default function Services({ t, lang }) {
  return (
    <AnimatedSection id="services" className="dark-section">
      <Container>
        <h2 className="text-center">{t.servicesTitle}</h2>

        <Row className="g-4 mt-4">
          {services.map((service) => (
            <Col md={4} key={service.title.pl}>
              <motion.div whileHover={{ y: -12, scale: 1.03 }}>
                <Card className="lux-card h-100">
                  <div className="service-icon">{service.icon}</div>
                  <h4>{service.title[lang]}</h4>
                  <p>{service.text[lang]}</p>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </AnimatedSection>
  );
}

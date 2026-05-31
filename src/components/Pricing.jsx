import { Badge, Button, Card, Col, Container, Row } from "react-bootstrap";
import AnimatedSection from "./AnimatedSection";
import { pricing } from "../data/siteData";

export default function Pricing({ t, lang }) {
  return (
    <AnimatedSection id="pricing">
      <Container>
        <h2 className="text-center">{t.pricingTitle}</h2>

        <Row className="g-4 mt-4">
          {pricing.map((plan) => (
            <Col md={4} key={plan.name}>
              <Card className={`pricing-card ${plan.featured ? "featured" : ""}`}>
                {plan.featured && <Badge className="mb-3">{t.popular}</Badge>}
                <h4>{plan.name}</h4>
                <h3>{plan.price}</h3>
                <p>{plan.description[lang]}</p>
                <Button href="#contact" className="main-btn w-100">
                  {t.choose}
                </Button>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </AnimatedSection>
  );
}

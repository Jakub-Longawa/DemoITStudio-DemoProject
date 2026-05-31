import { Card, Col, Container, Row } from "react-bootstrap";
import AnimatedSection from "./AnimatedSection";
import { testimonials } from "../data/siteData";

export default function Testimonials({ t, lang }) {
  return (
    <AnimatedSection id="reviews">
      <Container>
        <h2 className="text-center">{t.testimonialsTitle}</h2>

        <Row className="g-4 mt-4">
          {testimonials.map((review) => (
            <Col md={4} key={review.author}>
              <Card className="review-card">
                <p>“{review.text[lang]}”</p>
                <strong>{review.author}</strong>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </AnimatedSection>
  );
}

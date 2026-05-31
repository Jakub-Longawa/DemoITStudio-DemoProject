import { Button, Col, Container, Form, Row } from "react-bootstrap";
import AnimatedSection from "./AnimatedSection";

export default function Contact({ t }) {
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const message = form.get("message");

    const subject = encodeURIComponent(`Nowe zapytanie od ${name}`);
    const body = encodeURIComponent(`Imię: ${name}\nEmail: ${email}\n\nWiadomość:\n${message}`);

    window.location.href = `mailto:kontakt@demoitstudio.pl?subject=${subject}&body=${body}`;
  };

  return (
    <AnimatedSection id="contact">
      <Container>
        <Row className="justify-content-center">
          <Col lg={7}>
            <div className="contact-box">
              <h2>{t.contactTitle}</h2>
              <p>{t.contactText}</p>

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Control required name="name" placeholder="Imię / Name" />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Control required type="email" name="email" placeholder="Email" />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Control required as="textarea" rows={5} name="message" placeholder="Wiadomość / Message" />
                </Form.Group>

                <Button type="submit" className="main-btn w-100">
                  {t.send}
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </AnimatedSection>
  );
}

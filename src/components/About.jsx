import { Card, Col, Container, Row } from "react-bootstrap";
import CountUpPackage from "react-countup";

const CountUp = CountUpPackage.default || CountUpPackage;
import AnimatedSection from "./AnimatedSection";
import { stats } from "../data/siteData";

export default function About({ t, lang }) {
  return (
    <AnimatedSection id="about">
      <Container>
        <Row className="align-items-center">
          <Col lg={6}>
            <h2>{t.aboutTitle}</h2>
            <p className="lead-text">{t.aboutText}</p>
          </Col>

          <Col lg={6}>
            <Row className="g-4">
              {stats.map((stat) => (
                <Col md={4} key={stat.label.pl}>
                  <Card className="stat-card">
                    <h3>
                      <CountUp end={stat.value} duration={2.2} enableScrollSpy scrollSpyOnce />
                      {stat.suffix}
                    </h3>
                    <p>{stat.label[lang]}</p>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
    </AnimatedSection>
  );
}

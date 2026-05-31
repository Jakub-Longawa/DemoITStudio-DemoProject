import { Badge, Button, Col, Container, Row } from "react-bootstrap";
import { motion } from "framer-motion";
import ParticlesBackground from "./ParticlesBackground";

const dashboardItems = [
  { label: "Revenue", value: "+32%", width: "76%" },
  { label: "Automation", value: "84%", width: "84%" },
  { label: "Deploy speed", value: "3.2x", width: "62%" },
];

export default function Hero({ t }) {
  return (
    <header id="hero" className="hero">
      <ParticlesBackground />
      <div className="orb orb-one" />
      <div className="orb orb-two" />

      <Container>
        <Row className="align-items-center min-vh-100 hero-row">
          <Col lg={7}>
            <motion.div initial={{ opacity: 0, y: 45 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <Badge className="hero-badge mb-4">Premium IT Solutions</Badge>
              <h1>{t.heroTitle}</h1>
              <p className="hero-text">{t.heroText}</p>

              <div className="d-flex gap-3 flex-wrap mt-4">
                <Button href="#contact" className="main-btn">{t.cta}</Button>
                <Button href="#services" className="ghost-btn">{t.secondCta}</Button>
              </div>
            </motion.div>
          </Col>

          <Col lg={5} className="mt-5 mt-lg-0">
            <motion.div className="dashboard-shell" initial={{ opacity: 0, scale: 0.84, rotate: -5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, type: "spring" }}>
              <motion.div className="floating-card floating-card-one" animate={{ y: [0, -18, 0] }} transition={{ duration: 4, repeat: Infinity }}>
                <span>120+</span><small>Projects</small>
              </motion.div>
              <motion.div className="floating-card floating-card-two" animate={{ y: [0, 16, 0] }} transition={{ duration: 4.7, repeat: Infinity }}>
                <span>98%</span><small>Satisfaction</small>
              </motion.div>

              <div className="premium-dashboard">
                <div className="dashboard-top">
                  <div>
                    <small>DemoIT Growth OS</small>
                    <h3>Executive Dashboard</h3>
                  </div>
                  <div className="live-pill">LIVE</div>
                </div>

                <div className="dashboard-grid">
                  <div className="dashboard-metric large">
                    <small>Conversion</small>
                    <strong>+48%</strong>
                    <span>vs previous quarter</span>
                  </div>
                  <div className="dashboard-ring"><span>92</span><small>Score</small></div>
                </div>

                <div className="dashboard-bars">
                  {dashboardItems.map((item) => (
                    <div className="bar-row" key={item.label}>
                      <div><span>{item.label}</span><strong>{item.value}</strong></div>
                      <div className="bar-track"><motion.span initial={{ width: 0 }} animate={{ width: item.width }} transition={{ duration: 1.4, delay: 0.5 }} /></div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </header>
  );
}

import { Badge, Button, Card, Col, Container, Row } from "react-bootstrap";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { projects } from "../data/siteData";

export default function Projects({ t, lang }) {
  return (
    <AnimatedSection id="projects">
      <Container>
        <div className="section-heading text-center mx-auto">
          <h2>{t.projectsTitle}</h2>
          <p>{t.projectsText}</p>
        </div>

        <Row className="g-4 mt-4">
          {projects.map((project, index) => (
            <Col lg={4} key={project.name}>
              <motion.div whileHover={{ y: -12, rotateX: 3, rotateY: index % 2 ? -2 : 2 }}>
                <Card className="project-card h-100">
                  <div className="project-preview">
                    <div className="project-browser-dots"><span /><span /><span /></div>
                    <div className="project-chart">
                      <span style={{ height: "36%" }} />
                      <span style={{ height: "58%" }} />
                      <span style={{ height: "44%" }} />
                      <span style={{ height: "82%" }} />
                    </div>
                    <div className="project-kpi">
                      <strong>{project.metric}</strong>
                      <small>{project.metricLabel[lang]}</small>
                    </div>
                  </div>

                  <Badge className="project-type mb-3">{project.type[lang]}</Badge>
                  <h4>{project.name}</h4>
                  <p>{project.description[lang]}</p>
                  <div className="tech-stack">
                    {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
                  </div>
                  <Button href="#contact" className="ghost-btn mt-4">{t.viewCase}</Button>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </AnimatedSection>
  );
}

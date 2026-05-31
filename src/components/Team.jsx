import { useState } from "react";
import { Badge, Button, Card, Col, Container, Modal, Row } from "react-bootstrap";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { team } from "../data/siteData";

export default function Team({ t, lang }) {
  const [selectedMember, setSelectedMember] = useState(null);

  return (
    <AnimatedSection id="team" className="dark-section">
      <Container>
        <h2 className="text-center">{t.teamTitle}</h2>
        <p className="team-hint text-center mt-3">
          {lang === "pl"
            ? "Kliknij w członka zespołu, aby poznać szczegóły."
            : "Click a team member to view details."}
        </p>

        <Row className="g-4 mt-4">
          {team.map((member) => (
            <Col md={4} key={member.name}>
              <motion.div whileHover={{ y: -12, scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Card
                  className="team-card clickable-team-card"
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedMember(member)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedMember(member);
                    }
                  }}
                >
                  <div className="avatar">{member.name[0]}</div>
                  <h4>{member.name}</h4>
                  <p>{member.role}</p>
                  <span className="member-more">
                    {lang === "pl" ? "Zobacz profil" : "View profile"}
                  </span>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>

        <Modal
          show={Boolean(selectedMember)}
          onHide={() => setSelectedMember(null)}
          centered
          className="team-modal"
        >
          {selectedMember && (
            <>
              <Modal.Header closeButton>
                <Modal.Title>{selectedMember.name}</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <div className="modal-avatar">{selectedMember.name[0]}</div>
                <p className="modal-role">{selectedMember.role}</p>
                <p className="modal-bio">{selectedMember.bio[lang]}</p>
                <div className="modal-experience">{selectedMember.experience[lang]}</div>
                <div className="skills-list mt-4">
                  {selectedMember.skills.map((skill) => (
                    <Badge key={skill} className="skill-badge">
                      {skill}
                    </Badge>
                  ))}
                </div>
                <div className="member-links mt-4">
                  <Button href={selectedMember.links.linkedin} target="_blank" className="ghost-btn">LinkedIn</Button>
                  <Button href={selectedMember.links.github} target="_blank" className="ghost-btn">GitHub</Button>
                  <Button href={selectedMember.links.email} className="ghost-btn">Email</Button>
                </div>
              </Modal.Body>
            </>
          )}
        </Modal>
      </Container>
    </AnimatedSection>
  );
}

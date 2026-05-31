import { Button, Container } from "react-bootstrap";
import { motion } from "framer-motion";

export default function CTASection({ t }) {
  return (
    <section className="cta-band">
      <Container>
        <motion.div
          className="cta-inner"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="eyebrow">Premium delivery</span>
            <h2>{t.ctaBandTitle}</h2>
            <p>{t.ctaBandText}</p>
          </div>
          <Button href="#contact" className="main-btn cta-button">{t.talk}</Button>
        </motion.div>
      </Container>
    </section>
  );
}

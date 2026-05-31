import { Container } from "react-bootstrap";

export default function Footer({ t }) {
  return (
    <footer>
      <Container>
        <p>
          © {new Date().getFullYear()} DemoIT Studio • Projekt demonstracyjny wykonany przez{" "}
          <a
            href="https://portfolio-nu-one-q9k6tpnn4z.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            Jakub Longawa
          </a>
        </p>
        <small className="footer-disclaimer">{t.footerDisclaimer}</small>
      </Container>
    </footer>
  );
}

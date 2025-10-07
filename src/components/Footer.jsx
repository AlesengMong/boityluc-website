import { Container } from "react-bootstrap";

function Footer() {
  return (
    <footer className="bg-dark text-white py-3 mt-5">
      <Container className="text-center">
        <p>© {new Date().getFullYear()} BoityLuc IT Solutions. All rights reserved.</p>
      </Container>
    </footer>
  );
}

export default Footer;

import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function NavigationBar() {
  return (
    <Navbar bg="dark" variant="dark" sticky="top">
      <Container>
        {/* Logo / Brand */}
        <Navbar.Brand as={Link} to="/" className="fw-bold">
          BoityLuc <span style={{ color: "#0d6efd" }}>IT</span>
        </Navbar.Brand>

        {/* Navigation Links (always visible) */}
        <Nav className="ms-auto align-items-center">
      
          <Nav.Link as={Link} to="/about">About</Nav.Link>
          <Nav.Link as={Link} to="/services">Services</Nav.Link>
          <Nav.Link as={Link} to="/contact">Contact</Nav.Link>

          {/* Get a Quote Button */}
          <Button 
            as={Link} 
            to="/contact" 
            variant="primary" 
            className="ms-3"
          >
            Get a Quote
          </Button>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;


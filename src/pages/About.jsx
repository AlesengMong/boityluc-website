import { Container, Row, Col, Card } from "react-bootstrap";

function About() {
  return (
    <>
      <style>
        {`
          .about-section {
            background: #f8f9fa;
            padding: 60px 30px;
            border-radius: 12px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
            margin-bottom: 50px;
            overflow: hidden;
          }
          .about-title, .about-text {
            opacity: 0;
            transform: translateY(30px);
            animation: slideIn 1s forwards;
          }
          .about-title {
            font-size: 2.5rem;
            font-weight: bold;
            margin-bottom: 20px;
            color: #0d6efd;
            text-align: center;
            animation-delay: 0.2s;
          }
          .about-text {
            font-size: 1.1rem;
            line-height: 1.7;
            text-align: center;
            color: #333;
            max-width: 800px;
            margin: 0 auto;
            animation-delay: 0.5s;
          }
          @keyframes slideIn {
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .team-title {
            font-size: 2rem;
            font-weight: bold;
            margin: 40px 0 20px;
            text-align: center;
            color: #0d6efd;
            opacity: 0;
            transform: translateY(30px);
            animation: slideIn 1s forwards;
            animation-delay: 0.7s;
          }

          .team-card {
            text-align: center;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            border: none;
            border-radius: 12px;
            overflow: hidden;
            opacity: 0;
            transform: translateY(30px);
            animation: slideIn 1s forwards;
            animation-delay: 0.9s;
          }

          .team-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 6px 20px rgba(0,0,0,0.15);
          }

          .team-card img {
            height: 250px;
            object-fit: cover;
          }
          .team-card h5 {
            margin-top: 15px;
            font-weight: bold;
            color: #0d6efd;
          }
          .team-card p {
            color: #555;
          }
        `}
      </style>

      <Container className="my-5 about-section">
        <h2 className="about-title">About Us</h2>
        <p className="about-text">
          At <strong>BoityLuc IT Solutions</strong>, we are passionate about
          empowering businesses with technology. From <em>software development</em> 
          and <em>networking</em> to <em>cybersecurity</em> and <em>cloud solutions</em>, 
          we design innovative IT services tailored to meet your business goals.
          <br /><br />
          The name <strong>BoityLuc</strong> is inspired by our founders' parents' names: 
          <strong>Boitumelo</strong> and <strong>Lucas</strong>, reflecting our values of 
          family, dedication, and innovation.
          <br /><br />
          Our mission is simple: to help organizations thrive in the digital age by 
          delivering reliable, secure, and scalable solutions.
        </p>
      </Container>

      <Container>
        <h3 className="team-title">Meet Our Founder</h3>
        <Row className="g-4 justify-content-center">
          <Col md={4}>
            <Card className="team-card">
              <Card.Body>
                <h5>Ofentse Mong</h5>
                <p>Founder & CEO</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default About;

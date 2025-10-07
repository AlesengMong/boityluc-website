import { Container, Button, Row, Col, Card } from "react-bootstrap";
import { FiZap, FiLock, FiUsers } from "react-icons/fi";

function Home() {
  return (
    <div>
      <style>
        {`
          /* Hero Section */
          .home-hero {
            position: relative;
            background: linear-gradient(135deg, #0d6efd, #6610f2),
                        url('/images/tech-bg.jpg') center/cover no-repeat;
            background-blend-mode: overlay;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            text-align: center;
            animation: fadeIn 1.5s ease-in;
          }

          .home-hero h1 {
            font-size: 3.5rem;
            font-weight: 800;
            margin-bottom: 1rem;
            text-transform: uppercase;
            letter-spacing: 2px;
            background: linear-gradient(90deg, #00f2fe, #4facfe);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: glow 2s ease-in-out infinite alternate;
          }

          .home-hero p {
            font-size: 1.3rem;
            margin-bottom: 2rem;
            color: #f1f1f1;
          }

          .cta-btn {
            font-size: 1.1rem;
            padding: 12px 35px;
            border-radius: 50px;
            background: linear-gradient(90deg, #ff512f, #dd2476);
            border: none;
            color: white;
            transition: all 0.3s ease;
          }

          .cta-btn:hover {
            background: linear-gradient(90deg, #dd2476, #ff512f);
            transform: scale(1.08);
            box-shadow: 0 0 15px rgba(255, 81, 47, 0.8);
          }

          /* Features Section */
          .features {
            padding: 70px 0;
            background: #f9f9f9;
          }

          .feature-card {
            text-align: center;
            padding: 35px 25px;
            border: none;
            border-radius: 16px;
            background: white;
            box-shadow: 0 6px 20px rgba(0,0,0,0.1);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }

          .feature-card:hover {
            transform: translateY(-10px) scale(1.03);
            box-shadow: 0 12px 25px rgba(0,0,0,0.2);
          }

          .feature-icon {
            font-size: 3rem;
            color: #0d6efd;
            margin-bottom: 15px;
          }

          /* Animations */
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          @keyframes glow {
            from { text-shadow: 0 0 10px #00f2fe, 0 0 20px #4facfe; }
            to { text-shadow: 0 0 20px #00f2fe, 0 0 40px #4facfe; }
          }

          @media (max-width: 768px) {
            .home-hero h1 {
              font-size: 2.2rem;
            }
            .home-hero p {
              font-size: 1rem;
            }
          }
        `}
      </style>

      {/* Hero Section */}
      <div className="home-hero">
        <Container className="content">
          <h1>BoityLuc IT Solutions</h1>
          <p>Driving young businesses with energy, innovation, and tech power 🚀</p>
          <Button className="cta-btn">Start Your Journey</Button>
        </Container>
      </div>

      {/* Features Section */}
      <div className="features">
        <Container>
          <h2 className="text-center mb-5">Why Young Businesses Love Us</h2>
          <Row>
            <Col md={4}>
              <Card className="feature-card">
                <FiZap className="feature-icon" />
                <h4>Fast & Agile</h4>
                <p>We move quickly, adapting to your business needs with energy and passion.</p>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="feature-card">
                <FiLock className="feature-icon" />
                <h4>Secure Future</h4>
                <p>Your business is protected with cutting-edge security solutions.</p>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="feature-card">
                <FiUsers className="feature-icon" />
                <h4>People First</h4>
                <p>We collaborate closely with energetic leaders to bring visions alive.</p>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
}

export default Home;

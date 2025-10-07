import { useState } from "react";
import { Container, Card, Row, Col, Collapse, Button } from "react-bootstrap";
import { FiCode, FiWifi, FiMonitor, FiCamera, FiCloud } from "react-icons/fi";

function Services() {
  const [openService, setOpenService] = useState(null);

  const toggleService = (service) => {
    setOpenService(openService === service ? null : service);
  };

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Our Services</h2>
      <Row>
        {/* IT Support */}
        <Col md={4}>
          <Card className="mb-3 shadow-sm text-center">
            <Card.Body>
              <FiMonitor size={50} color="#0d6efd" className="mb-3" />
              <Card.Title>IT Support</Card.Title>
              <Card.Text>Reliable technical assistance for businesses.</Card.Text>
              <Button
                variant="outline-primary"
                size="sm"
                onClick={() => toggleService("support")}
              >
                {openService === "support" ? "Hide Details" : "View Details"}
              </Button>
              <Collapse in={openService === "support"}>
                <div className="mt-3 text-start">
                  <ul>
                    <li>Hardware & software troubleshooting</li>
                    <li>Computer, laptop & printer repairs</li>
                    <li>User training & IT consulting</li>
                    <li>Microsoft Office support</li>
                  </ul>
                </div>
              </Collapse>
            </Card.Body>
          </Card>
        </Col>

        {/* Networking */}
        <Col md={4}>
          <Card className="mb-3 shadow-sm text-center">
            <Card.Body>
              <FiWifi size={50} color="#0d6efd" className="mb-3" />
              <Card.Title>Networking Solutions</Card.Title>
              <Card.Text>Secure and reliable network infrastructure.</Card.Text>
              <Button
                variant="outline-primary"
                size="sm"
                onClick={() => toggleService("networking")}
              >
                {openService === "networking" ? "Hide Details" : "View Details"}
              </Button>
              <Collapse in={openService === "networking"}>
                <div className="mt-3 text-start">
                  <ul>
                    <li>LAN/WAN setup & maintenance</li>
                    <li>Wi-Fi installation & optimization</li>
                    <li>Firewall & security configuration</li>
                    <li>Structured cabling</li>
                  </ul>
                </div>
              </Collapse>
            </Card.Body>
          </Card>
        </Col>

        {/* Software Development */}
        <Col md={4}>
          <Card className="mb-3 shadow-sm text-center">
            <Card.Body>
              <FiCode size={50} color="#0d6efd" className="mb-3" />
              <Card.Title>Software Development</Card.Title>
              <Card.Text>Custom-built applications for your business.</Card.Text>
              <Button
                variant="outline-primary"
                size="sm"
                onClick={() => toggleService("software")}
              >
                {openService === "software" ? "Hide Details" : "View Details"}
              </Button>
              <Collapse in={openService === "software"}>
                <div className="mt-3 text-start">
                  <ul>
                    <li>Web & mobile app development</li>
                    <li>Custom business applications</li>
                    <li>Database systems & integration</li>
                    <li>Automation solutions</li>
                  </ul>
                </div>
              </Collapse>
            </Card.Body>
          </Card>
        </Col>

        {/* CCTV & Security */}
        <Col md={6}>
          <Card className="mb-3 shadow-sm text-center">
            <Card.Body>
              <FiCamera size={50} color="#0d6efd" className="mb-3" />
              <Card.Title>CCTV & Security Systems</Card.Title>
              <Card.Text>
                Protecting your premises with modern security systems.
              </Card.Text>
              <Button
                variant="outline-primary"
                size="sm"
                onClick={() => toggleService("cctv")}
              >
                {openService === "cctv" ? "Hide Details" : "View Details"}
              </Button>
              <Collapse in={openService === "cctv"}>
                <div className="mt-3 text-start">
                  <ul>
                    <li>Camera installation & monitoring</li>
                    <li>Access control systems</li>
                    <li>Alarm integration</li>
                  </ul>
                </div>
              </Collapse>
            </Card.Body>
          </Card>
        </Col>

        {/* Microsoft Office & Cloud */}
        <Col md={6}>
          <Card className="mb-3 shadow-sm text-center">
            <Card.Body>
              <FiCloud size={50} color="#0d6efd" className="mb-3" />
              <Card.Title>Microsoft Office & Cloud Solutions</Card.Title>
              <Card.Text>
                Helping your business move to the cloud with ease.
              </Card.Text>
              <Button
                variant="outline-primary"
                size="sm"
                onClick={() => toggleService("cloud")}
              >
                {openService === "cloud" ? "Hide Details" : "View Details"}
              </Button>
              <Collapse in={openService === "cloud"}>
                <div className="mt-3 text-start">
                  <ul>
                    <li>Microsoft 365 setup (Word, Excel, Outlook, Teams)</li>
                    <li>OneDrive & SharePoint integration</li>
                    <li>Cloud migration services</li>
                    <li>Google Workspace setup</li>
                  </ul>
                </div>
              </Collapse>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Services;

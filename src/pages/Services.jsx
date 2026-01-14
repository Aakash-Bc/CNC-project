import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, ButtonGroup } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import structureImage from '../assets/images/structure.jpg';
import itImage from '../assets/images/it-image.jpeg';

function Services({ department }) {
  const { id } = useParams();
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [structureImage, itImage];

  useEffect(() => {
    if (department === 'all') {
      const interval = setInterval(() => {
        setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
      }, 5000); // 5 seconds

      return () => clearInterval(interval);
    }
  }, [department, slides.length]);

  const services = [
    { id: 1, dept: 'civil', title: 'Structural Design & Analysis', description: 'Comprehensive structural engineering design, analysis, and optimization for buildings and infrastructure.', icon: '🏗️', details: 'Our structural design and analysis services utilize advanced software like SAP2000 and ETABS to ensure safety, cost-effectiveness, and compliance with international building codes. We provide complete structural solutions from concept to construction drawings.' },
    { id: 2, dept: 'civil', title: 'Site Assessment & Surveying', description: 'Detailed site evaluation, topographic surveying, and geotechnical investigations.', icon: '📐', details: 'We conduct comprehensive site assessments including topographic surveys, soil testing, environmental impact assessments, and geotechnical investigations. Our team uses state-of-the-art surveying equipment and software to provide accurate data for project planning.' },
    { id: 3, dept: 'civil', title: 'Project Management & Supervision', description: 'Full project lifecycle management, construction supervision, and quality assurance.', icon: '📋', details: 'Our project management services cover the entire project lifecycle using advanced tools like Primavera P6. We provide construction supervision, quality control, progress monitoring, and ensure projects are delivered on time and within budget.' },
    { id: 4, dept: 'civil', title: 'Compliance & Regulatory Services', description: 'Ensuring all projects meet local building codes, environmental regulations, and safety standards.', icon: '⚖️', details: 'We handle all regulatory approvals, permit applications, and ensure compliance with local building codes, environmental regulations, and safety standards. Our team stays updated with the latest regulations to keep your projects compliant.' },
    { id: 5, dept: 'civil', title: 'Construction Quality Control', description: 'On-site quality monitoring, material testing, and construction methodology optimization.', icon: '🔍', details: 'Our quality control services include on-site monitoring, material testing for concrete, steel, and soil, daily inspection reports, and optimization of construction methods. We ensure all work meets the highest quality standards.' },
    { id: 6, dept: 'it', title: 'BIM Consulting & Implementation', description: 'Building Information Modeling strategy, software selection, and team training.', icon: '🏢', details: 'We help implement BIM workflows using software like Revit, Navisworks, and Autodesk Construction Cloud. Our services include strategy development, software selection, team training, and process optimization for better project outcomes.' },
    { id: 7, dept: 'it', title: 'Construction Software Integration', description: 'Seamless integration of project management, estimation, and scheduling software.', icon: '🔗', details: 'We integrate various construction software solutions including Procore, Buildertrend, and custom APIs. This creates unified workflows that improve efficiency, reduce errors, and provide real-time project visibility.' },
    { id: 8, dept: 'it', title: 'IoT & Sensor Systems', description: 'Smart construction monitoring with IoT sensors for real-time data collection and analysis.', icon: '📡', details: 'Our IoT solutions include environmental sensors, equipment monitoring, safety systems, and real-time data analytics. We help construction teams make data-driven decisions and improve site productivity.' },
    { id: 9, dept: 'it', title: 'Digital Twin Development', description: 'Creating virtual replicas of construction projects for simulation and optimization.', icon: '🤖', details: 'We develop digital twins using advanced simulation software to model construction processes, predict outcomes, and optimize project delivery. This technology helps identify issues before they occur on site.' },
    { id: 10, dept: 'it', title: 'Data Analytics & Reporting', description: 'Advanced analytics for construction data, performance metrics, and predictive insights.', icon: '📊', details: 'Our data analytics services transform construction data into actionable insights. We provide custom dashboards, performance metrics, predictive analytics, and automated reporting to improve decision-making.' },
    { id: 11, dept: 'all', title: 'Integrated Solutions', description: 'We combine civil knowledge with IT capabilities to deliver smart solutions.', icon: '🔄', details: 'Our integrated approach combines traditional civil engineering expertise with cutting-edge IT solutions. This unique combination delivers innovative, efficient, and cost-effective solutions for modern construction challenges.' }
  ];

  const filteredServices = services.filter(s => department === 'all' || s.dept === 'all' || s.dept === department);

  if (id) {
    const service = services.find(s => s.id === parseInt(id));
    if (!service) {
      return (
        <Container fluid className="py-5" style={{ minHeight: '100vh' }}>
          <h1 className="text-center">Service Not Found</h1>
          <div className="text-center mt-4">
            <Button as={Link} to="/services" variant="primary">Back to Services</Button>
          </div>
        </Container>
      );
    }

    return (
      <div id="services" style={{ minHeight: '100vh' }}>
        {/* Hero Section for Individual Service */}
        <section className="py-5 bg-light">
          <Container fluid>
            <Row className="align-items-center">
              <Col lg={8} className="mx-auto text-center">
                <div className="mb-4">
                  <div style={{ fontSize: '5rem', marginBottom: '2rem' }}>{service.icon}</div>
                  <h1 className="display-4 fw-bold text-primary mb-4">
                    {service.title}
                  </h1>
                  <div className="mx-auto mb-4" style={{
                    width: '100px',
                    height: '4px',
                    background: 'linear-gradient(45deg, #4a90e2, #357abd)',
                    borderRadius: '2px'
                  }}></div>
                </div>
                <p className="lead text-muted" style={{
                  fontSize: '1.3rem',
                  lineHeight: '1.7',
                  maxWidth: '900px',
                  margin: '0 auto'
                }}>
                  {service.description}
                </p>
              </Col>
            </Row>
          </Container>
        </section>

        {/* Service Details Section */}
        <section className="py-5">
          <Container fluid>
            <Row className="justify-content-center">
              <Col lg={8}>
                <Card className="border-0 shadow-lg">
                  <Card.Body className="p-5">
                    <Card.Text className="mb-5" style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#6c757d' }}>
                      {service.details}
                    </Card.Text>
                    <div className="d-flex justify-content-center gap-3">
                      <Button as={Link} to="/services" variant="outline-primary" size="lg" className="px-4 py-3 fw-bold" style={{
                        borderRadius: '50px',
                        border: '2px solid #4a90e2',
                        transition: 'all 0.3s ease'
                      }}>
                        ← Back to Services
                      </Button>
                      <Button as={Link} to="/contact" variant="primary" size="lg" className="px-4 py-3 fw-bold" style={{
                        borderRadius: '50px',
                        border: 'none',
                        boxShadow: '0 5px 15px rgba(74,144,226,0.3)',
                        transition: 'all 0.3s ease'
                      }}>
                        Get Started Today →
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Container>
        </section>
      </div>
    );
  }

  return (
    <div id="services" style={{ minHeight: '100vh' }}>
      {/* Hero Section */}
      <section className="py-5" style={{
        background: department === 'civil' ? `url('/src/assets/images/civilserv.webp') center/cover no-repeat` :
                 department === 'it' ? `url('/src/assets/images/itser.jpeg') center/cover no-repeat` :
                 `url(${slides[currentSlide]}) center/cover no-repeat`,
        position: 'relative',
        overflow: 'hidden',
        transition: department === 'all' ? 'background-image 1s ease-in-out' : 'none'
      }}>
        <Container fluid style={{ position: 'relative', zIndex: 2 }}>
          <Row className="align-items-center min-vh-75">
            <Col lg={8} className="mx-auto text-center">
              <div className="mb-4">
                <h1 className={`display-3 fw-bold mb-4 ${(department === 'it' || department === 'all') ? 'text-white' : 'text-dark'}`} style={{
                  textShadow: (department === 'it' || department === 'all') ? '3px 3px 6px rgba(0,0,0,0.9), 0px 0px 10px rgba(0,0,0,0.7)' : 'none'
                }}>
                  Our Services
                </h1>
                <div className="mx-auto mb-4" style={{
                  width: '100px',
                  height: '4px',
                  background: 'linear-gradient(45deg, #4a90e2, #357abd)',
                  borderRadius: '2px'
                }}></div>
              </div>
              <p className={`lead mb-4 ${(department === 'it' || department === 'all') ? 'text-white' : 'text-dark'}`} style={{
                fontSize: '1.3rem',
                lineHeight: '1.7',
                maxWidth: '900px',
                margin: '0 auto',
                fontWeight: '400',
                letterSpacing: '0.5px',
                textShadow: (department === 'it' || department === 'all') ? '2px 2px 4px rgba(0,0,0,0.8)' : '0 1px 2px rgba(0,0,0,0.1)',
                opacity: '0.9',
                padding: '0 20px'
              }}>
                Comprehensive civil engineering and IT solutions tailored to construction and infrastructure projects.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Statistics Section */}
      <section className="py-5 bg-white">
        <Container fluid>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="display-5 fw-bold text-primary mb-4">Why Choose Our Services?</h2>
              <p className="lead text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
                Delivering excellence through innovation, expertise, and proven results.
              </p>
            </Col>
          </Row>
          <Row className="g-4">
            <Col md={3} className="text-center">
              <div className="p-4 rounded-3" style={{
                background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)',
                border: '2px solid #2196f3',
                transition: 'all 0.3s ease'
              }}>
                <div style={{ fontSize: '3rem', color: '#1976d2', marginBottom: '1rem' }}>🏆</div>
                <h3 className="fw-bold text-primary mb-2">500+</h3>
                <p className="text-muted mb-0">Projects Completed</p>
              </div>
            </Col>
            <Col md={3} className="text-center">
              <div className="p-4 rounded-3" style={{
                background: 'linear-gradient(135deg, #f3e5f5 0%, #e1bee7 100%)',
                border: '2px solid #9c27b0',
                transition: 'all 0.3s ease'
              }}>
                <div style={{ fontSize: '3rem', color: '#7b1fa2', marginBottom: '1rem' }}>👥</div>
                <h3 className="fw-bold text-primary mb-2">50+</h3>
                <p className="text-muted mb-0">Expert Engineers</p>
              </div>
            </Col>
            <Col md={3} className="text-center">
              <div className="p-4 rounded-3" style={{
                background: 'linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 100%)',
                border: '2px solid #4caf50',
                transition: 'all 0.3s ease'
              }}>
                <div style={{ fontSize: '3rem', color: '#388e3c', marginBottom: '1rem' }}>📈</div>
                <h3 className="fw-bold text-primary mb-2">98%</h3>
                <p className="text-muted mb-0">Client Satisfaction</p>
              </div>
            </Col>
            <Col md={3} className="text-center">
              <div className="p-4 rounded-3" style={{
                background: 'linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%)',
                border: '2px solid #ff9800',
                transition: 'all 0.3s ease'
              }}>
                <div style={{ fontSize: '3rem', color: '#f57c00', marginBottom: '1rem' }}>⏱️</div>
                <h3 className="fw-bold text-primary mb-2">15+</h3>
                <p className="text-muted mb-0">Years Experience</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Services Section */}
      <section className="py-5" style={{
        background: 'linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%)'
      }}>
        <Container fluid>
          <Row className="mb-5">
            <Col lg={8} className="mx-auto text-center">
              <h2 className="display-4 fw-bold text-primary mb-4">
                {department === 'civil' ? 'Civil Engineering Services' :
                 department === 'it' ? 'IT & Digital Services' :
                 'All Our Services'}
              </h2>
              <p className="lead text-muted" style={{ maxWidth: '700px', margin: '0 auto' }}>
                {department === 'civil' ? 'Expert civil engineering solutions from design to construction completion.' :
                 department === 'it' ? 'Cutting-edge digital solutions to transform your construction processes.' :
                 'Integrated civil engineering and IT solutions for modern construction challenges.'}
              </p>
            </Col>
          </Row>

          <Row className="g-4">
            {filteredServices.map(service => (
              <Col md={6} lg={4} key={service.id}>
                <Card className={`h-100 border-0 shadow-sm`} style={{
                  backgroundColor: service.dept === 'civil' ? '#e8f5e8' : service.dept === 'it' ? '#e0f2fe' : '#e8f4fd',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  border: `1px solid ${service.dept === 'civil' ? '#28a745' : service.dept === 'it' ? '#17a2b8' : '#007bff'}`
                }} onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px)';
                  e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.15)';
                  e.currentTarget.style.borderColor = service.dept === 'civil' ? '#28a745' : service.dept === 'it' ? '#17a2b8' : '#007bff';
                }} onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
                  e.currentTarget.style.borderColor = service.dept === 'civil' ? '#28a745' : service.dept === 'it' ? '#17a2b8' : '#007bff';
                }}>
                  <Card.Body className="text-center p-4">
                    <div style={{
                      fontSize: '3rem',
                      marginBottom: '1.5rem',
                      color: service.dept === 'civil' ? '#28a745' : service.dept === 'it' ? '#17a2b8' : '#007bff'
                    }}>
                      {service.icon}
                    </div>
                    <Card.Title className="text-primary fw-bold mb-3" style={{ fontSize: '1.25rem' }}>
                      {service.title}
                    </Card.Title>
                    <Card.Text className="text-muted mb-4" style={{ fontSize: '1rem', lineHeight: '1.5' }}>
                      {service.description}
                    </Card.Text>
                    <Link to={`/services/${service.id}`} className="btn btn-primary fw-bold text-white" style={{
                      borderRadius: '25px',
                      padding: '0.75rem 2rem',
                      textDecoration: 'none',
                      display: 'inline-block',
                      transition: 'all 0.3s ease',
                      border: 'none',
                      backgroundColor: '#0f62fe'
                    }}>
                      Learn More →
                    </Link>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-5" style={{
        background: 'linear-gradient(135deg, #4a90e2 0%, #357abd 100%)',
        color: 'white'
      }}>
        <Container className="text-center">
          <h2 className="display-4 fw-bold mb-4">Ready to Transform Your Construction Projects?</h2>
          <p className="lead mb-4" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Let's discuss how our integrated engineering and technology solutions can help you achieve your project goals.
          </p>
          <Button as={Link} to="/contact" variant="light" size="lg" className="px-5 py-3 fw-bold" style={{
            borderRadius: '50px',
            border: 'none',
            boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
            transition: 'all 0.3s ease'
          }}>
            Start Your Project Today →
          </Button>
        </Container>
      </section>
    </div>
  );
}

export default Services;

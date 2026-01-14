import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useDepartment } from '../contexts/DepartmentContext';

function About() {
  const { department } = useDepartment();
  return (
    <div id="about" style={{ minHeight: '100vh' }}>
      {/* Hero Section */}
      <section className="py-5 position-relative overflow-hidden" style={{
        background: 'linear-gradient(135deg, #4a90e2 0%, #357abd 100%)',
        minHeight: '80vh'
      }}>
        <div className="hero-overlay position-absolute w-100 h-100" style={{
          background: 'url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80) center/cover no-repeat',
          opacity: 0.1
        }}></div>
        <Container fluid className="position-relative z-index-1">
          <Row className="align-items-center min-vh-75">
            <Col lg={8} className="mx-auto text-center text-white">
              <h1 className="display-2 fw-bold mb-4" style={{
                textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
              }}>
                About CNC Consultant
              </h1>
              <div className="mx-auto mb-4" style={{
                width: '100px',
                height: '4px',
                background: 'linear-gradient(45deg, #ffffff, #e9ecef)',
                borderRadius: '2px'
              }}></div>
              <p className="lead mb-4" style={{
                fontSize: '1.3rem',
                lineHeight: '1.7',
                textShadow: '1px 1px 2px rgba(0,0,0,0.2)',
                maxWidth: '900px',
                margin: '0 auto'
              }}>
                CNC Consultant brings together civil engineering expertise and modern IT solutions to help clients deliver projects safely, on time and within budget.
              </p>
              <Button as={Link} to="/contact" size="lg" variant="light" className="px-4 py-3 fw-bold shadow-lg" style={{
                borderRadius: '50px',
                border: 'none'
              }}>
                Get Started Today →
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      

      {/* Vision & Mission Section */}
      <section className="py-5">
        <Container fluid>
          <Row className="mb-5">
            <Col lg={10} className="mx-auto">
              <div className="text-center mb-5">
                <h2 className="display-4 fw-bold text-primary mb-4">Our Vision & Mission</h2>
                <p className="lead text-muted" style={{ maxWidth: '700px', margin: '0 auto' }}>
                  Driving innovation in construction through integrated engineering and technology solutions
                </p>
              </div>
            </Col>
          </Row>

          <Row className="g-4 mb-5">
            <Col lg={6}>
              <Card className="h-100 border-0 shadow-lg" style={{
                background: 'linear-gradient(135deg, #4a90e2 0%, #357abd 100%)',
                color: 'white',
                transition: 'transform 0.3s ease'
              }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <Card.Body className="p-5 text-center">
                  <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🎯</div>
                  <h3 className="fw-bold mb-3">Our Vision</h3>
                  <p className="fs-5 mb-0" style={{ lineHeight: '1.6' }}>
                    To make construction smarter and more efficient through integrated engineering and technology solutions that transform how projects are planned, executed, and managed.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={6}>
              <Card className="h-100 border-0 shadow-lg" style={{
                background: 'linear-gradient(135deg, #5a6c7d 0%, #2c3e50 100%)',
                color: 'white',
                transition: 'transform 0.3s ease'
              }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <Card.Body className="p-5 text-center">
                  <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🚀</div>
                  <h3 className="fw-bold mb-3">Our Mission</h3>
                  <p className="fs-5 mb-0" style={{ lineHeight: '1.6' }}>
                    To deliver exceptional civil engineering and IT solutions that help our clients achieve their project goals safely, efficiently, and cost-effectively.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Team Section */}
      <section className="py-5 bg-light">
        <Container fluid>
          <Row className="mb-5">
            <Col lg={8} className="mx-auto text-center">
              <h2 className="display-4 fw-bold text-primary mb-4">Meet Our Expert Team</h2>
              <p className="lead text-muted mb-5" style={{ maxWidth: '800px', margin: '0 auto' }}>
                Our diverse team combines decades of civil engineering experience with cutting-edge digital expertise
              </p>
            </Col>
          </Row>

          <Row className="g-4">
            <Col lg={6}>
              <Card className="h-100 border-0 shadow-lg" style={{
                background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                transition: 'all 0.3s ease',
                border: '1px solid rgba(74,144,226,0.1)'
              }} onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 15px 35px rgba(74,144,226,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
              }}>
                <Card.Body className="p-4">
                  <div className="text-center mb-4">
                    <div style={{
                      width: '80px',
                      height: '80px',
                      background: 'linear-gradient(135deg, #4a90e2, #357abd)',
                      borderRadius: '50%',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '2.5rem',
                      marginBottom: '1rem'
                    }}>
                      👷
                    </div>
                    <h4 className="text-primary fw-bold">Civil Engineering Team</h4>
                  </div>
                  <p className="text-muted mb-3" style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
                    Chartered engineers and structural designers with decades of experience in construction, infrastructure, and project management.
                  </p>
                  <div className="d-flex flex-wrap gap-2">
                    <span className="badge bg-primary px-3 py-2">Structural Design</span>
                    <span className="badge bg-primary px-3 py-2">Project Management</span>
                    <span className="badge bg-primary px-3 py-2">Quality Control</span>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={6}>
              <Card className="h-100 border-0 shadow-lg" style={{
                background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                transition: 'all 0.3s ease',
                border: '1px solid rgba(90,108,125,0.1)'
              }} onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 15px 35px rgba(90,108,125,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
              }}>
                <Card.Body className="p-4">
                  <div className="text-center mb-4">
                    <div style={{
                      width: '80px',
                      height: '80px',
                      background: 'linear-gradient(135deg, #5a6c7d, #2c3e50)',
                      borderRadius: '50%',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '2.5rem',
                      marginBottom: '1rem'
                    }}>
                      👨‍💻
                    </div>
                    <h4 className="text-secondary fw-bold">IT & Digital Team</h4>
                  </div>
                  <p className="text-muted mb-3" style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
                    BIM specialists, software engineers, and digital transformation experts driving innovation in construction technology.
                  </p>
                  <div className="d-flex flex-wrap gap-2">
                    <span className="badge bg-secondary px-3 py-2">BIM Specialists</span>
                    <span className="badge bg-secondary px-3 py-2">IoT Solutions</span>
                    <span className="badge bg-secondary px-3 py-2">Data Analytics</span>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-5">
        <Container fluid>
          <Row className="mb-5">
            <Col lg={8} className="mx-auto text-center">
              <h2 className="display-4 fw-bold text-primary mb-4">Why Choose CNC Consultant?</h2>
              <p className="lead text-muted" style={{ maxWidth: '700px', margin: '0 auto' }}>
                Discover what sets us apart in delivering exceptional construction and technology solutions
              </p>
            </Col>
          </Row>

          <Row className="g-4">
            {(() => {
              const benefits = [
                {
                  id: 1,
                  dept: 'all',
                  title: 'Cross-disciplinary Delivery',
                  description: 'Integrated civil engineering and IT solutions for comprehensive project support.',
                  icon: '🔄',
                  gradient: 'linear-gradient(135deg, #4a90e2 0%, #357abd 100%)'
                },
                {
                  id: 2,
                  dept: 'civil',
                  title: 'Practical Designs',
                  description: 'Focus on constructability and real-world application with buildable engineering solutions.',
                  icon: '🏗️',
                  gradient: 'linear-gradient(135deg, #5a6c7d 0%, #2c3e50 100%)'
                },
                {
                  id: 3,
                  dept: 'civil',
                  title: 'Construction Expertise',
                  description: 'Decades of experience in structural design, project management, and quality control.',
                  icon: '⚒️',
                  gradient: 'linear-gradient(135deg, #6c757d 0%, #495057 100%)'
                },
                {
                  id: 4,
                  dept: 'it',
                  title: 'Digital Solutions',
                  description: 'Software and IoT solutions that reduce rework and improve project efficiency.',
                  icon: '⚡',
                  gradient: 'linear-gradient(135deg, #4a90e2 0%, #357abd 100%)'
                },
                {
                  id: 5,
                  dept: 'it',
                  title: 'Technology Innovation',
                  description: 'BIM implementation, data analytics, and smart construction monitoring systems.',
                  icon: '🤖',
                  gradient: 'linear-gradient(135deg, #5a6c7d 0%, #2c3e50 100%)'
                },
                {
                  id: 6,
                  dept: 'all',
                  title: 'Clear Communication',
                  description: 'Proactive approach to communication and risk management for project success.',
                  icon: '💬',
                  gradient: 'linear-gradient(135deg, #6c757d 0%, #495057 100%)'
                }
              ];

              const filteredBenefits = benefits.filter(benefit =>
                department === 'all' || benefit.dept === 'all' || benefit.dept === department
              );

              return filteredBenefits.map((benefit, index) => (
                <Col lg={6} key={benefit.id}>
                  <Card className="border-0 shadow-sm h-100" style={{
                    background: benefit.gradient,
                    color: 'white',
                    transition: 'transform 0.3s ease'
                  }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                      onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                    <Card.Body className="p-4">
                      <div className="d-flex align-items-center mb-3">
                        <div className="bg-white bg-opacity-25 rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '50px', height: '50px' }}>
                          <span style={{ fontSize: '1.5rem' }}>{benefit.icon}</span>
                        </div>
                        <h5 className="mb-0 fw-bold">{benefit.title}</h5>
                      </div>
                      <p className="mb-0 opacity-90">{benefit.description}</p>
                    </Card.Body>
                  </Card>
                </Col>
              ));
            })()}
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

export default About;

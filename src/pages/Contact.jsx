import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import axios from 'axios';

const API_BASE_URL =
  "http://localhost/construction/frontend/react-app/backend";

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: 'general',
    message: ''
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [errors, setErrors] = useState({});

  // Configuration Variables
  const emailAddress = "info@cnc-consultant.example";
  const phoneNumber = "+9779864148519";
  // Gmail direct link: Opens Gmail in a new tab and pre-fills the "To" and "Subject"
  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}&su=Inquiry from Website`;

  // Validation Logic
  const validateForm = () => {
    const newErrors = {};
    
    // Name validation: Only letters and spaces
    const nameRegex = /^[a-zA-Z\s]+$/;
    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    } else if (!nameRegex.test(formData.name)) {
      newErrors.name = "Name should only contain letters and spaces.";
    }

    // Email validation: Valid email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Phone validation: Exactly 10 digits
    const phoneRegex = /^\d{10}$/; 
    if (!formData.phone) {
      newErrors.phone = "Phone number is required.";
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "Must be a 10-digit number.";
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = "Message cannot be empty.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error message when user fixes the input
    if (!!errors[name]) setErrors({ ...errors, [name]: null });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!validateForm()) return;

    try {
      const response = await axios.post(`${API_BASE_URL}/contact.php`, formData);
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', department: 'general', message: '' });
      setErrors({});
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setError('Failed to send message. Please try again later.');
      console.error(err);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
        <section className="py-5 position-relative overflow-hidden w-100" style={{
          background: 'linear-gradient(135deg, #4a90e2 0%, #357abd 100%)',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center'
        }}>
          <div className="hero-overlay position-absolute w-100 h-100" style={{
            background: 'url(https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80) center/cover no-repeat',
            opacity: 0.1
          }}></div>
          <Container fluid className="position-relative z-index-1">
            <Row className="align-items-center">
              <Col lg={8} className="mx-auto text-center text-white">
                <div>
                  <h1 className="display-2 fw-bold mb-4" style={{
                    color: 'white',
                    textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                  }}>
                    Get In Touch 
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
                    margin: '0 auto'
                  }}>
                    Ready to transform your construction projects? Let's discuss how our integrated engineering and technology solutions can help you achieve your goals.
                  </p>
                </div>
                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <Button
                    href={`tel:${phoneNumber}`}
                    variant="light"
                    size="lg"
                    className="px-4 py-3 fw-bold shadow-lg"
                    style={{ borderRadius: '50px', border: 'none' }}
                  >
                    Call Now 📞
                  </Button>
                  <Button
                    href={gmailLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline-light"
                    size="lg"
                    className="px-4 py-3 fw-bold"
                    style={{ borderRadius: '50px', border: '2px solid white' }}
                  >
                    Email Us ✉️
                  </Button>
                </div>
              </Col>
            </Row>
          </Container>
        </section>
      </div>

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
                <div style={{ fontSize: '3rem', color: '#1976d2', marginBottom: '1rem' }}>📞</div>
                <h3 className="fw-bold text-primary mb-2">24/7</h3>
                <p className="text-muted mb-0">Support Available</p>
              </div>
            </Col>
            <Col md={3} className="text-center">
              <div className="p-4 rounded-3" style={{
                background: 'linear-gradient(135deg, #f3e5f5 0%, #e1bee7 100%)',
                border: '2px solid #9c27b0',
                transition: 'all 0.3s ease'
              }}>
                <div style={{ fontSize: '3rem', color: '#7b1fa2', marginBottom: '1rem' }}>⚡</div>
                <h3 className="fw-bold text-primary mb-2">2hrs</h3>
                <p className="text-muted mb-0">Average Response</p>
              </div>
            </Col>
            <Col md={3} className="text-center">
              <div className="p-4 rounded-3" style={{
                background: 'linear-gradient(135deg, #e8f5e8 0%, #c8e6c9 100%)',
                border: '2px solid #4caf50',
                transition: 'all 0.3s ease'
              }}>
                <div style={{ fontSize: '3rem', color: '#388e3c', marginBottom: '1rem' }}>🎯</div>
                <h3 className="fw-bold text-primary mb-2">100%</h3>
                <p className="text-muted mb-0">Client Satisfaction</p>
              </div>
            </Col>
            <Col md={3} className="text-center">
              <div className="p-4 rounded-3" style={{
                background: 'linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%)',
                border: '2px solid #ff9800',
                transition: 'all 0.3s ease'
              }}>
                <div style={{ fontSize: '3rem', color: '#f57c00', marginBottom: '1rem' }}>🌍</div>
                <h3 className="fw-bold text-primary mb-2">Global</h3>
                <p className="text-muted mb-0">Reach</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Contact Form Section */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%)' }}>
        <Container fluid>
          <Row className="mb-5">
            <Col lg={8} className="mx-auto text-center">
              <h2 className="display-4 fw-bold text-primary mb-4">Contact Our Team</h2>
              <p className="lead text-muted" style={{ maxWidth: '700px', margin: '0 auto' }}>
                Have questions about our services? Need a consultation? We're here to help you succeed.
              </p>
            </Col>
          </Row>

          <Row className="g-5">
            <Col lg={6}>
              <Card className="border-0 shadow-lg h-100" style={{ backgroundColor: '#ffffff' }}>
                <Card.Body className="p-5">
                  <div className="mb-4">
                    <h3 className="text-primary fw-bold mb-4">Send us a Message</h3>
                  </div>

                  {submitted && <Alert variant="success">Message sent successfully!</Alert>}
                  {error && <Alert variant="danger">{error}</Alert>}

                  <Form noValidate onSubmit={handleSubmit}>
                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label className="fw-bold text-primary">Name *</Form.Label>
                          <Form.Control
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            isInvalid={!!errors.name}
                            placeholder="Full name (letters only)"
                            style={{ border: '2px solid #e9ecef', borderRadius: '10px', padding: '0.75rem' }}
                          />
                          <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label className="fw-bold text-primary">Email *</Form.Label>
                          <Form.Control
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            isInvalid={!!errors.email}
                            placeholder="your@email.com"
                            style={{ border: '2px solid #e9ecef', borderRadius: '10px', padding: '0.75rem' }}
                          />
                          <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                    </Row>

                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label className="fw-bold text-primary">Phone *</Form.Label>
                          <Form.Control
                            type="text"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            isInvalid={!!errors.phone}
                            placeholder="XXXXXXXXXX"
                            style={{ border: '2px solid #e9ecef', borderRadius: '10px', padding: '0.75rem' }}
                          />
                          <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label className="fw-bold text-primary">Department</Form.Label>
                          <Form.Select
                            name="department"
                            value={formData.department}
                            onChange={handleChange}
                            style={{ border: '2px solid #e9ecef', borderRadius: '10px', padding: '0.75rem' }}
                          >
                            <option value="general">General Inquiry</option>
                            <option value="civil">Civil Engineering</option>
                            <option value="it">IT & Digital</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group className="mb-4">
                      <Form.Label className="fw-bold text-primary">Message *</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={5}
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        isInvalid={!!errors.message}
                        placeholder="Tell us about your project..."
                        style={{ border: '2px solid #e9ecef', borderRadius: '10px', padding: '0.75rem' }}
                      />
                      <Form.Control.Feedback type="invalid">{errors.message}</Form.Control.Feedback>
                    </Form.Group>

                    <Button
                      variant="primary"
                      type="submit"
                      className="w-100 fw-bold py-3"
                      style={{
                        borderRadius: '50px',
                        background: 'linear-gradient(45deg, #4a90e2, #357abd)',
                        fontSize: '1.1rem'
                      }}
                    >
                      Send Message →
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </Col>

            <Col lg={6}>
              <Card className="border-0 shadow-lg h-100" style={{ backgroundColor: '#ffffff' }}>
                <Card.Body className="p-5">
                  <div className="mb-4">
                    <p className="text-muted mb-4">Multiple ways to reach our expert team.</p>
                  </div>

                  <div className="mb-4">
                    <div className="d-flex align-items-start mb-3">
                      <div style={{ fontSize: '2rem', color: '#4a90e2', marginRight: '1rem' }}>📍</div>
                      <div>
                        <h5 className="text-primary fw-bold mb-2">Address</h5>
                        <p className="text-muted mb-0">Banauli, Saptari<br />Nepal</p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="d-flex align-items-start mb-3">
                      <div style={{ fontSize: '2rem', color: '#4a90e2', marginRight: '1rem' }}>📞</div>
                      <div>
                        <h5 className="text-primary fw-bold mb-2">Phone</h5>
                        <p className="text-muted mb-0">
                          <a href={`tel:${phoneNumber}`} style={{ color: '#4a90e2', textDecoration: 'none' }}>{phoneNumber}</a>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="d-flex align-items-start mb-3">
                      <div style={{ fontSize: '2rem', color: '#4a90e2', marginRight: '1rem' }}>✉️</div>
                      <div>
                        <h5 className="text-primary fw-bold mb-2">Email</h5>
                        <p className="text-muted mb-0">
                          <a href={gmailLink} target="_blank" rel="noopener noreferrer" style={{ color: '#4a90e2', textDecoration: 'none' }}>{emailAddress}</a>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 p-4 rounded-3" style={{ background: 'linear-gradient(135deg, #4a90e2 0%, #357abd 80%)' }}>
                    <h5 className="text-primary fw-bold mb-3">Business Hours</h5>
                    <div className="text-muted">
                      <p className="mb-1"><strong>Monday - Friday:</strong> 9:00 AM - 6:00 PM</p>
                      <p className="mb-1"><strong>Sunday:</strong> 9:00 AM - 2:00 PM</p>
                      <p className="mb-0"><strong>Saturday:</strong> Closed</p>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #4a90e2 0%, #357abd 100%)', color: 'white' }}>
        <Container className="text-center">
          <h2 className="display-4 fw-bold mb-4">Ready to Start Your Project?</h2>
          <div className="d-flex justify-content-center gap-3">
            <Button href={`tel:${phoneNumber}`} variant="primary" size="lg" className="px-5 py-3 fw-bold" style={{ borderRadius: '50px', background: 'white', color: '#357abd', border: 'none' }}>Call Now 📞</Button>
            <Button href={gmailLink} target="_blank" rel="noopener noreferrer" variant="outline-primary" size="lg" className="px-5 py-3 fw-bold" style={{ borderRadius: '50px', border: '2px solid white', color: 'white' }}>Email Us ✉️</Button>
          </div>
        </Container>
      </section>
    </div>
  );
}

export default Contact;
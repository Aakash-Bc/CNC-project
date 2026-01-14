import React, { useState, useEffect, useRef } from 'react';
import { Container, Row, Col, Card, Button, ButtonGroup } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { useDepartment } from '../contexts/DepartmentContext';
import structureImage from '../assets/images/structure.jpg';
import itImage from '../assets/images/it-image.jpeg';

// Import all section components
import About from './About';
import Services from './Services';
import Projects from './Projects';
import Blog from './Blog';
import Contact from './Contact';

function Home({ department, onDepartmentChange }) {
  const { department: contextDepartment, handleDepartmentChange } = useDepartment();
  const currentDepartment = department || contextDepartment;
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const services = [
    { id: 1, dept: 'civil', title: 'Structural Design & Analysis', description: 'Comprehensive structural engineering design, analysis, and optimization for buildings and infrastructure.', icon: '🏗️' },
    { id: 2, dept: 'civil', title: 'Site Assessment & Surveying', description: 'Detailed site evaluation, topographic surveying, and geotechnical investigations.', icon: '📐' },
    { id: 3, dept: 'civil', title: 'Project Management & Supervision', description: 'Full project lifecycle management, construction supervision, and quality assurance.', icon: '📋' },
    { id: 4, dept: 'civil', title: 'Compliance & Regulatory Services', description: 'Ensuring all projects meet local building codes, environmental regulations, and safety standards.', icon: '⚖️' },
    { id: 5, dept: 'civil', title: 'Construction Quality Control', description: 'On-site quality monitoring, material testing, and construction methodology optimization.', icon: '🔍' },
    { id: 6, dept: 'it', title: 'BIM Consulting & Implementation', description: 'Building Information Modeling strategy, software selection, and team training.', icon: '🏢' },
    { id: 7, dept: 'it', title: 'Construction Software Integration', description: 'Seamless integration of project management, estimation, and scheduling software.', icon: '🔗' },
    { id: 8, dept: 'it', title: 'IoT & Sensor Systems', description: 'Smart construction monitoring with IoT sensors for real-time data collection and analysis.', icon: '📡' },
    { id: 9, dept: 'it', title: 'Digital Twin Development', description: 'Creating virtual replicas of construction projects for simulation and optimization.', icon: '🤖' },
    { id: 10, dept: 'it', title: 'Data Analytics & Reporting', description: 'Advanced analytics for construction data, performance metrics, and predictive insights.', icon: '📊' },
    { id: 11, dept: 'all', title: 'Integrated Solutions', description: 'We combine civil knowledge with IT capabilities to deliver smart solutions.', icon: '🔄' }
  ];

  const filteredServices = services.filter(s => department === 'all' || s.dept === 'all' || s.dept === department);

  const [counters, setCounters] = useState({
    projects: 0,
    clients: 0,
    engineers: 0,
    experience: 0
  });

  const achievementsRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [structureImage, itImage];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCounters();
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = achievementsRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  useEffect(() => {
    if (department === 'all') {
      const interval = setInterval(() => {
        setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
      }, 5000); // 5 seconds

      return () => clearInterval(interval);
    }
  }, [department, slides.length]);

  const animateCounters = () => {
    const targets = { projects: 500, clients: 250, engineers: 50, experience: 25 };
    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;

      setCounters({
        projects: Math.floor(targets.projects * progress),
        clients: Math.floor(targets.clients * progress),
        engineers: Math.floor(targets.engineers * progress),
        experience: Math.floor(targets.experience * progress)
      });

      if (step >= steps) {
        clearInterval(timer);
        setCounters(targets);
      }
    }, increment);
  };

  return (
    <div>
      {/* Home Section */}
      <div id="home" style={{ minHeight: '100vh' }}>
        <section className={(department === 'civil' || department === 'it' || department === 'all') ? 'py-5' : 'bg-light py-5'} style={(department === 'civil' || department === 'it' || department === 'all') ? {
          backgroundImage: `url(${department === 'civil' ? structureImage : department === 'it' ? itImage : slides[currentSlide]})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          minHeight: '80vh',
          position: 'relative'
        } : { minHeight: '80vh' }}>
          {(department === 'civil' || department === 'it' || department === 'all') && (
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.4)',
              zIndex: 1
            }}></div>
          )}

          <Container fluid style={(department === 'civil' || department === 'it' || department === 'all') ? { position: 'relative', zIndex: 2 } : {}}>
            <Row className="align-items-center min-vh-75">
              <Col lg={8} className="mx-auto text-center">
                <h1 className={`display-2 fw-bold mb-4 ${(department === 'civil' || department === 'it' || department === 'all') ? 'text-white' : 'text-primary'}`} style={{
                  textShadow: (department === 'civil' || department === 'it' || department === 'all') ? '2px 2px 4px rgba(0,0,0,0.3)' : 'none'
                }}>
                  Practical Engineering & Innovative IT Solutions
                </h1>
                <div className="mx-auto mb-4" style={{
                  width: '100px',
                  height: '4px',
                  background: 'linear-gradient(45deg, #ffffff, #e9ecef)',
                  borderRadius: '2px'
                }}></div>

                <ButtonGroup className="mb-4">
                  <Button
                    variant={department === 'all' ? 'primary' : ((department === 'civil' || department === 'it' || department === 'all') ? 'outline-light' : 'outline-primary')}
                    onClick={() => onDepartmentChange('all')}
                    className="px-4 py-2 fw-bold"
                  >
                    All Services
                  </Button>
                  <Button
                    variant={department === 'civil' ? 'primary' : ((department === 'civil' || department === 'it' || department === 'all') ? 'outline-light' : 'outline-primary')}
                    onClick={() => onDepartmentChange('civil')}
                    className="px-4 py-2 fw-bold"
                  >
                    Civil Engineering
                  </Button>
                  <Button
                    variant={department === 'it' ? 'primary' : ((department === 'civil' || department === 'it' || department === 'all') ? 'outline-light' : 'outline-primary')}
                    onClick={() => onDepartmentChange('it')}
                    className="px-4 py-2 fw-bold"
                  >
                    IT & Digital
                  </Button>
                </ButtonGroup>

                <p className={`lead mb-4 ${(department === 'civil' || department === 'it' || department === 'all') ? 'text-white' : 'text-muted'}`} style={{
                  fontSize: '1.3rem',
                  lineHeight: '1.7',
                  textShadow: (department === 'civil' || department === 'it' || department === 'all') ? '1px 1px 2px rgba(0,0,0,0.2)' : 'none',
                  maxWidth: '900px',
                  margin: '0 auto'
                }}>
                  We provide civil engineering consultancy and IT solutions tailored to construction and infrastructure projects, combining traditional expertise with cutting-edge technology.
                </p>
                <Button as={Link} to="/contact" size="lg" variant={(department === 'civil' || department === 'it' || department === 'all') ? 'light' : 'primary'} className="px-4 py-3 fw-bold shadow-lg" style={{
                  borderRadius: '50px',
                  border: 'none'
                }}>
                  Get a Free Consultation →
                </Button>
              </Col>
            </Row>
          </Container>
        </section>

        <section className="py-5">
          <Container fluid>
            <h2 className="text-center mb-4 fw-bold">Our Services</h2>
            <Row className="g-4">
              {filteredServices.map(service => (
                <Col md={6} lg={4} key={service.id}>
                  <Card className={`h-100 shadow-sm border-top border-3 ${service.dept === 'civil' ? 'border-success' : service.dept === 'it' ? 'border-info' : 'border-primary'}`} style={{ transition: 'transform 0.3s ease, box-shadow 0.3s ease', cursor: 'pointer' }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)'; }}>
                    <Card.Body className="text-center" style={{ backgroundColor: 'white', padding: '2rem', border: '1px solid #e9ecef' }}>
                      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{service.icon}</div>
                      <Card.Title className="text-primary" style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{service.title}</Card.Title>
                      <Card.Text className="text-dark" style={{ fontSize: '1rem' }}>{service.description}</Card.Text>
                      <Link to={`/services/${service.id}`} className="btn btn-sm btn-primary text-white fw-bold" style={{ borderRadius: '25px', padding: '0.5rem 1.5rem', textDecoration: 'none', display: 'inline-block', marginTop: '1rem' }}>Learn More →</Link>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Container>
        </section>

        <section className="py-5 bg-light" ref={achievementsRef}>
          <Container fluid>
            <h2 className="text-center mb-5 fw-bold">Our Achievements</h2>
            <p className="text-center text-muted mb-5">Numbers that speak for our success</p>
            <Row className="text-center g-4">
              <Col md={3}>
                <Card className="h-100 border-0 shadow-sm" style={{ backgroundColor: 'white' }}>
                  <Card.Body className="text-center py-4">
                    <div style={{ fontSize: '3rem', marginBottom: '1rem', color: '#007bff' }}>
                      {department === 'civil' ? '🏗️' : department === 'it' ? '💻' : '🏗️'}
                    </div>
                    <h3 className="display-4 text-primary fw-bold">{counters.projects}+</h3>
                    <p className="text-muted mb-0 fw-semibold">Projects Completed</p>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={3}>
                <Card className="h-100 border-0 shadow-sm" style={{ backgroundColor: 'white' }}>
                  <Card.Body className="text-center py-4">
                    <div style={{ fontSize: '3rem', marginBottom: '1rem', color: '#28a745' }}>
                      {department === 'civil' ? '👥' : department === 'it' ? '🤝' : '👥'}
                    </div>
                    <h3 className="display-4 text-success fw-bold">{counters.clients}+</h3>
                    <p className="text-muted mb-0 fw-semibold">Happy Clients</p>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={3}>
                <Card className="h-100 border-0 shadow-sm" style={{ backgroundColor: 'white' }}>
                  <Card.Body className="text-center py-4">
                    <div style={{ fontSize: '3rem', marginBottom: '1rem', color: '#17a2b8' }}>
                      {department === 'civil' ? '👷' : department === 'it' ? '👨‍💻' : '👷'}
                    </div>
                    <h3 className="display-4 text-info fw-bold">{counters.engineers}+</h3>
                    <p className="text-muted mb-0 fw-semibold">Expert Engineers</p>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={3}>
                <Card className="h-100 border-0 shadow-sm" style={{ backgroundColor: 'white' }}>
                  <Card.Body className="text-center py-4">
                    <div style={{ fontSize: '3rem', marginBottom: '1rem', color: '#ffc107' }}>
                      {department === 'civil' ? '⏳' : department === 'it' ? '⚡' : '⏳'}
                    </div>
                    <h3 className="display-4 text-warning fw-bold">{counters.experience}+</h3>
                    <p className="text-muted mb-0 fw-semibold">Years Experience</p>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Container>
        </section>

        <section className="bg-primary text-white py-5">
          <Container className="text-center">
            <h2>Ready to talk?</h2>
            <Button as={Link} to="/contact" variant="light" size="lg">Contact Us</Button>
          </Container>
        </section>
      </div>

      {/* Render all sections only when on Home page */}
      {isHomePage && (
        <>
          <About department={department} />
          <Services department={department} />
          <Projects department={department} onDepartmentChange={onDepartmentChange} />
          <Blog department={department} />
          <Contact />
        </>
      )}
    </div>
  );
}

export default Home;

 import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, ButtonGroup, Modal, Badge, ProgressBar } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useDepartment } from '../contexts/DepartmentContext';
import structureImage from '../assets/images/structure.jpg';

function Projects({ department: propDepartment, onDepartmentChange: propOnDepartmentChange }) {
  const { department: contextDepartment, handleDepartmentChange: contextHandleDepartmentChange } = useDepartment();
  const department = propDepartment || contextDepartment;
  const handleDepartmentChange = propOnDepartmentChange || contextHandleDepartmentChange;
  const [activeFilter, setActiveFilter] = useState(department || 'all');
  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [animatedProjects, setAnimatedProjects] = useState([]);

  // Update activeFilter when department prop changes
  useEffect(() => {
    setActiveFilter(department || 'all');
  }, [department]);

  const projects = [
    {
      id: 1,
      title: 'Highway Construction Project',
      description: 'Designed and supervised the construction of a 50km highway, incorporating advanced traffic management systems and sustainable materials.',
      category: 'Civil Engineering',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      duration: '24 months',
      location: 'Kathmandu Valley, Nepal',
      technologies: 'AutoCAD, BIM Software, Traffic Flow Analysis',
      completion: 100,
      budget: '$2.5M',
      client: 'Nepal Government',
      status: 'Completed'
    },
    {
      id: 2,
      title: 'Bridge Rehabilitation',
      description: 'Assessed and rehabilitated an aging bridge structure using modern composite materials, ensuring compliance with international safety standards.',
      category: 'Civil Engineering',
      image: structureImage,
      duration: '15 months',
      location: 'Chitwan, Nepal',
      technologies: 'Structural Analysis Software, Composite Materials, NDT Testing',
      completion: 100,
      budget: '$950K',
      client: 'Department of Roads',
      status: 'Completed'
    },
    {
      id: 3,
      title: 'Sustainable Housing Complex',
      description: 'Designed and constructed an eco-friendly residential complex with green building certifications and renewable energy integration.',
      category: 'Civil Engineering',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      duration: '22 months',
      location: 'Bhaktapur, Nepal',
      technologies: 'Green Building Standards, Solar Integration, LEED Certification',
      completion: 70,
      budget: '$4.1M',
      client: 'Housing Cooperative',
      status: 'In Progress'
    },
    {
      id: 4,
      title: 'Urban Infrastructure Development',
      description: 'Comprehensive urban planning and infrastructure development project including roads, drainage systems, and public utilities for a growing metropolitan area.',
      category: 'Civil Engineering',
      image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      duration: '30 months',
      location: 'Pokhara, Nepal',
      technologies: 'Urban Planning Software, GIS Mapping, Environmental Impact Assessment',
      completion: 45,
      budget: '$8.5M',
      client: 'Municipal Corporation',
      status: 'In Progress'
    },
    {
      id: 5,
      title: 'Water Treatment Plant Construction',
      description: 'State-of-the-art water treatment facility designed to serve 500,000 residents with advanced filtration and purification technologies.',
      category: 'Civil Engineering',
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      duration: '28 months',
      location: 'Lalitpur, Nepal',
      technologies: 'Water Treatment Engineering, SCADA Systems, Environmental Compliance',
      completion: 80,
      budget: '$6.2M',
      client: 'Water Resources Ministry',
      status: 'In Progress'
    },
    {
      id: 6,
      title: 'Seismic Retrofitting Project',
      description: 'Strengthening existing buildings and infrastructure to withstand earthquakes using advanced seismic engineering techniques and materials.',
      category: 'Civil Engineering',
      image: 'https://images.unsplash.com/photo-1503387837-b154d5074bd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      duration: '18 months',
      location: 'Kathmandu Valley, Nepal',
      technologies: 'Seismic Analysis, Base Isolation, Structural Reinforcement',
      completion: 35,
      budget: '$3.8M',
      client: 'National Disaster Management Authority',
      status: 'In Progress'
    },
    {
      id: 7,
      title: 'Smart Building IoT Integration',
      description: 'Implemented IoT sensors and BIM software for real-time monitoring of construction progress, safety compliance, and energy efficiency.',
      category: 'IT & Digital',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      duration: '18 months',
      location: 'Pokhara, Nepal',
      technologies: 'IoT Sensors, BIM 360, Cloud Computing, AI Analytics',
      completion: 100,
      budget: '$1.8M',
      client: 'Private Developer',
      status: 'Completed'
    },
    {
      id: 8,
      title: 'Digital Twin for Urban Planning',
      description: 'Developed a comprehensive digital twin model for urban infrastructure planning using advanced simulation software and GIS integration.',
      category: 'IT & Digital',
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
      duration: '20 months',
      location: 'Lalitpur, Nepal',
      technologies: 'GIS, 3D Modeling, Simulation Software, VR/AR',
      completion: 85,
      budget: '$3.2M',
      client: 'Municipal Corporation',
      status: 'In Progress'
    },
    {
      id: 9,
      title: 'AI-Powered Construction Management',
      description: 'Developed an AI-driven platform for predictive maintenance, resource optimization, and automated project scheduling.',
      category: 'IT & Digital',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      duration: '16 months',
      location: 'Remote Development',
      technologies: 'Machine Learning, Big Data Analytics, Cloud Architecture',
      completion: 60,
      budget: '$2.8M',
      client: 'Construction Tech Startup',
      status: 'In Progress'
    },
    {
      id: 10,
      title: 'Blockchain-Based Supply Chain Management',
      description: 'Implemented blockchain technology for transparent and secure supply chain management in construction materials and equipment procurement.',
      category: 'IT & Digital',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      duration: '14 months',
      location: 'Kathmandu, Nepal',
      technologies: 'Blockchain, Smart Contracts, IoT Integration, Real-time Tracking',
      completion: 90,
      budget: '$1.5M',
      client: 'Construction Consortium',
      status: 'In Progress'
    },
    {
      id: 11,
      title: 'Augmented Reality Training Platform',
      description: 'Developed an AR-based training platform for construction workers, providing interactive safety training and equipment operation simulations.',
      category: 'IT & Digital',
      image: 'https://images.unsplash.com/photo-1592478411213-6153e4ebc696?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      duration: '12 months',
      location: 'Remote Development',
      technologies: 'AR/VR Development, Mobile Apps, 3D Modeling, Machine Learning',
      completion: 75,
      budget: '$2.1M',
      client: 'Construction Training Institute',
      status: 'In Progress'
    },
    {
      id: 12,
      title: 'Smart City IoT Network',
      description: 'Comprehensive IoT network deployment for smart city infrastructure monitoring, including traffic management, waste management, and energy optimization.',
      category: 'IT & Digital',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      duration: '24 months',
      location: 'Bhaktapur, Nepal',
      technologies: 'IoT Sensors, Edge Computing, Data Analytics, 5G Connectivity',
      completion: 50,
      budget: '$4.5M',
      client: 'Smart City Initiative',
      status: 'In Progress'
    }
  ];

  const statistics = [
    { number: '15+', label: 'Projects Completed', icon: '🏗️' },
    { number: '98%', label: 'Client Satisfaction', icon: '⭐' },
    { number: '24', label: 'Months Average Duration', icon: '⏱️' },
    { number: '$12M+', label: 'Total Project Value', icon: '💰' }
  ];

  useEffect(() => {
    // Animate projects on load
    const timer = setTimeout(() => {
      setAnimatedProjects(projects.map(p => p.id));
    }, 100);
    return () => clearTimeout(timer);
  }, []);



  const handleViewDetails = (project) => {
    setSelectedProject(project);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedProject(null);
  };

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category.toLowerCase().includes(activeFilter));

  return (
    <div id="projects" style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
      {/* Hero Section */}
      <section className="hero-section position-relative overflow-hidden" style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="hero-overlay position-absolute w-100 h-100" style={{
          background: 'url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80) center/cover no-repeat',
          opacity: 0.1
        }}></div>
        <Container fluid className="position-relative z-index-1">
          <Row className="text-center text-white">
            <Col lg={8} className="mx-auto">
              <div className="hero-content">
                <Badge bg="light" text="dark" className="mb-3 px-3 py-2" style={{ fontSize: '0.9rem' }}>
                  🚀 Our Portfolio
                </Badge>
                <h1 className="display-3 fw-bold mb-4" style={{
                  background: 'linear-gradient(45deg, #ffffff, #e0e7ff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  Innovative Projects
                </h1>
                <p className="lead mb-5" style={{ fontSize: '1.25rem', opacity: 0.9 }}>
                  Showcasing our expertise in civil engineering and cutting-edge IT solutions that transform construction projects into success stories.
                </p>


              </div>
            </Col>
          </Row>
        </Container>

        {/* Floating Elements */}
        <div className="floating-elements">
          <div className="floating-circle position-absolute" style={{
            top: '20%',
            left: '10%',
            width: '60px',
            height: '60px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '50%',
            animation: 'float 6s ease-in-out infinite'
          }}></div>
          <div className="floating-circle position-absolute" style={{
            top: '60%',
            right: '15%',
            width: '40px',
            height: '40px',
            background: 'rgba(255,255,255,0.15)',
            borderRadius: '50%',
            animation: 'float 8s ease-in-out infinite reverse'
          }}></div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-5 bg-white">
        <Container fluid>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="display-5 fw-bold text-primary mb-4">Project Excellence</h2>
              <p className="lead text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
                Delivering outstanding results through innovation, precision, and dedication.
              </p>
            </Col>
          </Row>
          <Row className="g-4">
            {statistics.map((stat, index) => (
              <Col md={3} key={index} className="text-center">
                <div className="stat-card p-4 rounded-3 h-100" style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)'
                }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.9 }}>{stat.icon}</div>
                  <h3 className="fw-bold mb-2" style={{ fontSize: '2.5rem' }}>{stat.number}</h3>
                  <p className="mb-0" style={{ fontSize: '1.1rem', opacity: 0.9 }}>{stat.label}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Projects Grid */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
        <Container fluid>
          <Row className="mb-5">
            <Col className="text-center">
              <h2 className="display-4 fw-bold text-primary mb-4">
                {activeFilter === 'all' ? 'All Projects' :
                 activeFilter === 'civil' ? 'Civil Engineering Projects' :
                 'IT & Digital Projects'}
              </h2>
              <p className="lead text-muted" style={{ maxWidth: '700px', margin: '0 auto' }}>
                Explore our portfolio of successful projects that demonstrate our commitment to excellence and innovation.
              </p>
            </Col>
          </Row>

          <Row className="g-4">
            {filteredProjects.map((project, index) => (
              <Col lg={4} md={6} key={project.id}>
                <Card
                  className={`project-card h-100 border-0 shadow-lg ${animatedProjects.includes(project.id) ? 'animate-in' : ''}`}
                  style={{
                    borderRadius: '20px',
                    overflow: 'hidden',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    transform: animatedProjects.includes(project.id) ? 'translateY(0)' : 'translateY(50px)',
                    opacity: animatedProjects.includes(project.id) ? 1 : 0,
                    animationDelay: `${index * 0.1}s`,
                    background: 'white'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
                  }}
                >
                  <div className="project-image-container position-relative overflow-hidden">
                    <Card.Img
                      variant="top"
                      src={project.image}
                      style={{
                        height: '250px',
                        objectFit: 'cover',
                        transition: 'all 0.4s ease'
                      }}
                    />
                    <div className="project-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                         style={{
                           background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.9), rgba(118, 75, 162, 0.9))',
                           opacity: 0,
                           transition: 'all 0.3s ease'
                         }}>
                      <Button
                        variant="light"
                        size="lg"
                        onClick={() => handleViewDetails(project)}
                        style={{
                          borderRadius: '50px',
                          padding: '12px 30px',
                          fontWeight: '600'
                        }}
                      >
                        View Details →
                      </Button>
                    </div>
                    <Badge
                      bg={project.status === 'Completed' ? 'success' : 'warning'}
                      className="position-absolute top-3 end-3"
                      style={{ fontSize: '0.8rem', padding: '8px 12px' }}
                    >
                      {project.status}
                    </Badge>
                  </div>

                  <Card.Body className="p-4">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <Badge
                        bg={project.category === 'Civil Engineering' ? 'primary' : 'info'}
                        style={{ fontSize: '0.75rem', padding: '6px 12px' }}
                      >
                        {project.category}
                      </Badge>
                      <small className="text-muted">{project.duration}</small>
                    </div>

                    <Card.Title className="fw-bold mb-3" style={{ fontSize: '1.25rem', lineHeight: '1.4' }}>
                      {project.title}
                    </Card.Title>

                    <Card.Text className="text-muted mb-3" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                      {project.description}
                    </Card.Text>

                    <div className="project-meta mb-3">
                      <div className="d-flex justify-content-between text-sm mb-2">
                        <span className="text-muted">Progress</span>
                        <span className="fw-bold">{project.completion}%</span>
                      </div>
                      <ProgressBar
                        now={project.completion}
                        variant={project.completion === 100 ? 'success' : 'primary'}
                        style={{ height: '6px', borderRadius: '3px' }}
                      />
                    </div>

                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">
                        <i className="fas fa-map-marker-alt me-1"></i>
                        {project.location}
                      </small>
                      <Button
                        variant="outline-primary"
                        size="sm"
                        onClick={() => handleViewDetails(project)}
                        style={{ borderRadius: '20px', padding: '6px 16px' }}
                      >
                        Details
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-5" style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white'
      }}>
        <Container className="text-center">
          <Row className="align-items-center">
            <Col lg={8} className="mx-auto">
              <h2 className="display-4 fw-bold mb-4">Ready to Start Your Project?</h2>
              <p className="lead mb-4" style={{ fontSize: '1.2rem', opacity: 0.9 }}>
                Let's collaborate to bring your vision to life with our expertise in civil engineering and digital innovation.
              </p>
              <div className="d-flex justify-content-center gap-3">
                <Button
                  as={Link}
                  to="/contact"
                  variant="light"
                  size="lg"
                  className="px-5 py-3 fw-bold"
                  style={{
                    borderRadius: '50px',
                    border: 'none',
                    background: 'linear-gradient(45deg, #ffffff, #f8f9fa)',
                    color: '#667eea',
                    boxShadow: '0 8px 25px rgba(255,255,255,0.3)',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-3px)';
                    e.target.style.boxShadow = '0 12px 35px rgba(255,255,255,0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 8px 25px rgba(255,255,255,0.3)';
                  }}
                >
                  Get Started Today 🚀
                </Button>
                <Button
                  as={Link}
                  to="/services"
                  variant="outline-light"
                  size="lg"
                  className="px-5 py-3 fw-bold"
                  style={{
                    borderRadius: '50px',
                    border: '2px solid white',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = 'rgba(255,255,255,0.1)';
                    e.target.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.transform = 'translateY(0)';
                  }}
                >
                  View Our Services 📋
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Enhanced Modal */}
      <Modal
        show={showModal}
        onHide={handleCloseModal}
        size="lg"
        centered
        style={{ backdropFilter: 'blur(10px)' }}
      >
        <Modal.Header closeButton style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          border: 'none'
        }}>
          <Modal.Title className="fw-bold">{selectedProject?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ padding: '2rem' }}>
          {selectedProject && (
            <div>
              <div className="project-image mb-4">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="img-fluid rounded-3 shadow"
                  style={{ width: '100%', height: '300px', objectFit: 'cover' }}
                />
              </div>

              <Row className="mb-4">
                <Col md={6}>
                  <div className="info-card p-3 rounded-3 mb-3" style={{
                    background: 'linear-gradient(135deg, #f8f9fa, #e9ecef)',
                    border: '1px solid #dee2e6'
                  }}>
                    <h6 className="text-primary fw-bold mb-2">📊 Project Status</h6>
                    <Badge bg={selectedProject.status === 'Completed' ? 'success' : 'warning'} className="me-2">
                      {selectedProject.status}
                    </Badge>
                    <span className="text-muted">{selectedProject.completion}% Complete</span>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="info-card p-3 rounded-3 mb-3" style={{
                    background: 'linear-gradient(135deg, #f8f9fa, #e9ecef)',
                    border: '1px solid #dee2e6'
                  }}>
                    <h6 className="text-primary fw-bold mb-2">💰 Budget</h6>
                    <span className="fw-bold text-success">{selectedProject.budget}</span>
                  </div>
                </Col>
              </Row>

              <div className="project-details">
                <div className="mb-4">
                  <h5 className="text-primary fw-bold mb-3">📋 Project Overview</h5>
                  <p className="text-muted" style={{ lineHeight: '1.7', fontSize: '1.05rem' }}>
                    {selectedProject.description}
                  </p>
                </div>

                <Row className="mb-4">
                  <Col md={6}>
                    <div className="detail-item mb-3">
                      <strong className="text-primary">🏷️ Category:</strong>
                      <span className="ms-2">{selectedProject.category}</span>
                    </div>
                    <div className="detail-item mb-3">
                      <strong className="text-primary">⏱️ Duration:</strong>
                      <span className="ms-2">{selectedProject.duration}</span>
                    </div>
                    <div className="detail-item mb-3">
                      <strong className="text-primary">📍 Location:</strong>
                      <span className="ms-2">{selectedProject.location}</span>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="detail-item mb-3">
                      <strong className="text-primary">👥 Client:</strong>
                      <span className="ms-2">{selectedProject.client}</span>
                    </div>
                    <div className="detail-item mb-3">
                      <strong className="text-primary">🛠️ Technologies:</strong>
                      <span className="ms-2">{selectedProject.technologies}</span>
                    </div>
                  </Col>
                </Row>

                <div className="progress-section mb-4">
                  <h6 className="text-primary fw-bold mb-3">📈 Project Progress</h6>
                  <ProgressBar
                    now={selectedProject.completion}
                    variant={selectedProject.completion === 100 ? 'success' : 'primary'}
                    style={{ height: '8px', borderRadius: '4px' }}
                    animated={selectedProject.completion < 100}
                  />
                  <div className="d-flex justify-content-between mt-2">
                    <small className="text-muted">Progress</small>
                    <small className="fw-bold">{selectedProject.completion}%</small>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer style={{ border: 'none', padding: '1.5rem 2rem' }}>
          <Button
            variant="outline-secondary"
            onClick={handleCloseModal}
            style={{ borderRadius: '25px', padding: '8px 20px' }}
          >
            Close
          </Button>
          <Button
            as={Link}
            to="/contact"
            variant="primary"
            style={{
              borderRadius: '25px',
              padding: '8px 20px',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              border: 'none'
            }}
          >
            Start Similar Project 🚀
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .animate-in {
          animation: fadeInUp 0.6s ease-out forwards;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .project-card:hover .project-overlay {
          opacity: 1 !important;
        }

        .project-card:hover .card-img-top {
          transform: scale(1.1);
        }



        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(102, 126, 234, 0.4) !important;
        }
      `}</style>
    </div>
  );
}

export default Projects;

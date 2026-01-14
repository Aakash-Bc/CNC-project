import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Modal } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useDepartment } from '../contexts/DepartmentContext';

function Blog({ department: propDepartment }) {
  const { department: contextDepartment } = useDepartment();
  const department = propDepartment || contextDepartment;
  const [activeFilter, setActiveFilter] = useState(department || 'all');
  const [showModal, setShowModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [animatedPosts, setAnimatedPosts] = useState([]);

  // Update activeFilter when department prop changes
  useEffect(() => {
    setActiveFilter(department || 'all');
  }, [department]);

  const posts = [
    {
      id: 1,
      dept: 'civil',
      title: 'Bringing BIM to Site: Practical Steps',
      date: 'Nov 1, 2025',
      author: 'Rajesh Sharma',
      readTime: '5 min read',
      excerpt: 'BIM is not just for designers — this post outlines simple steps to use BIM models on site for clash checks and progress monitoring.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      category: 'Civil Engineering',
      tags: ['BIM', 'Construction Tech', 'Site Management']
    },
    {
      id: 2,
      dept: 'it',
      title: '3 Ways IoT Improves Construction Safety',
      date: 'Oct 10, 2025',
      author: 'Priya Patel',
      readTime: '4 min read',
      excerpt: 'From worker tracking to structural health monitoring, IoT provides data to make safer decisions during construction.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      category: 'IT & Digital',
      tags: ['IoT', 'Safety', 'Technology']
    },
    {
      id: 3,
      dept: 'civil',
      title: 'Sustainable Construction: Green Building Standards',
      date: 'Sep 15, 2025',
      author: 'Anil Kumar',
      readTime: '6 min read',
      excerpt: 'Exploring LEED certification and sustainable materials that reduce environmental impact while maintaining structural integrity.',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      category: 'Civil Engineering',
      tags: ['Sustainability', 'LEED', 'Green Building']
    },
    {
      id: 4,
      dept: 'it',
      title: 'Digital Twin Technology in Urban Planning',
      date: 'Aug 20, 2025',
      author: 'Sita Thapa',
      readTime: '7 min read',
      excerpt: 'How digital twins are revolutionizing urban infrastructure planning and management in Nepal.',
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
      category: 'IT & Digital',
      tags: ['Digital Twin', 'Urban Planning', 'GIS']
    },
    {
      id: 5,
      dept: 'civil',
      title: 'Bridge Rehabilitation Techniques',
      date: 'Jul 5, 2025',
      author: 'Bikash Rai',
      readTime: '5 min read',
      excerpt: 'Modern methods for assessing and rehabilitating aging bridge structures using composite materials.',
      image: 'https://images.unsplash.com/photo-1503387837-b154d5074bd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      category: 'Civil Engineering',
      tags: ['Bridge Engineering', 'Rehabilitation', 'Materials']
    },
    {
      id: 6,
      dept: 'it',
      title: 'AI-Powered Construction Management',
      date: 'Jun 12, 2025',
      author: 'Maya Gurung',
      readTime: '6 min read',
      excerpt: 'How artificial intelligence is transforming project scheduling, resource allocation, and risk assessment.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      category: 'IT & Digital',
      tags: ['AI', 'Project Management', 'Automation']
    },
    {
      id: 7,
      dept: 'civil',
      title: 'Seismic Retrofitting for Existing Buildings',
      date: 'May 8, 2025',
      author: 'Rajesh Sharma',
      readTime: '8 min read',
      excerpt: 'Essential seismic retrofitting techniques to protect Nepal\'s building stock from earthquakes.',
      image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      category: 'Civil Engineering',
      tags: ['Seismic Engineering', 'Retrofitting', 'Safety']
    },
    {
      id: 8,
      dept: 'it',
      title: 'Blockchain in Construction Supply Chain',
      date: 'Apr 15, 2025',
      author: 'Priya Patel',
      readTime: '5 min read',
      excerpt: 'Implementing blockchain for transparent and secure construction material procurement and tracking.',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      category: 'IT & Digital',
      tags: ['Blockchain', 'Supply Chain', 'Transparency']
    },
    {
      id: 9,
      dept: 'civil',
      title: 'Water Treatment Plant Design',
      date: 'Mar 22, 2025',
      author: 'Anil Kumar',
      readTime: '7 min read',
      excerpt: 'Modern water treatment technologies and design considerations for sustainable water management.',
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      category: 'Civil Engineering',
      tags: ['Water Treatment', 'Sustainability', 'Engineering']
    },
    {
      id: 10,
      dept: 'it',
      title: 'Augmented Reality in Construction Training',
      date: 'Feb 10, 2025',
      author: 'Sita Thapa',
      readTime: '6 min read',
      excerpt: 'AR applications for interactive construction worker training and equipment operation simulations.',
      image: 'https://images.unsplash.com/photo-1592478411213-6153e4ebc696?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      category: 'IT & Digital',
      tags: ['AR/VR', 'Training', 'Technology']
    },
    {
      id: 11,
      dept: 'civil',
      title: 'Highway Design with Traffic Flow Analysis',
      date: 'Jan 18, 2025',
      author: 'Bikash Rai',
      readTime: '6 min read',
      excerpt: 'Integrating traffic flow analysis and modern design principles for efficient highway construction.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      category: 'Civil Engineering',
      tags: ['Highway Design', 'Traffic Analysis', 'Infrastructure']
    },
    {
      id: 12,
      dept: 'it',
      title: 'Smart City IoT Infrastructure',
      date: 'Dec 5, 2024',
      author: 'Maya Gurung',
      readTime: '8 min read',
      excerpt: 'Designing comprehensive IoT networks for smart city infrastructure monitoring and management.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      category: 'IT & Digital',
      tags: ['Smart City', 'IoT', 'Infrastructure']
    }
  ];

  const statistics = [
    { number: '12+', label: 'Articles Published', icon: '📝' },
    { number: '2', label: 'Categories', icon: '🏷️' },
    { number: '45+', label: 'Total Reading Time', icon: '⏱️' },
    { number: '5K+', label: 'Monthly Readers', icon: '👥' }
  ];

  useEffect(() => {
    // Animate posts on load
    const timer = setTimeout(() => {
      setAnimatedPosts(posts.map(p => p.id));
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleReadMore = (post) => {
    setSelectedPost(post);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedPost(null);
  };

  const filteredPosts = activeFilter === 'all'
    ? posts
    : posts.filter(p => p.dept === activeFilter);

  return (
    <div id="blog" style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
      {/* Hero Section */}
      <section className="hero-section position-relative overflow-hidden" style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="hero-overlay position-absolute w-100 h-100" style={{
          background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
          opacity: 0.15
        }}></div>
        <Container fluid className="position-relative z-index-1">
          <Row className="text-center text-white">
            <Col lg={8} className="mx-auto">
              <div className="hero-content">
                <Badge bg="light" text="dark" className="mb-3 px-3 py-2" style={{ fontSize: '0.9rem' }}>
                  📚 Knowledge Hub
                </Badge>
                <h1 className="display-3 fw-bold mb-4" style={{
                  background: 'linear-gradient(45deg, #ffffff, #e0e7ff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  Insights & Articles
                </h1>
                <p className="lead mb-5" style={{ fontSize: '1.25rem', opacity: 0.9 }}>
                  Discover expert insights on civil engineering, BIM, construction technology, and innovative project solutions.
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
              <h2 className="display-5 fw-bold text-primary mb-4">Blog Statistics</h2>
              <p className="lead text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
                Sharing knowledge and insights to advance the construction industry.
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

      {/* Blog Grid */}
      <section className="py-5" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
        <Container fluid>
          <Row className="mb-5">
            <Col className="text-center">
              <h2 className="display-4 fw-bold text-primary mb-4">
                {activeFilter === 'all' ? 'Latest Articles' :
                 activeFilter === 'civil' ? 'Civil Engineering Articles' :
                 'IT & Digital Articles'}
              </h2>
              <p className="lead text-muted" style={{ maxWidth: '700px', margin: '0 auto' }}>
                Explore our collection of expert articles covering the latest trends and innovations in construction.
              </p>
            </Col>
          </Row>

          <Row className="g-4">
            {filteredPosts.map((post, index) => (
              <Col lg={4} md={6} key={post.id}>
                <Card
                  className={`blog-card h-100 border-0 shadow-lg ${animatedPosts.includes(post.id) ? 'animate-in' : ''}`}
                  style={{
                    borderRadius: '20px',
                    overflow: 'hidden',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    transform: animatedPosts.includes(post.id) ? 'translateY(0)' : 'translateY(50px)',
                    opacity: animatedPosts.includes(post.id) ? 1 : 0,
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
                  <div className="blog-image-container position-relative overflow-hidden">
                    <Card.Img
                      variant="top"
                      src={post.image}
                      style={{
                        height: '200px',
                        objectFit: 'cover',
                        transition: 'all 0.4s ease'
                      }}
                    />
                    <div className="blog-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                         style={{
                           background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.9), rgba(118, 75, 162, 0.9))',
                           opacity: 0,
                           transition: 'all 0.3s ease'
                         }}>
                      <Button
                        variant="light"
                        size="lg"
                        onClick={() => handleReadMore(post)}
                        style={{
                          borderRadius: '50px',
                          padding: '12px 30px',
                          fontWeight: '600'
                        }}
                      >
                        Read Article →
                      </Button>
                    </div>
                    <Badge
                      bg={post.category === 'Civil Engineering' ? 'primary' : 'info'}
                      className="position-absolute top-3 end-3"
                      style={{ fontSize: '0.7rem', padding: '6px 10px' }}
                    >
                      {post.category}
                    </Badge>
                  </div>

                  <Card.Body className="p-4">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div className="blog-meta">
                        <small className="text-muted d-block">{post.date}</small>
                        <small className="text-muted d-block">By {post.author}</small>
                      </div>
                      <small className="text-muted">{post.readTime}</small>
                    </div>

                    <Card.Title className="fw-bold mb-3" style={{ fontSize: '1.2rem', lineHeight: '1.4' }}>
                      {post.title}
                    </Card.Title>

                    <Card.Text className="text-muted mb-3" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                      {post.excerpt}
                    </Card.Text>

                    <div className="blog-tags mb-3">
                      {post.tags.slice(0, 3).map((tag, tagIndex) => (
                        <Badge key={tagIndex} bg="light" text="dark" className="me-1 mb-1" style={{ fontSize: '0.7rem' }}>
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => handleReadMore(post)}
                      style={{ borderRadius: '20px', padding: '6px 16px' }}
                    >
                      Read More
                    </Button>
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
              <h2 className="display-4 fw-bold mb-4">Stay Updated</h2>
              <p className="lead mb-4" style={{ fontSize: '1.2rem', opacity: 0.9 }}>
                Subscribe to our newsletter for the latest insights on construction technology and engineering innovations.
              </p>
              <div className="d-flex justify-content-center gap-3">
                <Button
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
                  Subscribe Now 📧
                </Button>
                <Button
                  as={Link}
                  to="/contact"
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
                  Contact Us 💬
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
          <Modal.Title className="fw-bold">{selectedPost?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ padding: '2rem' }}>
          {selectedPost && (
            <div>
              <div className="blog-image mb-4">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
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
                    <h6 className="text-primary fw-bold mb-2">📅 Publication Date</h6>
                    <span className="fw-bold">{selectedPost.date}</span>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="info-card p-3 rounded-3 mb-3" style={{
                    background: 'linear-gradient(135deg, #f8f9fa, #e9ecef)',
                    border: '1px solid #dee2e6'
                  }}>
                    <h6 className="text-primary fw-bold mb-2">⏱️ Reading Time</h6>
                    <span className="fw-bold text-success">{selectedPost.readTime}</span>
                  </div>
                </Col>
              </Row>

              <div className="blog-details">
                <div className="mb-4">
                  <h5 className="text-primary fw-bold mb-3">📝 Article Overview</h5>
                  <p className="text-muted" style={{ lineHeight: '1.7', fontSize: '1.05rem' }}>
                    {selectedPost.excerpt}
                  </p>
                </div>

                <Row className="mb-4">
                  <Col md={6}>
                    <div className="detail-item mb-3">
                      <strong className="text-primary">🏷️ Category:</strong>
                      <span className="ms-2">{selectedPost.category}</span>
                    </div>
                    <div className="detail-item mb-3">
                      <strong className="text-primary">👤 Author:</strong>
                      <span className="ms-2">{selectedPost.author}</span>
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="detail-item mb-3">
                      <strong className="text-primary">🏷️ Tags:</strong>
                      <div className="ms-2 mt-1">
                        {selectedPost.tags.map((tag, tagIndex) => (
                          <Badge key={tagIndex} bg="secondary" className="me-1 mb-1">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </Col>
                </Row>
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
            variant="primary"
            style={{
              borderRadius: '25px',
              padding: '8px 20px',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              border: 'none'
            }}
          >
            Share Article 📤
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

        .blog-card:hover .blog-overlay {
          opacity: 1 !important;
        }

        .blog-card:hover .card-img-top {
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

export default Blog;

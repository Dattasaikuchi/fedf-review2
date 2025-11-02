export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <h1>Virtual Healthcare When You Need It Most</h1>
            <p>
              Connect with certified healthcare professionals from the comfort of your home.
            </p>
            <div className="cta-buttons">
              <button className="btn btn-primary">Book an Appointment</button>
              <button className="btn btn-outline">Learn More</button>
            </div>
          </div>

          <div className="hero-image">
            <img 
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f" 
              alt="Doctor using digital tablet" 
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="features" id="services">
        <div className="container">
          <div className="section-title">
            <h2>Our Services</h2>
            <p>Comprehensive virtual healthcare solutions</p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon"><i className="fas fa-video"></i></div>
              <h3>Virtual Consultations</h3>
              <p>Connect with healthcare providers through video calls.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><i className="fas fa-file-prescription"></i></div>
              <h3>E-Prescriptions</h3>
              <p>Send prescriptions directly to pharmacies.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><i className="fas fa-notes-medical"></i></div>
              <h3>Medical Records</h3>
              <p>Access all your medical history easily.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><i className="fas fa-calendar-check"></i></div>
              <h3>Easy Scheduling</h3>
              <p>Book or reschedule appointments.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact">
        <div className="container">
          <p style={{ textAlign: "center", padding: "20px", color: "white" }}>
            © 2023 MediConnect. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}

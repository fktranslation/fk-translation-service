import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const mailtoLink = `mailto:Fkenterprises514@gmail.com?subject=Translation Service Inquiry from ${formData.name}&body=Name: ${formData.name}%0DEmail: ${formData.email}%0DPhone: ${formData.phone}%0DMessage: ${formData.message}`
    window.location.href = mailtoLink
  }

  return (
    <div className="app">
      {/* Header/Navigation */}
      <header className="header">
        <div className="container">
          <div className="logo">
            <h1>FK Translation Service</h1>
            <p className="tagline">Professional Translation & Data Entry Services</p>
          </div>
          <nav className="nav">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#expertise">Expertise</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h2>Professional Translation Services</h2>
          <p>14+ Years of Experience in Legal, Immigration & Academic Documentation</p>
          <p className="hero-subtitle">Urdu ↔ English | Arabic | Italian | Spanish & More</p>
          <a href="#contact" className="cta-button">Get Started</a>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <h2>Our Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <h3>📜 Legal Documentation</h3>
              <p>Professional translation of contracts, agreements, and legal documents with strict accuracy and confidentiality.</p>
            </div>
            <div className="service-card">
              <h3>👨‍👩‍👧 Family Documents</h3>
              <p>Birth certificates, marriage certificates, divorce papers, and other family-related documentation translation.</p>
            </div>
            <div className="service-card">
              <h3>🎓 Educational Records</h3>
              <p>Certified translation of diplomas, transcripts, degrees, and academic credentials for international applications.</p>
            </div>
            <div className="service-card">
              <h3>🏢 Immigration Documents</h3>
              <p>Specialized translation for visa applications, immigration forms, and official government documents.</p>
            </div>
            <div className="service-card">
              <h3>🤖 AI-Assisted Translation</h3>
              <p>Machine translation with expert post-editing for Arabic, Italian, Spanish, and other international languages.</p>
            </div>
            <div className="service-card">
              <h3>📝 Data Entry & Formatting</h3>
              <p>Professional document formatting, proofreading, and data entry services with meticulous attention to detail.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2>About FK Translation Service</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                FK Translation Service is a professional translation and data entry specialist based in Islamabad, Pakistan. 
                With over 14 years of experience in the translation industry, we provide accurate, reliable, and confidential 
                translation services for individuals, businesses, and organizations worldwide.
              </p>
              <p>
                Our team specializes in handling sensitive legal, immigration, and academic documents with the highest standards 
                of professionalism and confidentiality. We understand the importance of accuracy in every translation project.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="expertise">
        <div className="container">
          <h2>Our Expertise</h2>
          <div className="expertise-grid">
            <div className="expertise-item">
              <h3>Language Pairs</h3>
              <ul>
                <li>Urdu ↔ English (Primary)</li>
                <li>Arabic Translation</li>
                <li>Italian Translation</li>
                <li>Spanish Translation</li>
                <li>Multi-language Support</li>
              </ul>
            </div>
            <div className="expertise-item">
              <h3>Document Types</h3>
              <ul>
                <li>Legal Contracts</li>
                <li>Immigration Forms</li>
                <li>Academic Certificates</li>
                <li>Family Documents</li>
                <li>Official Records</li>
              </ul>
            </div>
            <div className="expertise-item">
              <h3>Quality Standards</h3>
              <ul>
                <li>High Accuracy</li>
                <li>Strict Confidentiality</li>
                <li>Fast Turnaround</li>
                <li>Professional Formatting</li>
                <li>Expert Proofreading</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2>Get in Touch</h2>
          <div className="contact-content">
            <div className="contact-info">
              <h3>Contact Information</h3>
              <div className="info-item">
                <strong>📞 Phone:</strong>
                <a href="tel:+923000512679">+923000512679</a>
              </div>
              <div className="info-item">
                <strong>📧 Email:</strong>
                <a href="mailto:Fkenterprises514@gmail.com">Fkenterprises514@gmail.com</a>
              </div>
              <div className="info-item">
                <strong>📍 Location:</strong>
                <p>Islamabad, Pakistan</p>
              </div>
              <div className="info-item">
                <strong>💼 Business:</strong>
                <p>FK Translation Service</p>
                <p>Translation Service Pvt Ltd</p>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Send us a Message</h3>
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+92 300 0512679"
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us about your translation needs..."
                  rows="5"
                ></textarea>
              </div>
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 FK Translation Service. All rights reserved.</p>
          <p>Professional Translation & Data Entry Services | Islamabad, Pakistan</p>
        </div>
      </footer>
    </div>
  )
}

export default App

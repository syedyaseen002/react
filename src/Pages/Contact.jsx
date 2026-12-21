
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });

    setStatus('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!emailPattern.test(formData.email)) {
      setStatus('Please enter a valid email address.');
      return;
    }

    const mailSubject = encodeURIComponent(formData.subject);
    const mailBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    const mailtoLink =
      `mailto:yaseenabbu92@gmail.com?subject=${mailSubject}&body=${mailBody}`;

    window.location.href = mailtoLink;

    setStatus('Your email app should open with your message ready to send.');
  }

  return (
    <div className="contact-page">

      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <p>WE WOULD LOVE TO HEAR FROM YOU</p>
          <h1>Let's Talk <span>Beauty.</span></h1>
          <p>
            Have a question, suggestion or just want to say hello?
            We are always happy to connect with you.
          </p>
          <a href="#contact-details" className="contact-hero-btn">
            GET IN TOUCH
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="contact-intro">
        <p className="contact-label">GET IN TOUCH</p>
        <h2>We're Here <span>For You.</span></h2>
        <p>
          Your experience matters to us. Whether you need help with
          a product, an order or anything else, feel free to contact us.
        </p>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="contact-details" id="contact-details">

        <div className="contact-info">
          <p className="contact-label">CONTACT INFORMATION</p>
          <h2>Say Hello!</h2>

          <p className="contact-info-description">
            Connect with ZELIVYA. We would love to hear your thoughts
            and help make your beauty experience better.
          </p>

          <div className="contact-info-card">
            <span>✉</span>
            <div>
              <h3>Email Address</h3>
              <a href="mailto:yaseenabbu92@gmail.com">
                yaseenabbu92@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-info-card">
            <span>☎</span>
            <div>
              <h3>Phone Number</h3>
              <a href="tel:8610964012">8610964012</a>
            </div>
          </div>

          <div className="contact-info-card">
            <span>♡</span>
            <div>
              <h3>Instagram</h3>
              <a
                href="https://www.instagram.com/zelivya/"
                target="_blank"
                rel="noreferrer"
              >
                @zelivya
              </a>
            </div>
          </div>

          <div className="contact-social">
            <p>FOLLOW OUR BEAUTY JOURNEY</p>
            <a
              href="https://www.instagram.com/zelivya/"
              target="_blank"
              rel="noreferrer"
            >
              INSTAGRAM →
            </a>
          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="contact-form-container">
          <p className="contact-label">SEND US A MESSAGE</p>
          <h2>We'd Love to Hear From You</h2>

          <form className="contact-form" onSubmit={handleSubmit}>

            <div className="contact-form-group">
              <label htmlFor="contact-name">Full Name</label>
              <input
                type="text"
                id="contact-name"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
                minLength="3"
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="contact-email">Email Address</label>
              <input
                type="email"
                id="contact-email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                type="text"
                id="contact-subject"
                name="subject"
                placeholder="What is this about?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Write your message here..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
                minLength="10"
              />
            </div>

            {status && (
              <p className="contact-status" role="status">
                {status}
              </p>
            )}

            <button type="submit" className="contact-submit-btn">
              SEND MESSAGE →
            </button>

            <p className="contact-form-note">
              Your message will be prepared in your default email app.
            </p>

          </form>
        </div>

      </section>

      {/* IMAGE SECTION */}
      <section className="contact-image-section">
        <div>
          <p>GLOW • BLOOM • SHINE • REPEAT</p>
          <h2>Thank You for Being Part of ZELIVYA.</h2>
          <Link to="/shop">EXPLORE OUR COLLECTION →</Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="contact-footer">
        <h2>ZELIVYA</h2>
        <p>Where Beauty Meets Confidence.</p>
        <p className="contact-footer-tagline">
          GLOW • BLOOM • SHINE • REPEAT
        </p>

        <div className="contact-footer-links">
          <Link to="/">Home</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About</Link>
        </div>

        <small>© 2026 ZELIVYA. All Rights Reserved.</small>
      </footer>

    </div>
  );
}

export default Contact;

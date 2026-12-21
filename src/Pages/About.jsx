
import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

function About() {
  return (
    <div className="about-page">

      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="about-hero-content">
          <p className="about-small-title">WELCOME TO ZELIVYA</p>

          <h1>
            Beauty Begins
            <span> With You.</span>
          </h1>

          <p className="about-hero-description">
            Discover a world where beauty, confidence and self-care
            come together. Celebrate your individuality and make
            every day a beautiful experience.
          </p>

          <Link to="/shop" className="about-btn">
            EXPLORE OUR COLLECTION
          </Link>

          <p className="about-tagline">
            GLOW • BLOOM • SHINE • REPEAT
          </p>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-story">
        <div className="about-story-image">
          <img
            src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1000&q=85"
            alt="ZELIVYA skincare collection"
          />
        </div>

        <div className="about-story-content">
          <p className="about-label">OUR STORY</p>

          <h2>
            A Little Love,
            <span> A Lot of Beauty.</span>
          </h2>

          <p>
            ZELIVYA was created with a simple idea: beauty should be
            enjoyable, accessible and personal.
          </p>

          <p>
            We bring together skincare, makeup and bodycare essentials
            to make your everyday beauty routine more special.
          </p>

          <p>
            Our goal is to inspire everyone to take time for themselves,
            explore their style and feel confident in their own skin.
          </p>

          <Link to="/categories" className="about-text-link">
            DISCOVER OUR CATEGORIES →
          </Link>
        </div>
      </section>

      {/* BRAND MESSAGE */}
      <section className="about-message">
        <p className="about-label">MORE THAN JUST BEAUTY</p>

        <h2>
          Feel Good. Look Beautiful.
          <span> Be Yourself.</span>
        </h2>

        <p>
          Beauty is not about perfection. It is about expressing
          yourself, enjoying little moments and feeling confident
          in your own skin.
        </p>
      </section>

      {/* OUR VALUES */}
      <section className="about-values">
        <div className="about-section-heading">
          <p className="about-label">WHAT WE BELIEVE</p>
          <h2>Our Beauty Values</h2>
          <p>Everything we do is inspired by these simple ideas.</p>
        </div>

        <div className="about-value-grid">

          <div className="about-value-card">
            <span>♡</span>
            <h3>Self Love</h3>
            <p>
              Celebrate yourself and make time for everyday
              self-care. You deserve it.
            </p>
          </div>

          <div className="about-value-card">
            <span>✧</span>
            <h3>Confidence</h3>
            <p>
              Express your individuality and feel confident
              in your own unique style.
            </p>
          </div>

          <div className="about-value-card">
            <span>❀</span>
            <h3>Beauty</h3>
            <p>
              Explore beauty essentials that make your
              everyday routine enjoyable.
            </p>
          </div>

        </div>
      </section>

      {/* OUR COLLECTION */}
      <section className="about-collection">
        <div className="about-collection-content">
          <p className="about-label">DISCOVER ZELIVYA</p>

          <h2>
            Everything You Need
            <span> in One Place.</span>
          </h2>

          <p>
            From skincare essentials to makeup favourites and
            bodycare products, explore a collection designed
            around your everyday beauty routine.
          </p>

          <Link to="/categories" className="about-btn">
            EXPLORE CATEGORIES
          </Link>
        </div>

        <div className="about-collection-image">
          <img
            src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1000&q=85"
            alt="Makeup and beauty collection"
          />
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="about-why">
        <div className="about-section-heading">
          <p className="about-label">THE ZELIVYA EXPERIENCE</p>
          <h2>Why Choose ZELIVYA?</h2>
          <p>We want every beauty discovery to feel special.</p>
        </div>

        <div className="about-why-grid">
          <div className="about-why-card">
            <span>✦</span>
            <h3>Beauty Essentials</h3>
            <p>Explore products for your everyday beauty routine.</p>
          </div>

          <div className="about-why-card">
            <span>♡</span>
            <h3>Made for You</h3>
            <p>Discover beauty choices that suit your personal style.</p>
          </div>

          <div className="about-why-card">
            <span>❀</span>
            <h3>Everyday Self-Care</h3>
            <p>Turn simple daily routines into special moments.</p>
          </div>

          <div className="about-why-card">
            <span>✧</span>
            <h3>Confidence First</h3>
            <p>Celebrate your natural beauty and individuality.</p>
          </div>
        </div>
      </section>

      {/* BRAND PROMISE */}
      <section className="about-promise">
        <p>OUR PROMISE</p>

        <h2>Your Beauty. Your Way.</h2>

        <p>
          We want your ZELIVYA experience to be simple,
          enjoyable and filled with beautiful discoveries.
        </p>

        <Link to="/shop" className="about-promise-link">
          SHOP NOW →
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="about-footer">
        <h2>ZELIVYA</h2>
        <p>Where Beauty Meets Confidence.</p>
        <p className="about-footer-tagline">
          GLOW • BLOOM • SHINE • REPEAT
        </p>

        <div className="about-footer-links">
          <Link to="/">Home</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <small>© 2026 ZELIVYA. All Rights Reserved.</small>
      </footer>

    </div>
  );
}

export default About;

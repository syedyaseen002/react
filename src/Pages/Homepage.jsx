
import React from "react";
import { Link } from "react-router-dom";
import "./Homepage.css";

const categories = [
  {
    name: "Skincare",
    description: "Nourish your natural beauty",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=85"
  },
  {
    name: "Makeup",
    description: "Express your unique style",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=85"
  },
  {
    name: "Bodycare",
    description: "Care that feels like luxury",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=85"
  }
];

const products = [
  {
    name: "Vitamin C Face Serum",
    price: "₹599",
    label: "BEST SELLER",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85"
  },
  {
    name: "Matte Lipstick",
    price: "₹399",
    label: "TRENDING",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=85"
  },
  {
    name: "Hydrating Moisturizer",
    price: "₹599",
    label: "FAVOURITE",
    image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=85"
  },
  {
    name: "Daily Perfume",
    price: "₹449",
    label: "NEW ARRIVAL",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=85"
  }
];

function Homepage() {
  return (
    <main className="home-page">

      {/* OFFER BAR */}
      <div className="home-offer">
        ✨ WELCOME TO ZELIVYA | BEAUTY THAT FEELS LIKE YOU ✨
      </div>

      {/* MOVING TEXT */}
      <div className="home-marquee">
        <div className="marquee-track">
          <span>
            GLOW • BLOOM • SHINE • REPEAT ✦
            BEAUTY BEGINS WITH YOU ✦
            GLOW • BLOOM • SHINE • REPEAT ✦
            BEAUTY BEGINS WITH YOU ✦
          </span>
        </div>
      </div>

      {/* HERO / FIRST SCREEN */}
      <section className="home-hero">
        <div className="hero-content">

          <p className="hero-small">A WORLD OF BEAUTY & SELF-CARE</p>

          <h1>
            Beauty that feels

            <span>like you.</span>
          </h1>

          <p className="hero-description">
            Discover your everyday beauty essentials.
            Feel confident, look beautiful and celebrate
            the little moments of self-care.
          </p>

          <div className="hero-buttons">
            <Link to="/shop" className="primary-btn">
              SHOP COLLECTION
            </Link>

            <Link to="/about" className="secondary-btn">
              OUR STORY
            </Link>
          </div>

          <p className="hero-signature">
            GLOW • BLOOM • SHINE • REPEAT
          </p>

        </div>
      </section>

      {/* INTRO */}
      <section className="home-intro">
        <p className="eyebrow">WELCOME TO ZELIVYA</p>

        <h2>A beautiful little world of self-care.</h2>

        <p>
          Beauty is personal. It's in the way you care for yourself,
          the colours you choose and the confidence you carry.
          Find your everyday favourites with ZELIVYA.
        </p>
      </section>

      {/* CATEGORIES */}
      <section className="home-categories">

        <div className="section-heading">
          <p className="eyebrow">FIND YOUR FAVOURITE</p>
          <h2>Explore Our Collections</h2>
          <p>Everything you love, gathered in one beautiful place.</p>
        </div>

        <div className="category-grid">
          {categories.map((category, index) => (
            <Link
              to="/categories"
              className="category-card"
              key={category.name}
            >
              <div className="category-image">
                <img src={category.image} alt={category.name} />
                <span className="category-number">
                  0{index + 1}
                </span>
              </div>

              <div className="category-info">
                <div>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </div>

                <span className="category-arrow">↗</span>
              </div>
            </Link>
          ))}
        </div>

      </section>

      {/* PRODUCTS */}
      <section className="home-products">

        <div className="section-heading">
          <p className="eyebrow">THE ZELIVYA EDIT</p>
          <h2>Our Beauty Favourites</h2>
          <p>A little something to make your day more beautiful.</p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article className="home-product-card" key={product.name}>

              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span className="product-label">
                  {product.label}
                </span>
              </div>

              <div className="product-details">
                <p className="product-category">ZELIVYA BEAUTY</p>
                <h3>{product.name}</h3>
                <p className="product-price">{product.price}</p>

                <Link to="/shop" className="product-link">
                  DISCOVER PRODUCT ↗
                </Link>
              </div>

            </article>
          ))}
        </div>

        <div className="shop-all">
          <Link to="/shop" className="primary-btn">
            VIEW ALL PRODUCTS
          </Link>
        </div>

      </section>

      {/* QUOTE */}
      <section className="home-quote">
        <span className="quote-mark">“</span>
        <h2>Be your own kind of beautiful.</h2>
        <p>Because confidence is always in style.</p>
        <span className="quote-brand">WITH LOVE, ZELIVYA</span>
      </section>

      {/* ABOUT */}
      <section className="home-about">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1000&q=85"
            alt="Beauty and skincare collection"
          />
        </div>

        <div className="about-content">
          <p className="eyebrow">MORE THAN JUST BEAUTY</p>

          <h2>Made for your moments of self-love.</h2>

          <p>
            At ZELIVYA, we believe that beauty begins with the little
            things. A skincare routine, a favourite shade, a fragrance
            that makes you smile — every detail matters.
          </p>

          <p>
            Our vision is to make your beauty journey feel special,
            simple and full of confidence.
          </p>

          <Link to="/about" className="text-link">
            DISCOVER OUR STORY ↗
          </Link>
        </div>

      </section>

      {/* NEWSLETTER */}
      <section className="home-newsletter">
        <p className="eyebrow">A LITTLE NOTE FROM US</p>

        <h2>Stay in your beauty era.</h2>

        <p>
          Explore new arrivals, beauty inspiration and special
          updates from the world of ZELIVYA.
        </p>

        <Link to="/shop" className="newsletter-btn">
          EXPLORE ZELIVYA
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">

        <div className="footer-brand">
          <h2>ZELIVYA</h2>
          <p>GLOW • BLOOM • SHINE • REPEAT</p>
        </div>

        <div className="footer-links">
          <Link to="/">HOME</Link>
          <Link to="/shop">SHOP</Link>
          <Link to="/about">ABOUT</Link>
          <Link to="/contact">CONTACT</Link>
          <Link to="/terms">TERMS & CONDITIONS</Link>
        </div>

        <p className="footer-copy">
          © 2026 ZELIVYA. Made with love and beauty.
        </p>

      </footer>

    </main>
  );
}

export default Homepage;

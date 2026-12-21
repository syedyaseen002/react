
import React from 'react';
import { Link } from 'react-router-dom';
import './Categories.css';

function Categories() {

  const categories = [
    {
      id: 1,
      name: 'Skincare',
      description: 'Nourish your skin and bring out your natural glow.',
      image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85',
      items: '12+ Products'
    },
    {
      id: 2,
      name: 'Makeup',
      description: 'Express your beauty with colours and creativity.',
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85',
      items: '15+ Products'
    },
    {
      id: 3,
      name: 'Bodycare',
      description: 'Give your body the care and love it deserves.',
      image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=900&q=85',
      items: '10+ Products'
    }
  ];

  return (
    <div className="categories-page">

      {/* PAGE HERO */}
      <section className="categories-hero">
        <div className="categories-hero-content">
          <p>EXPLORE THE WORLD OF BEAUTY</p>
          <h1>Find Your <span>Beauty</span></h1>
          <p>
            Discover your favourites and explore beauty essentials
            made to celebrate your unique style.
          </p>
          <Link to="/shop" className="category-hero-btn">
            EXPLORE COLLECTION
          </Link>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="categories-intro">
        <p className="category-subtitle">OUR COLLECTION</p>
        <h2>Beauty Begins With You</h2>
        <p>
          From everyday skincare to your favourite makeup looks,
          explore everything you need in one beautiful place.
        </p>
      </section>

      {/* CATEGORY CARDS */}
      <section className="category-list">
        {categories.map((category) => (
          <div className="category-card" key={category.id}>
            <div className="category-image">
              <img src={category.image} alt={category.name} />
              <span className="category-count">{category.items}</span>
            </div>

            <div className="category-details">
              <h3>{category.name}</h3>
              <p>{category.description}</p>
              <Link to="/shop" className="category-link">
                EXPLORE NOW →
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* BEAUTY MESSAGE */}
      <section className="category-message">
        <p>GLOW • BLOOM • SHINE • REPEAT</p>
        <h2>Your Beauty, Your Rules.</h2>
        <p>
          Every product tells a story. Find the products that
          make you feel confident, beautiful and special.
        </p>
        <Link to="/shop" className="category-shop-btn">
          SHOP ALL PRODUCTS
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="category-footer">
        <h2>ZELIVYA</h2>
        <p>Where Beauty Meets Confidence.</p>
        <p>GLOW • BLOOM • SHINE • REPEAT</p>
        <small>© 2026 ZELIVYA. All Rights Reserved.</small>
      </footer>

    </div>
  );
}

export default Categories;

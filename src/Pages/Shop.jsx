
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Shop.css';

function Shop() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [addedProduct, setAddedProduct] = useState('');

  
const products = [
  // SKINCARE
  {
    id: 1,
    name: 'Vitamin C Face Serum',
    category: 'Skincare',
    price: 599,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85',
    description: 'Brighten and refresh your skin.'
  },
  {
    id: 2,
    name: 'Hydrating Moisturizer',
    category: 'Skincare',
    price: 599,
    image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85',
    description: 'Keep your skin soft and hydrated.'
  },
  {
    id: 3,
    name: 'Daily Glow Serum',
    category: 'Skincare',
    price: 899,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=85',
    description: 'Give your skincare routine a glow.'
  },
  {
    id: 4,
    name: 'Rose Moisturizer',
    category: 'Skincare',
    price: 599,
    image: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=700&q=85',
    description: 'A gentle touch of everyday hydration.'
  },
  {
    id: 5,
    name: 'Gentle Face Cleanser',
    category: 'Skincare',
    price: 349,
    image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=85',
    description: 'Cleanse your skin gently every day.'
  },
  {
    id: 6,
    name: 'Night Repair Cream',
    category: 'Skincare',
    price: 749,
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=700&q=85',
    description: 'A comforting part of your night routine.'
  },
  {
    id: 7,
    name: 'Sunscreen SPF 50',
    category: 'Skincare',
    price: 449,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=85',
    description: 'Daily sun protection for your skin.'
  },
  {
    id: 8,
    name: 'Aloe Vera Gel',
    category: 'Skincare',
    price: 299,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=85',
    description: 'Refresh and soothe your skin.'
  },
  {
    id: 9,
    name: 'Face Toner',
    category: 'Skincare',
    price: 399,
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=700&q=85',
    description: 'Add freshness to your daily routine.'
  },
  {
    id: 10,
    name: 'Hydrating Face Mask',
    category: 'Skincare',
    price: 249,
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=700&q=85',
    description: 'Give your skin a refreshing treat.'
  },
  {
    id: 11,
    name: 'Under Eye Cream',
    category: 'Skincare',
    price: 499,
    image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=700&q=85',
    description: 'Care for your delicate under-eye area.'
  },
  {
    id: 12,
    name: 'Exfoliating Face Scrub',
    category: 'Skincare',
    price: 329,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85',
    description: 'A refreshing exfoliating experience.'
  },

  // MAKEUP
  {
    id: 13,
    name: 'Matte Lipstick',
    category: 'Makeup',
    price: 399,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=85',
    description: 'A beautiful colour for every occasion.'
  },
  {
    id: 14,
    name: 'Liquid Foundation',
    category: 'Makeup',
    price: 699,
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=85',
    description: 'Create a smooth-looking makeup base.'
  },
  {
    id: 15,
    name: 'Blush Palette',
    category: 'Makeup',
    price: 499,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=85',
    description: 'Add a lovely touch of colour.'
  },
  {
    id: 16,
    name: 'Compact Powder',
    category: 'Makeup',
    price: 349,
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=700&q=85',
    description: 'A handy finishing touch to your look.'
  },
  {
    id: 17,
    name: 'Mascara',
    category: 'Makeup',
    price: 299,
    image: 'https://images.unsplash.com/photo-1631214540553-ff044a5a3e80?auto=format&fit=crop&w=700&q=85',
    description: 'Define your lashes beautifully.'
  },
  {
    id: 18,
    name: 'Eyeshadow Palette',
    category: 'Makeup',
    price: 799,
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=700&q=85',
    description: 'Explore beautiful shades and finishes.'
  },
  {
    id: 19,
    name: 'Liquid Eyeliner',
    category: 'Makeup',
    price: 249,
    image: 'https://images.unsplash.com/photo-1631730359585-38a4935cbec4?auto=format&fit=crop&w=700&q=85',
    description: 'Create your favourite eye looks.'
  },
  {
    id: 20,
    name: 'Lip Gloss',
    category: 'Makeup',
    price: 279,
    image: 'https://images.unsplash.com/photo-1583241800698-e8ab01830a32?auto=format&fit=crop&w=700&q=85',
    description: 'Add a glossy finish to your lips.'
  },
  {
    id: 21,
    name: 'Makeup Brush Set',
    category: 'Makeup',
    price: 599,
    image: 'https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=700&q=85',
    description: 'Your everyday makeup application tools.'
  },
  {
    id: 22,
    name: 'Highlighter',
    category: 'Makeup',
    price: 449,
    image: 'https://images.unsplash.com/photo-1599733594230-6b823276abcc?auto=format&fit=crop&w=700&q=85',
    description: 'Add a radiant finishing touch.'
  },
  {
    id: 23,
    name: 'Makeup Primer',
    category: 'Makeup',
    price: 549,
    image: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=700&q=85',
    description: 'Prepare your skin for makeup.'
  },
  {
    id: 24,
    name: 'Makeup Setting Spray',
    category: 'Makeup',
    price: 499,
    image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85',
    description: 'Finish your makeup routine with a fresh look.'
  },

  // BODYCARE
  {
    id: 25,
    name: 'Daily Perfume',
    category: 'Bodycare',
    price: 449,
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=85',
    description: 'A lovely fragrance for every day.'
  },
  {
    id: 26,
    name: 'Body Lotion',
    category: 'Bodycare',
    price: 399,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85',
    description: 'Keep your skin feeling soft.'
  },
  {
    id: 27,
    name: 'Body Butter',
    category: 'Bodycare',
    price: 549,
    image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85',
    description: 'Enjoy a rich bodycare experience.'
  },
  {
    id: 28,
    name: 'Refreshing Body Wash',
    category: 'Bodycare',
    price: 299,
    image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=85',
    description: 'Refresh yourself with every shower.'
  },
  {
    id: 29,
    name: 'Hand Cream',
    category: 'Bodycare',
    price: 199,
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=700&q=85',
    description: 'Keep your hands soft and moisturized.'
  },
  {
    id: 30,
    name: 'Body Scrub',
    category: 'Bodycare',
    price: 349,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=85',
    description: 'Enjoy a refreshing body scrub.'
  },
  {
    id: 31,
    name: 'Floral Body Mist',
    category: 'Bodycare',
    price: 399,
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=85',
    description: 'A delicate floral fragrance.'
  },
  {
    id: 32,
    name: 'Shampoo',
    category: 'Bodycare',
    price: 449,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85',
    description: 'Make haircare part of your routine.'
  },
  {
    id: 33,
    name: 'Conditioner',
    category: 'Bodycare',
    price: 449,
    image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85',
    description: 'Care for soft and manageable hair.'
  },
  {
    id: 34,
    name: 'Lip Care Balm',
    category: 'Bodycare',
    price: 149,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=85',
    description: 'Give your lips everyday care.'
  },
  {
    id: 35,
    name: 'Foot Cream',
    category: 'Bodycare',
    price: 249,
    image: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=700&q=85',
    description: 'A little extra care for your feet.'
  },
  {
    id: 36,
    name: 'Bath Essentials Set',
    category: 'Bodycare',
    price: 899,
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=700&q=85',
    description: 'Enjoy your own relaxing self-care time.'
  }
];


  const categories = ['All', 'Skincare', 'Makeup', 'Bodycare'];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === 'All' || product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  function addToCart(product) {
    const existingCart = JSON.parse(
      localStorage.getItem('zelivyaCart') || '[]'
    );

    const existingProduct = existingCart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      existingCart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('zelivyaCart', JSON.stringify(existingCart));

    setAddedProduct(product.name);

    setTimeout(() => {
      setAddedProduct('');
    }, 1500);
  }

  return (
    <div className="shop-page">

      {/* OFFER BAR */}
      <div className="shop-offer">
        SPECIAL BEAUTY OFFER - ENJOY YOUR SHOPPING WITH ZELIVYA
      </div>

      {/* SHOP HERO */}
      <section className="shop-hero">
        <div className="shop-hero-content">
          <p>DISCOVER YOUR BEAUTY ESSENTIALS</p>
          <h1>Shop Your <span>Favorites</span></h1>
          <p>
            Find your perfect beauty essentials and make
            every day a little more beautiful.
          </p>
          <a href="#shop-products" className="shop-hero-btn">
            EXPLORE PRODUCTS
          </a>
        </div>
      </section>

      {/* SHOP INTRO */}
      <section className="shop-intro">
        <p>THE ZELIVYA COLLECTION</p>
        <h2>Find Something Beautiful</h2>
        <span>
          Explore our carefully selected beauty and self-care essentials.
        </span>
      </section>

      {/* SEARCH */}
      <section className="shop-controls" id="shop-products">
        <input
          type="text"
          placeholder="Search your favourite products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="shop-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? 'active-filter' : ''}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="shop-products">
        <div className="shop-heading">
          <h2>Our Beauty Products</h2>
          <p>{filteredProducts.length} products available</p>
        </div>

        <div className="shop-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="shop-product-card" key={product.id}>
                <div className="shop-product-image">
                  <img src={product.image} alt={product.name} />
                  <span className="shop-product-tag">
                    {product.category}
                  </span>
                </div>

                <div className="shop-product-info">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>

                  <div className="shop-product-bottom">
                    <strong>₹{product.price}</strong>
                    <button onClick={() => addToCart(product)}>
                      {addedProduct === product.name
                        ? 'ADDED ✓'
                        : 'ADD TO CART'}
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="shop-no-products">
              No products found. Try another search.
            </p>
          )}
        </div>
      </section>

      {/* SHOP MESSAGE */}
      <section className="shop-message">
        <p>GLOW • BLOOM • SHINE • REPEAT</p>
        <h2>Beauty Is Your Everyday Celebration</h2>
        <p>
          Choose your favourites, enjoy your self-care moments
          and let your beauty shine.
        </p>
        <Link to="/categories">EXPLORE CATEGORIES</Link>
      </section>

      {/* FOOTER */}
      <footer className="shop-footer">
        <h2>ZELIVYA</h2>
        <p>Where Beauty Meets Confidence.</p>
        <p>GLOW • BLOOM • SHINE • REPEAT</p>
        <small>© 2026 ZELIVYA. All Rights Reserved.</small>
      </footer>

    </div>
  );
}

export default Shop;

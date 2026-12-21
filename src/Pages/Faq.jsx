
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Faq.css';

function FAQ() {

  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [openQuestion, setOpenQuestion] = useState(null);

  const categories = [
    'All',
    'Orders',
    'Payments',
    'Shipping',
    'Returns',
    'Products',
    'Account'
  ];

  const questions = [
    {
      category: 'Orders',
      question: 'How can I place an order?',
      answer: 'Browse our Shop page, select your favourite products and click Add to Cart. Open your cart, review your items and proceed to checkout.'
    },
    {
      category: 'Orders',
      question: 'Can I cancel my order?',
      answer: 'You can request cancellation before your order is dispatched. Please contact our support team with your order details.'
    },
    {
      category: 'Orders',
      question: 'How can I track my order?',
      answer: 'Once order tracking is available, you will receive tracking details through your registered email or account.'
    },
    {
      category: 'Payments',
      question: 'What payment methods are accepted?',
      answer: 'Available payment methods will be displayed during checkout. Supported methods depend on the payment system enabled by ZELIVYA.'
    },
    {
      category: 'Payments',
      question: 'Is online payment secure?',
      answer: 'Payments should be processed through a trusted and secure payment gateway. Never share your OTP, PIN or banking password.'
    },
    {
      category: 'Payments',
      question: 'How do I use a coupon code?',
      answer: 'Enter your valid coupon code in the coupon section of your cart or checkout page and apply it to receive the eligible discount.'
    },
    {
      category: 'Shipping',
      question: 'How long does delivery take?',
      answer: 'Delivery estimates depend on your location and shipping service. The estimated delivery date should be displayed during checkout.'
    },
    {
      category: 'Shipping',
      question: 'Do you deliver across India?',
      answer: 'Delivery availability depends on the serviceable PIN codes supported by our shipping partner.'
    },
    {
      category: 'Shipping',
      question: 'Are shipping charges applicable?',
      answer: 'Any applicable shipping charges will be shown before you confirm your order.'
    },
    {
      category: 'Returns',
      question: 'Can I return a product?',
      answer: 'Return eligibility depends on the product and the return policy displayed at the time of purchase. Please contact support for assistance.'
    },
    {
      category: 'Returns',
      question: 'How long does a refund take?',
      answer: 'Refund timelines depend on the payment method and payment provider. You will be informed about the applicable timeline when your refund is approved.'
    },
    {
      category: 'Returns',
      question: 'What if I receive a damaged product?',
      answer: 'Please contact our support team with your order details and clear photographs of the damaged item.'
    },
    {
      category: 'Products',
      question: 'Are your beauty products suitable for all skin types?',
      answer: 'Every skin type is different. Check the product description and ingredient list before purchasing. Patch testing is recommended.'
    },
    {
      category: 'Products',
      question: 'How do I choose the right skincare product?',
      answer: 'Consider your skin type, concerns and the ingredients listed in the product description. If you are unsure, consult a qualified skincare professional.'
    },
    {
      category: 'Products',
      question: 'How should I store beauty products?',
      answer: 'Follow the storage instructions on the product packaging. Keep products tightly closed and away from excessive heat and direct sunlight.'
    },
    {
      category: 'Account',
      question: 'How can I create a ZELIVYA account?',
      answer: 'Open the Login page, select Sign Up, enter your name, email and password, and create your account.'
    },
    {
      category: 'Account',
      question: 'I forgot my password. What should I do?',
      answer: 'Use the Forgot Password option if password recovery is enabled. Otherwise, contact our support team for assistance.'
    },
    {
      category: 'Account',
      question: 'Can I update my account details?',
      answer: 'Account editing will be available when the account management feature is connected to the website backend.'
    }
  ];

  const filteredQuestions = questions.filter((item) => {
    const matchesCategory =
      activeCategory === 'All' ||
      item.category === activeCategory;

    const matchesSearch =
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (

    <div className="faq-page">

      {/* HERO */}

      <section className="faq-hero">

        <div className="faq-hero-content">

          <span>WE ARE HERE TO HELP</span>

          <h1>Frequently Asked <i>Questions</i></h1>

          <p>
            Everything you need to know about your
            ZELIVYA beauty shopping experience.
          </p>

          <div className="faq-hero-tagline">
            GLOW • BLOOM • SHINE • REPEAT
          </div>

        </div>

      </section>

      {/* INTRO */}

      <section className="faq-intro">

        <span className="faq-eyebrow">NEED SOME HELP?</span>

        <h2>How can we help you?</h2>

        <p>
          Find answers to your questions below.
          We're happy to make your shopping experience beautiful.
        </p>

        <div className="faq-search">

          <span>⌕</span>

          <input
            type="text"
            placeholder="Search your question..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setOpenQuestion(null);
            }}
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
            >
              ✕
            </button>
          )}

        </div>

      </section>

      {/* FAQ CONTENT */}

      <section className="faq-content">

        <div className="faq-categories">

          {categories.map((category) => (

            <button
              key={category}
              type="button"
              className={
                activeCategory === category ? 'selected' : ''
              }
              onClick={() => {
                setActiveCategory(category);
                setOpenQuestion(null);
              }}
            >
              {category}
            </button>

          ))}

        </div>

        <div className="faq-question-list">

          {filteredQuestions.length > 0 ? (

            filteredQuestions.map((item, index) => (

              <div
                className={`faq-item ${
                  openQuestion === index ? 'faq-open' : ''
                }`}
                key={`${item.category}-${item.question}`}
              >

                <button
                  type="button"
                  className="faq-question"
                  onClick={() =>
                    setOpenQuestion(
                      openQuestion === index ? null : index
                    )
                  }
                  aria-expanded={openQuestion === index}
                >

                  <span className="faq-question-number">
                    {(index + 1).toString().padStart(2, '0')}
                  </span>

                  <span className="faq-question-text">
                    {item.question}
                  </span>

                  <span className="faq-icon">
                    {openQuestion === index ? '−' : '+'}
                  </span>

                </button>

                {openQuestion === index && (

                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>

                )}

              </div>

            ))

          ) : (

            <div className="faq-no-results">

              <span>♡</span>

              <h3>No questions found</h3>

              <p>
                Try another search or select a different category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setActiveCategory('All');
                }}
              >
                Clear Search
              </button>

            </div>

          )}

        </div>

      </section>

      {/* CONTACT SUPPORT */}

      <section className="faq-support">

        <div className="faq-support-content">

          <span>STILL HAVE QUESTIONS?</span>

          <h2>We're always happy to help.</h2>

          <p>
            Can't find what you're looking for?
            Get in touch with our support team.
          </p>

          <Link to="/contact" className="faq-contact-btn">
            CONTACT US →
          </Link>

          <p className="faq-support-email">
            Email: yaseenabbu92@gmail.com
          </p>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="faq-footer">

        <h2>ZELIVYA</h2>

        <p>Glow • Bloom • Shine • Repeat</p>

        <div className="faq-footer-links">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <small>© 2026 ZELIVYA. All rights reserved.</small>

      </footer>

    </div>

  );
}

export default FAQ;

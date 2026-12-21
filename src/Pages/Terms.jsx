
import React from 'react';
import { Link } from 'react-router-dom';
import './Terms.css';

function Terms() {
  return (
    <div className="terms-page">

      {/* HERO */}
      <section className="terms-hero">
        <div className="terms-hero-content">
          <p>WELCOME TO ZELIVYA</p>
          <h1>Terms & <span>Conditions</span></h1>
          <p>
            Please read these terms carefully before exploring
            and shopping with us.
          </p>
          <a href="#terms-content" className="terms-hero-btn">
            READ OUR TERMS
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="terms-intro">
        <p className="terms-label">OUR POLICIES</p>
        <h2>A Beautiful Experience <span>Starts With Clarity.</span></h2>
        <p>
          These Terms and Conditions explain the basic rules for
          using the ZELIVYA website and purchasing our products.
          By using this website, you agree to follow these terms.
        </p>
      </section>

      {/* CONTENT */}
      <main className="terms-content" id="terms-content">

        <aside className="terms-sidebar">
          <h3>IN THIS PAGE</h3>
          <a href="#acceptance">01. Acceptance</a>
          <a href="#website-use">02. Website Use</a>
          <a href="#products">03. Products & Pricing</a>
          <a href="#orders">04. Orders & Payments</a>
          <a href="#shipping">05. Shipping</a>
          <a href="#returns">06. Returns & Refunds</a>
          <a href="#privacy">07. Privacy</a>
          <a href="#intellectual">08. Intellectual Property</a>
          <a href="#liability">09. Liability</a>
          <a href="#changes">10. Changes to Terms</a>
          <a href="#contact-terms">11. Contact Us</a>
        </aside>

        <div className="terms-main">

          <section className="terms-section" id="acceptance">
            <span className="terms-number">01</span>
            <h2>Acceptance of Terms</h2>
            <p>
              By accessing or using the ZELIVYA website, you acknowledge
              that you have read and understood these Terms and
              Conditions. If you do not agree with any part of these
              terms, please discontinue using the website.
            </p>
          </section>

          <section className="terms-section" id="website-use">
            <span className="terms-number">02</span>
            <h2>Website Usage</h2>
            <p>
              You agree to use this website only for lawful purposes.
              You must not misuse the website, attempt unauthorized
              access, interfere with its operation or use it in a way
              that may harm other visitors.
            </p>
            <ul>
              <li>Provide accurate information when placing orders.</li>
              <li>Do not attempt to damage or disrupt the website.</li>
              <li>Do not use the website for fraudulent activities.</li>
              <li>Respect the rights of other website users.</li>
            </ul>
          </section>

          <section className="terms-section" id="products">
            <span className="terms-number">03</span>
            <h2>Products and Pricing</h2>
            <p>
              ZELIVYA offers beauty, skincare, makeup and bodycare
              products. We aim to display accurate product descriptions,
              images and prices.
            </p>
            <ul>
              <li>Product colours may look slightly different on different screens.</li>
              <li>Product availability may change without prior notice.</li>
              <li>Prices and offers may be updated from time to time.</li>
              <li>Product information should be checked before purchase.</li>
            </ul>
          </section>

          <section className="terms-section" id="orders">
            <span className="terms-number">04</span>
            <h2>Orders and Payments</h2>
            <p>
              When placing an order, you are responsible for providing
              correct contact and delivery details. Orders are subject
              to product availability and confirmation.
            </p>
            <p>
              Available payment methods, applicable charges and order
              confirmation details should be displayed during checkout.
              Please review your order carefully before completing
              a purchase.
            </p>
          </section>

          <section className="terms-section" id="shipping">
            <span className="terms-number">05</span>
            <h2>Shipping and Delivery</h2>
            <p>
              Delivery estimates, shipping charges and serviceable
              locations will be communicated during checkout or in
              the applicable delivery policy.
            </p>
            <p>
              Delivery timelines are estimates and may be affected by
              courier services, weather, location or other circumstances
              beyond our control.
            </p>
          </section>

          <section className="terms-section" id="returns">
            <span className="terms-number">06</span>
            <h2>Returns and Refunds</h2>
            <p>
              Return and refund requests are subject to the return
              policy displayed by ZELIVYA at the time of purchase.
              Some beauty and personal-care products may have
              restrictions for hygiene and safety reasons.
            </p>
            <ul>
              <li>Check the product and order details after delivery.</li>
              <li>Contact us if an item arrives damaged or incorrect.</li>
              <li>Keep relevant order details when requesting assistance.</li>
              <li>Refund eligibility and timelines depend on the applicable policy.</li>
            </ul>
          </section>

          <section className="terms-section" id="privacy">
            <span className="terms-number">07</span>
            <h2>Privacy and Customer Information</h2>
            <p>
              Information you provide through the website may be used
              to process orders, respond to enquiries and support your
              shopping experience.
            </p>
            <p>
              Personal information should be handled in accordance
              with the privacy policy applicable to the website.
              Do not share your passwords or sensitive payment
              information with anyone.
            </p>
          </section>

          <section className="terms-section" id="intellectual">
            <span className="terms-number">08</span>
            <h2>Intellectual Property</h2>
            <p>
              Website content such as the ZELIVYA name, logo, design,
              text, graphics and original materials belongs to their
              respective owners or licensors.
            </p>
            <p>
              You may not copy, reproduce, distribute or commercially
              use protected website content without appropriate
              permission.
            </p>
          </section>

          <section className="terms-section" id="liability">
            <span className="terms-number">09</span>
            <h2>Limitation of Liability</h2>
            <p>
              To the extent permitted by applicable law, ZELIVYA is
              not responsible for losses arising from temporary
              website interruptions, unauthorized use or events
              outside our reasonable control.
            </p>
            <p>
              Nothing in these terms excludes any consumer rights
              or legal protections that cannot be excluded under
              applicable law.
            </p>
          </section>

          <section className="terms-section" id="changes">
            <span className="terms-number">10</span>
            <h2>Changes to These Terms</h2>
            <p>
              ZELIVYA may update these Terms and Conditions when
              necessary. Updated terms will be published on this
              page. Continued use of the website after an update
              is subject to the revised terms, as permitted by law.
            </p>
          </section>

          <section className="terms-section" id="contact-terms">
            <span className="terms-number">11</span>
            <h2>Contact Us</h2>
            <p>
              If you have questions about these Terms and Conditions,
              please contact us using the details below.
            </p>

            <div className="terms-contact-box">
              <p><strong>Brand:</strong> ZELIVYA</p>
              <p>
                <strong>Email:</strong>{' '}
                <a href="mailto:yaseenabbu92@gmail.com">
                  yaseenabbu92@gmail.com
                </a>
              </p>
              <p>
                <strong>Phone:</strong>{' '}
                <a href="tel:8610964012">8610964012</a>
              </p>
            </div>
          </section>

        </div>
      </main>

      {/* BOTTOM MESSAGE */}
      <section className="terms-bottom">
        <p>GLOW • BLOOM • SHINE • REPEAT</p>
        <h2>Thank You for Choosing ZELIVYA.</h2>
        <p>We appreciate your trust and support.</p>
        <Link to="/shop">EXPLORE OUR COLLECTION →</Link>
      </section>

      {/* FOOTER */}
      <footer className="terms-footer">
        <h2>ZELIVYA</h2>
        <p>Where Beauty Meets Confidence.</p>
        <p className="terms-footer-tagline">
          GLOW • BLOOM • SHINE • REPEAT
        </p>

        <div className="terms-footer-links">
          <Link to="/">Home</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <small>© 2026 ZELIVYA. All Rights Reserved.</small>
      </footer>

    </div>
  );
}

export default Terms;

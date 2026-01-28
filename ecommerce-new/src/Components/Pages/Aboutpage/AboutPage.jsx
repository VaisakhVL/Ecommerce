import React from "react";
import "./AboutPage.css";

function AboutPage() {
  return (
    <div className="about-container">
      <header className="about-header">
        <h1>About Our Store</h1>
        <p>Your trusted online shopping destination</p>
      </header>

      <section className="about-section">
        <h2>Who We Are</h2>
        <p>
          Welcome to <strong>E-COMMERCE</strong> — your one-stop online shop for
          high-quality products at unbeatable prices. We’re passionate about
          bringing you the best deals and the latest trends, all from the
          comfort of your home.
        </p>
      </section>

      <section className="mission-vision">
        <div className="mission">
          <h3>Our Mission</h3>
          <p>
            To make online shopping simple, enjoyable, and affordable for
            everyone by offering exceptional products and excellent customer
            service.
          </p>
        </div>
        <div className="vision">
          <h3>Our Vision</h3>
          <p>
            To become a global leader in e-commerce, connecting millions of
            customers with trusted brands and innovative products.
          </p>
        </div>
      </section>

      <section className="team-section">
        <h2>Meet Our Team</h2>
        <div className="team-members">
          <div className="team-card">
            <img src="https://via.placeholder.com/120" alt="Team Member" />
            <h4>Vaisakh VL</h4>
            <p>Founder & CEO</p>
          </div>
        
        </div>
      </section>

      
    </div>
  );
}

export default AboutPage;

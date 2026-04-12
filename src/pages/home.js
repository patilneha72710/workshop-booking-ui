import React from "react";
import "../styles/home.css";

function Home() {
  return (
    <div>

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Workshop</h2>
        <button className="login-btn">Login</button>
      </nav>

      {/* Hero Section */}
      <div className="hero">
        <h1>Upgrade Your Skills 🚀</h1>
        <p>Join top workshops and boost your career</p>
        <button className="cta-btn">Explore Workshops</button>
      </div>

      {/* Section Title */}
      <h2 style={{ textAlign: "center", marginTop: "40px" }}>
        Popular Workshops
      </h2>

      {/* Cards Section */}
      <div className="cards">

        <div className="card">
          <div className="icon">💻</div>
          <h3>Web Development</h3>
          <p>Learn React, Node and build real apps</p>
        </div>

        <div className="card">
          <div className="icon">🤖</div>
          <h3>AI & ML</h3>
          <p>Start your journey in Artificial Intelligence</p>
        </div>

        <div className="card">
          <div className="icon">📊</div>
          <h3>Data Science</h3>
          <p>Analyze data and gain insights</p>
        </div>

      </div>

    </div>
  );
}

export default Home;
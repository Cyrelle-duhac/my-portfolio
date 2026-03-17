import { useState } from "react";

function Home() {
  const [showContact, setShowContact] = useState(false);

  return (
    <div className="home">
      <div className="hero-section">
        <img src="me.png" alt="Cyrelle Joy F. Duhac" className="profile-photo" />
        <div className="hero-text">
          <h1>Hello, I'm Cyrelle Joy F. Duhac</h1>
          <p className="hero-subtitle">21 years old • Third Year IT Student</p>
        </div>
      </div>

      <div className="info-grid">
        <div className="info-card">
          <div className="card-icon">🎯</div>
          <h3>My Goal</h3>
          <p>To be a successful woman in the tech industry</p>
        </div>

        <div className="info-card">
          <div className="card-icon">🤖</div>
          <h3>Interests</h3>
          <p>Artificial Intelligence (AI) and innovative technologies</p>
        </div>

        <div className="info-card">
          <div className="card-icon">🏆</div>
          <h3>Biggest Accomplishment</h3>
          <p>Successfully passing my 1st and 2nd year in college</p>
        </div>
      </div>

      <div className="contact-section">
        <button
          className="interactive-button"
          type="button"
          onClick={() => setShowContact((v) => !v)}
        >
          {showContact ? "Hide contact info" : "Show contact info"}
        </button>

        {showContact && (
          <div className="contact-info">
            <p>Email: <a href="mailto:you@example.com">duhaccyrellejoy4@gmail.com</a></p>
            <p>Facebook: <a href="Cyrelle Joy Flordeliza" target="Cyrelle Joy Flordeliza" rel="noreferrer">Cyrelle Joy Flordeliza</a></p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;

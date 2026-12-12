function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="eyebrow">
          <span className="blue-dot"></span>
          INJIBARA UNIVERSITY · CAMPUS CARE
        </span>

        <h1>
          A better campus
          <br />
          starts with <span>being heard.</span>
        </h1>

        <p className="hero-description">
          Notice something that needs attention? UniFix makes it
          simple to report campus issues and help keep our
          university safe, welcoming, and working for everyone.
        </p>

        <div className="hero-actions">
          <a href="#report" className="primary-button">
            Report an issue <span>→</span>
          </a>

          <a href="#how-it-works" className="secondary-button">
            See how it works <span>↓</span>
          </a>
        </div>

        <div className="hero-note">
          <span className="shield-icon">♧</span>
          Every report helps us care for our campus.
        </div>

        <div className="hero-bottom-labels">
          <span>INJIBARA UNIVERSITY</span>
          <span>REPORT · IMPROVE · BELONG</span>
        </div>
      </div>

      <div className="hero-message">
        <span className="message-dot"></span>
        <div>
          <strong>A campus that works for all</strong>
          <p>Small reports can make a big difference.</p>
          <a href="#categories">Explore what you can report ↗</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;

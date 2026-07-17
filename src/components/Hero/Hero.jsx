import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-text">

        <span className="tag">Helping People Understand Themselves Better</span>

        <h1>
          Understanding People
          <br />
          Starts With
          <span> Understanding Yourself.</span>
        </h1>

        <p>
          I create content about psychology, relationships, self-worth,
          communication, and personal growth to help people make better
          decisions and build healthier lives.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Watch Videos</button>
          <button className="secondary-btn">Book a Session</button>
        </div>

        <div className="hero-stats">

          <div>
            <h2>153K+</h2>
            <p>Followers</p>
          </div>

          <div>
            <h2>5.7M</h2>
            <p>Likes</p>
          </div>

          <div>
            <h2>100+</h2>
            <p>Videos</p>
          </div>

        </div>

      </div>

      <div className="hero-image">

        <img
          src="/kam.png"
          alt="Kam"
        />

      </div>

    </section>
  );
}

export default Hero;
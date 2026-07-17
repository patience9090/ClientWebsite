import "./Newsletter.css";

function Newsletter() {
  return (
    <section className="newsletter">

      <div className="newsletter-content">

        <span>JOIN THE COMMUNITY</span>

        <h2>
          Get Weekly Psychology
          Insights
        </h2>

        <p>
          Receive practical advice on communication, relationships,
          emotional intelligence and personal growth directly in your inbox.
        </p>

        <div className="newsletter-form">

          <input
            type="email"
            placeholder="Enter your email"
          />

          <button>
            Subscribe
          </button>

        </div>

      </div>

    </section>
  );
}

export default Newsletter;
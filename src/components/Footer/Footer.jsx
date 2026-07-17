import "./Footer.css";
import {
  FaTiktok,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        <div className="footer-logo">

          <h2>Nor3mak.</h2>

          <p>
            Helping people understand themselves,
            improve relationships and communicate better.
          </p>

        </div>

        <div className="footer-links">

          <h4>Quick Links</h4>

          <a href="#about">About</a>

          <a href="#topics">Topics</a>

          <a href="#videos">Videos</a>

          <a href="#session">Session</a>

        </div>

        <div className="footer-social">

          <h4>Follow</h4>

          <a href="#"><FaTiktok /> TikTok</a>

          <a href="#"><FaInstagram /> Instagram</a>

          <a href="#"><FaYoutube /> YouTube</a>

        </div>

      </div>

      <div className="footer-bottom">

        © 2026 Nor3mak. All Rights Reserved.

      </div>

    </footer>
  );
}

export default Footer;
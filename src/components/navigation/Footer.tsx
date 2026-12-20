
import { Link } from "react-router-dom";


function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        {/* Portfolio Navigation */}
        <div className="footer-section">
          <h4>Explore</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/journal">Journal</Link></li>
            <li><Link to="/lab">Lab</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/resume">Resume</Link></li>
          </ul>
        </div>

        {/* External Profiles & Contact */}
        <div className="footer-section">
          <h4>Connect</h4>
          <ul>
            <li>
              <a
                href="https://github.com/t4tle"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/joseph-o-boye"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a href="mailto:zcyberworldjoseph@gmail.com">
                Email
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Joseph Opeyemi Boye. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;

import React from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
// @ts-ignore
import "../assets/styles/Footer.scss";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>Let's Connect</h3>

        <p>
          Feel free to reach out for collaboration, opportunities, or just to
          say hello.
        </p>

        <div className="social-icons">
          <a
            href="https://github.com/HebaGenidy"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <GitHubIcon />
          </a>

          <a
            href="https://www.linkedin.com/in/heba-mohamed-a60b42334/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>

          <a
            href="mailto:hebamohamed25801@gmail.com"
            aria-label="Email"
          >
            <EmailIcon />
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
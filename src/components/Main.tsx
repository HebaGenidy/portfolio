import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
// @ts-ignore
import '../assets/styles/Main.scss';
import avatar from '../assets/images/image.jpg';

function Main() {

  return (
    <div className="container">
      <div className="about-section">
        <div className="image-wrapper">
          <img src={avatar} alt="Avatar" />
        </div>
        <div className="content">
          <div className="social_icons">
            <a href="https://github.com/HebaGenidy" target="_blank" rel="noreferrer"><GitHubIcon/></a>
            <a href="https://linkedin.com/in/heba-mohamed-5b829a2a4" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
          </div>
          <h1>Heba Mohamed</h1>
          <p>Frontend Developer</p>
          <div className="mobile_social_icons">
            <a href="https://github.com/HebaGenidy" target="_blank" rel="noreferrer"><GitHubIcon/></a>
            <a href="https://linkedin.com/in/heba-mohamed-5b829a2a4" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
import React from "react";
import Mongez from '../assets/images/Mongez.png';
import Shopilo from '../assets/images/Shopilo.png';
import Basatha from '../assets/images/Basatha.png';
import crypto from '../assets/images/crypto.png';
import Protofoilo from '../assets/images/Protofoilo.png';
import store from '../assets/images/store.png';
import W3 from '../assets/images/W3.png';
import css from '../assets/images/css.png';
// @ts-ignore
import '../assets/styles/Project.scss';
function Project() {
    return(
    <div className="projects-container" id="projects">
        <h1>Personal Projects</h1>
        <div className="projects-grid">
            <div className="project">
                <a href="https://github.com/Abdullah-Badawy1/Mongez.git" target="_blank" rel="noreferrer"><img src={Mongez} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/Abdullah-Badawy1/Mongez.git" target="_blank" rel="noreferrer"><h2>Mongez - Home Services Platform</h2></a>
                <p>A responsive home services platform built with React, Flutter, and Django REST Framework. Developed modern user interfaces, integrated REST APIs, and collaborated on a complete full-stack graduation project awarded Excellent.</p>
            </div>
            <div className="project">
                <a href="https://github.com/HebaGenidy/shopilo-webapp.git" target="_blank" rel="noreferrer"><img src={Shopilo} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/HebaGenidy/shopilo-webapp.git" target="_blank" rel="noreferrer"><h2>Shopilo E-Commerce Platform</h2></a>
                <p>Developed a responsive e-commerce website featuring authentication, user profiles, shopping cart functionality, and a clean user experience using Django and Tailwind CSS.</p>
            </div>
            <div className="project">
                <a href="https://github.com/AbdullahAshraff/learning-system.git" target="_blank" rel="noreferrer"><img src={Basatha} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/AbdullahAshraff/learning-system.git" target="_blank" rel="noreferrer"><h2>Learning Management System</h2></a>
                <p>Built an interactive learning platform using React.js, Node.js, MongoDB, and Tailwind CSS with authentication, responsive design, and API integration.</p>
            </div>
            <div className="project">
                <a href="https://github.com/HebaGenidy/crypto_messenger.git" target="_blank" rel="noreferrer"><img src={crypto} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/HebaGenidy/crypto_messenger.git" target="_blank" rel="noreferrer"><h2>Crypto Messenger</h2></a>
                <p>Developed a secure real-time messaging application using Flask and Firebase with a three-layer encryption system. Messages are encrypted using Caesar Cipher, Vigenère Cipher, and AES-128 before being stored in Firebase, then decrypted securely upon delivery.</p>
            </div>
             <div className="project">
                <a href="https://github.com/yujisatojr/multi-reg-analysis" target="_blank" rel="noreferrer"><img src={Protofoilo} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/yujisatojr/multi-reg-analysis" target="_blank" rel="noreferrer"><h2>Personal Portfolio</h2></a>
                <p>Designed and developed a responsive personal portfolio using React.js to showcase my projects, technical skills, and professional experience with a clean and modern user interface.</p>
            </div>
            <div className="project">
                <a href="https://github.com/HebaGenidy/E-commerce.git" target="_blank" rel="noreferrer"><img src={store} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/HebaGenidy/E-commerce.git" target="_blank" rel="noreferrer"><h2>E-Commerce Frontend</h2></a>
                <p>Built a responsive shopping interface using React.js with reusable components, responsive layouts, and modern frontend practices..</p>
            </div>
            <div className="project">
                <a href="https://github.com/HebaGenidy/W3Clone.git" target="_blank" rel="noreferrer"><img src={W3} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/HebaGenidy/W3Clone.git" target="_blank" rel="noreferrer"><h2>W3Schools Clone</h2></a>
                <p>Developed a fully responsive clone of the W3Schools homepage using HTML5 and CSS3. Focused on recreating the original layout, responsive design, typography, navigation, and visual styling while following modern web development best practices.</p>
            </div>
            <div className="project">
                <a href="https://github.com/mai-xe7/Java_Project.git" target="_blank" rel="noreferrer"><img src={css} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/mai-xe7/Java_Project.git" target="_blank" rel="noreferrer"><h2>Interactive CSS Image Editor</h2></a>
                <p>Developed an interactive web application using HTML, CSS, and JavaScript that allows users to customize an image in real time by adjusting width, border radius, padding, blur effects, and colors through dynamic sliders and color pickers.</p>
            </div>
        </div>
    </div>
    );
}

export default Project;
import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faReact,
} from "@fortawesome/free-brands-svg-icons";

import {
  faDiagramProject,
  faServer
} from "@fortawesome/free-solid-svg-icons";
import Chip from '@mui/material/Chip';
// @ts-ignore
import '../assets/styles/Expertise.scss';

const labelsFirst = [
  "React",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Bootstrap",
  "Responsive Design",
];

const labelsSecond = [
  "Django",
  "REST API",
  "Python",
  "PostgreSQL",
  "JWT",
];

const labelsThird = [
  "Project Planning",
  "Agile",
  "Team Leadership",
  "Task Management",
  "Communication",
  "Problem Solving",
  "Risk Management",
];

function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Expertise</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faReact} size="3x"/>
                    <h3>Frontend Development</h3>
                    <p>I build modern, responsive, and user-friendly web applications using React and modern JavaScript. I focus on creating reusable components, responsive layouts, clean UI, and seamless integration with REST APIs while ensuring excellent user experience and performance.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsFirst.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faServer} size="3x"/>
                    <h3>Backend Development</h3>
                    <p>I have experience developing backend services using Django and REST APIs, designing databases, and integrating frontend applications with secure and scalable backend systems.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsSecond.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faDiagramProject} size="3x"/>
                    <h3>Project Management</h3>
                    <p>I have experience planning, organizing, and coordinating software projects through my work with Enactus and academic projects. I collaborate with cross-functional teams, manage project workflows, define tasks, monitor progress, and ensure successful project delivery.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsThird.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;
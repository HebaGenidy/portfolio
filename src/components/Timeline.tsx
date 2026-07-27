import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
// @ts-ignore
import 'react-vertical-timeline-component/style.min.css';
// @ts-ignore
import '../assets/styles/Timeline.scss'

function Timeline() {
  return (
    <div id="history">
      <div className="items-container">
        <h1>Career History</h1>
        <VerticalTimeline>

  <VerticalTimelineElement
    data-aos="fade-up"
    className="vertical-timeline-element--work"
    date="Oct. 2025 - Present"
    iconStyle={{ background: '#ec4b8e', color: '#fff' }}
    icon={<FontAwesomeIcon icon={faBriefcase} />}
  >
    <h3 className="vertical-timeline-element-title">
      Project Management Committee Member
    </h3>

    <h4 className="vertical-timeline-element-subtitle">
      Enactus New Beni Suef University
    </h4>

    <p>
      Managing projects, coordinating teams, planning project workflows, and contributing to social entrepreneurship initiatives.
    </p>
  </VerticalTimelineElement>

  <VerticalTimelineElement
    className="vertical-timeline-element--work"
    date="Jul. 2025 - Oct. 2025"
    iconStyle={{ background: '#ec4b8e', color: '#fff' }}
    icon={<FontAwesomeIcon icon={faBriefcase} />}
  >
    <h3 className="vertical-timeline-element-title">
      Full Stack Web Development Intern
    </h3>

    <h4 className="vertical-timeline-element-subtitle">
      Information Technology Institute (ITI)
    </h4>

    <p>
      Developed full-stack web applications using Django, PostgreSQL, and REST APIs while collaborating with frontend developers.
    </p>
  </VerticalTimelineElement>

  <VerticalTimelineElement
    className="vertical-timeline-element--work"
    date="Apr. 2024 - Apr. 2025"
    iconStyle={{ background: '#ec4b8e', color: '#fff' }}
    icon={<FontAwesomeIcon icon={faBriefcase} />}
  >
    <h3 className="vertical-timeline-element-title">
      Front-End Developer
    </h3>

    <h4 className="vertical-timeline-element-subtitle">
      Imdad Company
    </h4>

    <p>
      Built responsive web interfaces, improved website performance, and collaborated with designers and backend developers.
    </p>
  </VerticalTimelineElement>

  <VerticalTimelineElement
    className="vertical-timeline-element--work"
    date="Apr. 2024 - Oct. 2024"
    iconStyle={{ background: '#ec4b8e', color: '#fff' }}
    icon={<FontAwesomeIcon icon={faBriefcase} />}
  >
    <h3 className="vertical-timeline-element-title">
      React Web Developer Trainee
    </h3>

    <h4 className="vertical-timeline-element-subtitle">
      Digital Egypt Pioneers Initiative (DEPI)
    </h4>

    <p>
      Built responsive React applications and integrated REST APIs while following modern frontend development practices.
    </p>
  </VerticalTimelineElement>

</VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;
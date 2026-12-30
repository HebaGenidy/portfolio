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
    date="Nov. 2026 - Present"
    iconStyle={{ background: '#ec4b8e', color: '#fff' }}
    icon={<FontAwesomeIcon icon={faBriefcase} />}
  >
    <h3 className="vertical-timeline-element-title">
      Research Community Member
    </h3>

    <h4 className="vertical-timeline-element-subtitle">
      451 Alliance (451 Research & S&P Global Market Intelligence)
    </h4>

    <p>
      Contributing to global IT benchmark studies, quantitative market research insights, and data analytics and enterprise technology trend evaluations.
    </p>
  </VerticalTimelineElement>

  <VerticalTimelineElement
    className="vertical-timeline-element--work"
    date="Oct. 2026 - Feb. 2027"
    iconStyle={{ background: '#ec4b8e', color: '#fff' }}
    icon={<FontAwesomeIcon icon={faBriefcase} />}
  >
    <h3 className="vertical-timeline-element-title">
      Data Analysis Trainee (Diploma Program)
    </h3>

    <h4 className="vertical-timeline-element-subtitle">
      EraaSoft
    </h4>

    <p>
      Completed intensive hands-on training in Business Intelligence, Star Schema data modeling, ETL workflows, Power BI, and advanced Excel analytics, building executive dashboards across banking, retail, and marketing domains.
    </p>
  </VerticalTimelineElement>

  <VerticalTimelineElement
    className="vertical-timeline-element--work"
    date="Oct. 2026 - Dec. 2026"
    iconStyle={{ background: '#ec4b8e', color: '#fff' }}
    icon={<FontAwesomeIcon icon={faBriefcase} />}
  >
    <h3 className="vertical-timeline-element-title">
      Data Analyst Intern
    </h3>

    <h4 className="vertical-timeline-element-subtitle">
      Elevvo
    </h4>

    <p>
      Performed end-to-end data cleaning, Power Query transformations, and exploratory data analysis on large retail sales datasets to uncover seasonal demand fluctuations and store-level performance gaps.
    </p>
  </VerticalTimelineElement>

  <VerticalTimelineElement
    className="vertical-timeline-element--work"
    date="Oct. 2025 - Oct. 2026"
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
      Conducted market research, feasibility tracking, and KPI monitoring while coordinating multidisciplinary teams for community entrepreneurship initiatives.
    </p>
  </VerticalTimelineElement>

  <VerticalTimelineElement
    className="vertical-timeline-element--work"
    date="Jul. 2025 - Oct. 2025"
    iconStyle={{ background: '#ec4b8e', color: '#fff' }}
    icon={<FontAwesomeIcon icon={faBriefcase} />}
  >
    <h3 className="vertical-timeline-element-title">
      Web Development Intern
    </h3>

    <h4 className="vertical-timeline-element-subtitle">
      Information Technology Institute (ITI)
    </h4>

    <p>
      Integrated PostgreSQL relational databases with Python/Django back-end systems and RESTful APIs to query, manage, and render structured data in administrative dashboards.
    </p>
  </VerticalTimelineElement>

  <VerticalTimelineElement
    className="vertical-timeline-element--work"
    date="Apr. 2024 - Apr. 2025"
    iconStyle={{ background: '#ec4b8e', color: '#fff' }}
    icon={<FontAwesomeIcon icon={faBriefcase} />}
  >
    <h3 className="vertical-timeline-element-title">
      Back-End Developer & Web Systems Support
    </h3>

    <h4 className="vertical-timeline-element-subtitle">
      Imdad Company
    </h4>

    <p>
      Maintained production web applications, resolved database and server-side issues to ensure data integrity, and tracked user flow and e-commerce platform performance.
    </p>
  </VerticalTimelineElement>

  <VerticalTimelineElement
    className="vertical-timeline-element--work"
    date="Jun. 2024 - Oct. 2024"
    iconStyle={{ background: '#ec4b8e', color: '#fff' }}
    icon={<FontAwesomeIcon icon={faBriefcase} />}
  >
    <h3 className="vertical-timeline-element-title">
      Software Development Forward Program Graduate
    </h3>

    <h4 className="vertical-timeline-element-subtitle">
      Digital Egypt Pioneers Initiative (DEPI)
    </h4>

    <p>
      Completed intensive training in JavaScript, TypeScript, REST API data consumption, and Agile project collaboration.
    </p>
  </VerticalTimelineElement>

</VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;
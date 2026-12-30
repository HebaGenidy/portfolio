import React from "react";
import Mongez from '../assets/images/Mongez.png';
import Bank from '../assets/images/Bank.png';
import Restaurant from '../assets/images/Restaurant.png';
import NileWave from '../assets/images/Nilewave.png';
import Lotus from '../assets/images/Lotus.png';
import Walmart from '../assets/images/Walmart.png';

// @ts-ignore
import '../assets/styles/Project.scss';

function Project() {
    return(
    <div className="projects-container" id="projects">
        <h1>Personal Projects</h1>
        <div className="projects-grid">

            {/* 1. Power BI Project 1 */}
            <div className="project">
                <a href="https://github.com/HebaGenidy/powerbi-czech-bank-credit-risk-dashboard.git" target="_blank" rel="noreferrer"><img src={Bank} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/HebaGenidy/powerbi-czech-bank-credit-risk-dashboard.git" target="_blank" rel="noreferrer"><h2>Czech Bank Financial & Credit Risk Intelligence Dashboard</h2></a>
                <p>Designed a 4-page interactive Power BI executive dashboard analyzing over 1M+ banking transactions, 5,369 clients, and 682 issued loans to evaluate portfolio liquidity (197.2M CZK net cash flow), customer behavior, and loan default risk (11.1% default rate). Architected a multi-table Star Schema data model via Power Query ETL pipelines and wrote custom DAX measures alongside custom HTML/CSS KPI cards to highlight high-risk borrower segments and support credit policy decisions.</p>
            </div>

            {/* 2. Power BI Project 2 */}
            <div className="project">
                <a href="https://github.com/HebaGenidy/powerbi-urbanbite-restaurant-performance-dashboard.git" target="_blank" rel="noreferrer"><img src={Restaurant} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/HebaGenidy/powerbi-urbanbite-restaurant-performance-dashboard.git" target="_blank" rel="noreferrer"><h2>UrbanBite Multi-Branch Restaurant Performance Dashboard</h2></a>
                <p>Built an interactive Power BI dashboard tracking 20.41M in revenue, 12.03M gross profit (59.0% margin), and 40,945 customer orders across 6 UrbanBite restaurant branches (2024–2025). Engineered dynamic DAX KPIs to benchmark branch profitability, order channels (Dine-In, Delivery, Takeaway), peak seasonal demand (July–August), and top-performing menu categories, delivering actionable recommendations to optimize branch operations and maximize net revenue.</p>
            </div>

            {/* 3. Excel Project 1 */}
            <div className="project">
                <a href="https://github.com/HebaGenidy/nilewave-marketing-campaign-analysis.git" target="_blank" rel="noreferrer"><img src={NileWave} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/HebaGenidy/nilewave-marketing-campaign-analysis.git" target="_blank" rel="noreferrer"><h2>NileWave Multi-Channel Marketing Performance Dashboard</h2></a>
                <p>Analyzed 811 real-world digital marketing campaigns across 6 acquisition channels (Jan 2024 – Jun 2025), evaluating 17.87M EGP in ad spend against 76.12M EGP in generated revenue and 117,472 conversions. Developed custom DAX measures (4.26 ROAS, 3.26 ROI, 152.11 EGP CPA, CVR) and interactive Excel slicers by campaign type and target audience to pinpoint high-ROI channels (Email at 11.55 ROI) and guide marketing budget reallocation.</p>
            </div>

            {/* 4. Excel Project 2 */}
            <div className="project">
                <a href="https://github.com/HebaGenidy/e-commerce-executive-analytics-dashboard.git" target="_blank" rel="noreferrer"><img src={Lotus} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/HebaGenidy/e-commerce-executive-analytics-dashboard.git" target="_blank" rel="noreferrer"><h2>Lotus Cart E-Commerce Marketing Payback & Logistics Dashboard</h2></a>
                <p>Consolidated 24 monthly e-commerce order files (39,743 records) with logistics and payment datasets into a 9-relationship Star Schema model using automated Power Query ETL pipelines. Built an executive Excel dashboard tracking 4.10M in delivered revenue, 1.52M contribution margin, and a 6.29% refusal rate, uncovering critical operational bottlenecks—such as a 23.02% refusal rate with specific couriers and 10.57% on COD orders—to improve fulfillment efficiency.</p>
            </div>

            {/* 5. Excel Project 3 */}
            <div className="project">
                <a href="https://github.com/HebaGenidy/walmart-retail-sales-forecasting-analysis.git" target="_blank" rel="noreferrer"><img src={Walmart} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/HebaGenidy/walmart-retail-sales-forecasting-analysis.git" target="_blank" rel="noreferrer"><h2>Walmart Retail Sales Performance & Forecasting Dashboard</h2></a>
                <p>Cleaned, merged, and standardized multi-table Walmart retail datasets ($6.74B total sales across 2010–2012), integrating holiday flags, store types (A, B, C), and macroeconomic indicators (CPI, Unemployment). Modeled time-series sales trends, seasonal holiday peaks, and confidence-bounded revenue forecasts in Excel with interactive Year, Holiday, and Store Type slicers to support inventory and regional sales planning.</p>
            </div>

            {/* Existing Web / Graduation Projects */}
            <div className="project">
                <a href="https://github.com/Abdullah-Badawy1/Mongez.git" target="_blank" rel="noreferrer"><img src={Mongez} className="zoom" alt="thumbnail" width="100%"/></a>
                <a href="https://github.com/Abdullah-Badawy1/Mongez.git" target="_blank" rel="noreferrer"><h2>Mongez - Home Services Platform</h2></a>
                <p>A responsive home services platform built with React, Flutter, and Django REST Framework. Developed modern user interfaces, integrated REST APIs, and collaborated on a complete full-stack graduation project awarded Excellent.</p>
            </div>

        </div>
    </div>
    );
}

export default Project;
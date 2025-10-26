import React, {useState} from 'react';
import {tabContent} from '../utils/constant.js';


export default function TabCompnent() {
    const [activeTab, setActiveTab] = useState("about");

    return (
  
            <div className="second-col tab-frame">
                <div className="tab-header">
                    <div
                        className={`tab-item fs-18-14 ${activeTab === "about"
                        ? "active"
                        : ""}`}
                        onClick={() => setActiveTab("about")}>
                        About Me
                    </div>
                    <div
                        className={`tab-item fs-18-14 ${activeTab === "experiences"
                        ? "active"
                        : ""}`}
                        onClick={() => setActiveTab("experiences")}>
                        Experiences
                    </div>
                    <div
                        className={`tab-item fs-18-14 ${activeTab === "recommended"
                        ? "active"
                        : ""}`}
                        onClick={() => setActiveTab("recommended")}>
                        Recommended
                    </div>
                </div>

                <div className="tab-active-description">
                    <p className="fs-20-16">
                        {tabContent[activeTab]}
                    </p>
                </div>
            </div>
      
    );
}

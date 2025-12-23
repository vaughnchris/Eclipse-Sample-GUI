import { useState } from 'react';
import './NavTabs.css';
import AssignmentsTab from "./AssignmentsTab.tsx";

const NavTabs = () => {
    const [activeTab, setActiveTab] = useState(0);

    const tabs = [
        { id: 0, label: 'Assignments', content: <AssignmentsTab /> },
        { id: 1, label: 'Submissions', content: 'Submissions' },
    ];

    return (
        <div className="nav-tabs-container">
            <div className="tab-content">
                {tabs[activeTab].content}
            </div>
            <div className="tab-bar">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default NavTabs;
import { useState } from 'react';
import './ButtonList.css';

const ButtonList = () => {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const tabs = ['New', 'Open', 'Save'];

    return (
        <div className="sidebar-tab-list">
            {tabs.map((tab, index) => (
                <button
                    key={tab}
                    role="tab"
                    aria-selected={index === selectedIndex}
                    aria-controls={`panel-${tab}`}
                    className={`sidebar-tab ${index === selectedIndex ? 'active' : ''}`}
                    onClick={() => setSelectedIndex(index)}
                >
                    {tab}
                </button>
            ))}
        </div>
    );
};

export default ButtonList;
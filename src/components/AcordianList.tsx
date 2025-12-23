import { useState } from 'react';
import "./AcordianList.css"

interface AccordionItemProps {
    title: string;
    children: React.ReactNode;
    isOpen?: boolean;
}

const AccordionItem = ({ title, children, isOpen = false }: AccordionItemProps) => {
    const [open, setOpen] = useState(isOpen);

    return (
        <div className="accordion-item">
            <button 
                className={`accordion-header ${open ? 'active' : ''}`} 
                onClick={() => setOpen(!open)}
                aria-expanded={open}
            >
                <span className="accordion-title">{title}</span>
                <span className="material-symbols-outlined accordion-icon">
                    {open ? 'expand_less' : 'expand_more'}
                </span>
            </button>
            <div className={`accordion-content ${open ? 'open' : ''}`}>
                <div className="accordion-body">
                    {children}
                </div>
            </div>
        </div>
    );
};

const AcordianList = () => {
    return (
        <div className="accordion-container">
            <AccordionItem title="Section 1">
                <p>Content for section 1 goes here.</p>
            </AccordionItem>
            <AccordionItem title="Section 2">
                <p>Content for section 2 goes here.</p>
            </AccordionItem>
            <AccordionItem title="Section 3">
                <p>Content for section 3 goes here.</p>
            </AccordionItem>
        </div>
    )
}

export default AcordianList;
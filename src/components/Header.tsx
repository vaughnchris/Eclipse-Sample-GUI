import { useState, useRef, useEffect } from 'react';
import './Header.css';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };

        if (isMenuOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isMenuOpen]);

    return (
        <div className="header">
            <div className="menu-container" ref={menuRef}>
                <button 
                    className="hamburger-menu" 
                    aria-label="Menu" 
                    onClick={toggleMenu}
                    aria-expanded={isMenuOpen}
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M3 6H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M3 18H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </button>
                
                {isMenuOpen && (
                    <div className="dropdown-menu">
                        <a href="#item1" className="menu-item" onClick={() => setIsMenuOpen(false)}>New</a>
                        <a href="#item2" className="menu-item" onClick={() => setIsMenuOpen(false)}>Open</a>
                        <a href="#item3" className="menu-item" onClick={() => setIsMenuOpen(false)}>Save</a>
                        <a href="#item3" className="menu-item" onClick={() => setIsMenuOpen(false)}>Save As</a>
                        <a href="#item3" className="menu-item" onClick={() => setIsMenuOpen(false)}>Close</a>
                    </div>
                )}
            </div>
            <span className="header-text">Generic Interface</span>
        </div>
    )
}

export default Header
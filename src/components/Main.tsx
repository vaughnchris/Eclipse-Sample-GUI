import { useState, useEffect, useRef, useCallback } from "react";
import NavTabs from "./NavTabs";
import "./Main.css";
import PanelCenter from "./Panel-Center";

const MIN_WIDTH = 350;
const MAX_WIDTH = 600;
const DEFAULT_WIDTH = 350;

const Main = () => {
    const [leftWidth, setLeftWidth] = useState(DEFAULT_WIDTH);
    const [rightWidth, setRightWidth] = useState(DEFAULT_WIDTH);
    const [leftOpen, setLeftOpen] = useState(true);
    const [rightOpen, setRightOpen] = useState(true);
    
    const [isResizingLeft, setIsResizingLeft] = useState(false);
    const [isResizingRight, setIsResizingRight] = useState(false);

    const mainRef = useRef<HTMLDivElement>(null);

    const startResizingLeft = useCallback(() => setIsResizingLeft(true), []);
    const startResizingRight = useCallback(() => setIsResizingRight(true), []);
    const stopResizing = useCallback(() => {
        setIsResizingLeft(false);
        setIsResizingRight(false);
    }, []);

    const resize = useCallback((e: MouseEvent) => {
        if (isResizingLeft) {
            const newWidth = e.clientX - 50; // Subtract left button strip width
            if (newWidth >= MIN_WIDTH && newWidth <= MAX_WIDTH) {
                setLeftWidth(newWidth);
            }
        } else if (isResizingRight) {
            if (mainRef.current) {
                const containerRect = mainRef.current.getBoundingClientRect();
                const newWidth = containerRect.right - e.clientX - 50; // Subtract right button strip width
                if (newWidth >= MIN_WIDTH && newWidth <= MAX_WIDTH) {
                    setRightWidth(newWidth);
                }
            }
        }
    }, [isResizingLeft, isResizingRight]);

    useEffect(() => {
        if (isResizingLeft || isResizingRight) {
            window.addEventListener("mousemove", resize);
            window.addEventListener("mouseup", stopResizing);
            // Prevent text selection while resizing
            document.body.style.userSelect = 'none';
        } else {
            window.removeEventListener("mousemove", resize);
            window.removeEventListener("mouseup", stopResizing);
            document.body.style.userSelect = '';
        }
        return () => {
            window.removeEventListener("mousemove", resize);
            window.removeEventListener("mouseup", stopResizing);
            document.body.style.userSelect = '';
        };
    }, [isResizingLeft, isResizingRight, resize, stopResizing]);

    const toggleLeft = () => setLeftOpen(!leftOpen);
    const toggleRight = () => setRightOpen(!rightOpen);

    return (
        <div className="main-container" ref={mainRef}>
            {/* Left Button Strip */}
            <div className="button-strip left">
                <button className="toggle-button" onClick={toggleLeft} title="Toggle Left Panel">
                    {leftOpen ? '◧' : '◨'}
                </button>
            </div>

            {/* Left Panel */}
            <div 
                className={`custom-panel sidebar-panel ${leftOpen ? 'open' : 'closed'} ${isResizingLeft ? 'resizing' : ''}`}
                style={{ width: leftOpen ? leftWidth : 0 }}
            >
                <div className="panel-content">

                        <button className="toggle-button" onClick={toggleLeft} title="Toggle Left Panel">Assignments</button>

                    <NavTabs />
                </div>
            </div>

            {/* Left Resizer */}
            {leftOpen && (
                <div 
                    className={`custom-resizer ${isResizingLeft ? 'active' : ''}`}
                    onMouseDown={startResizingLeft}
                />
            )}

            {/* Center Panel */}
            <div className="custom-panel center-panel">
               <PanelCenter />
            </div>

            {/* Right Resizer */}
            {rightOpen && (
                <div 
                    className={`custom-resizer ${isResizingRight ? 'active' : ''}`}
                    onMouseDown={startResizingRight}
                />
            )}

            {/* Right Panel */}
            <div 
                className={`custom-panel sidebar-panel ${rightOpen ? 'open' : 'closed'} ${isResizingRight ? 'resizing' : ''}`}
                style={{ width: rightOpen ? rightWidth : 0 }}
            >
                <div className="panel-content">
                    <h3>Right Panel</h3>
                    <p>Custom resizable panel.</p>
                </div>
            </div>

            {/* Right Button Strip */}
            <div className="button-strip right">
                <button className="toggle-button" onClick={toggleRight} title="Toggle Right Panel">
                    {rightOpen ? '◨' : '◧'}
                </button>
            </div>
        </div>
    );
};

export default Main;
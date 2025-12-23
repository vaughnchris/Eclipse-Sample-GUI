import "./CommandBar.css"

const CommandBar = () => {
    return (
        <div className="command-bar">
            <div className="command-bar-left-align-group">
                <button className="button">
                    <span className="material-symbols-outlined">search</span>
                    <span>Search</span>
                </button>
                <button className="button">
                    <span className="material-symbols-outlined">sort</span>
                    <span>Sort</span>
                </button>
                <button className="button">
                    <span className="material-symbols-outlined">delete</span>
                    <span>Delete</span>
                </button>
            </div>
            <span className="command-bar-right-align-group">
                <label className="switch">
                    <input type="checkbox" />
                    <span className="slider round"></span>
                </label>
                <span>Enabled</span>
                 <span className="spacer"></span>
                <div className="command-bar-right-align-group action-button-group">
                    <button className="button">
                        <span className="material-symbols-outlined">sort</span>
                        <span>Sort</span>
                    </button>
                    <button className="button">
                        <span className="material-symbols-outlined">delete</span>
                        <span>Delete</span>
                    </button>
                    <button className="button">
                        <span className="material-symbols-outlined">delete</span>
                        <span>Delete</span>
                    </button>
                </div>
            </span>
        </div>
    )
}

export default CommandBar;
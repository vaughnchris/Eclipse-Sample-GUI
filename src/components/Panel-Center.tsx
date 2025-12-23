

import './Panel-Center.css'
import CommandBar from './CommandBar.tsx'

const PanelCenter = () => {
    return (
        <div className="panel-center">
            <div className="command-bar-placeholder">
                <CommandBar />
            </div>
            <div className="panel-content-main">

            </div>
            <div className="panel-content-status">
                some text
            </div>
        </div>

    )
}

export default PanelCenter;
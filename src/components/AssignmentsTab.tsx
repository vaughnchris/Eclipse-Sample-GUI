import './AssignmentsTab.css'
import AcordianList from './AcordianList.tsx'
import ButtonList from './ButtonList.tsx'

const AssignmentsTab = () => {
    return(
        <div>
            <div className='assignment-group'>
                <ButtonList />
                <ButtonList />
                <AcordianList />
            </div>
        </div>
    )
}

export default AssignmentsTab
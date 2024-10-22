import React from 'react'
import { Col, Row, Button } from 'react-bootstrap'
import { useHistory } from 'react-router-dom'
import { BACK_ICON, HOME_ICON } from '../../Services/CommonServices/commonFunctions'
// import { ChangePosition } from '../CommonComponents/commonComponents'
import { LOGIN_DASHBOARD_URL } from './URL/UIURLS'


const StickyRowTopStrip = ({ entryType, proEstimateId, changePosition, homeScreen }) => {
    const history = useHistory()

    return (
        <div className="top-button-strip">
            <Row  >
                {/* <Col className='d-flex justify-content-start' xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}>
                    <Button type='primary' onClick={() => history.push('/home')}><HOME_ICON size={18} />&nbsp;Home</Button>
                 
                </Col> */}
                {/* <Col className='d-flex justify-content-end' xs={6} sm={6} md={6} lg={6} xl={6} xxl={6}> */}
                <Col className='d-flex justify-content-end' xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>

                    {/* <div className=' d-flex justify-content-center align-items-center'>
                        {
                            changePosition &&
                            <ChangePosition />
                        }
                    </div> */}

                    {
                        homeScreen ?
                            <Button type='primary' size='sm' onClick={() => window.location.href = LOGIN_DASHBOARD_URL}> <BACK_ICON size={18} /> BACK </Button>
                            : <Button type='primary' size='sm' onClick={() => history.goBack()}> <BACK_ICON size={18} /> BACK </Button>
                    }
                </Col>
            </Row>
        </div>
    )
}

export default StickyRowTopStrip

import React, { useEffect, useState } from 'react';
import masterService from '../CommonServices/masterService';
import { Col, Container, Row } from 'react-bootstrap';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';

const AllItemEditHistory = ({ isModal }) => {

    const [data, setData] = useState([]);

    useEffect(() => {
        masterService.getAllItemChangeHistory().then((res) => {
            setData(res.data)
        })
    }, [])

    return (<>
        {
            isModal ? <></> : <>

                <FormHeader />
                <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                            {/* <div className="inner-herbpage-service-title-menu m-0">
                                <h1 className=''> </h1>
                            </div> */}
                        </Col>
                    </Row>
                </Container>
            </>
        }

        <Container className={isModal ? "" : "outer-page-content-container-big-large"}>
            {isModal ? <></> : <StickyRowTopStrip />}

        </Container>
    </>)

}
export default AllItemEditHistory;
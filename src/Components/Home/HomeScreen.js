import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.js";
import React, { useEffect } from "react";
import { Col, Container, Row } from 'react-bootstrap';
import { useHistory } from 'react-router-dom';
import SupersetDashboard from "../../Services/SuperSetDashBoards/SupersetDashboard";
import FormHeader from "../Header/FormHeader";

const HomeScreen = (children) => {

    const history = useHistory();

    useEffect(() => {

    }, [])

    return (
        <>
            <FormHeader formHeading=""></FormHeader>
            {
                parseInt(localStorage.getItem("roleId")) != 1 &&
                <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                            <div className="inner-herbpage-service-title-menu m-0">
                                <h1 className=''>Welcome</h1>
                            </div>
                        </Col>
                    </Row>
                </Container>
            }

            {
                parseInt(localStorage.getItem("roleId")) == 1 ?

                    <SupersetDashboard /> :
                    <Container className="outer-page-content-container-big-large ">
                        <Row className="mt-5">
                            <h1 style={{ textAlign: 'center', fontfamily: 'Moulpali, sans-serif', lineHeight: '1.6' }}>
                                Welcome <br />to<br /> Chief Secretary - Review Reports
                            </h1>
                        </Row>
                    </Container >
            }



        </>
    );
}
export default HomeScreen
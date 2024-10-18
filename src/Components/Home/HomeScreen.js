import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.js";
import React, { useEffect, useState } from "react";
import { Container, Row, Col } from 'react-bootstrap';
import { useHistory } from 'react-router-dom';
import { store } from "../../App";
import FormHeader from "../Header/FormHeader";
import masterService from "../../Services/CommonServices/masterService";
import StickyRowTopStrip from "../utils/StickyRowTopStrip";
import SupersetDashboard from "../../Services/SuperSetDashBoards/SupersetDashboard";

const HomeScreen = (children) => {

    const history = useHistory();

    useEffect(() => {

    }, [])

    return (
        <>
            <FormHeader formHeading=""></FormHeader>
            {
                parseInt(localStorage.getItem("roleId")) != 1 &&
                <Container className='outer-page-content-container-big-large-withoutstyle'>
                    <Row className='mb-4'>
                        <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                            <div className="inner-herbpage-service-title-menu m-0">
                                <h1 className=''>Home Screen</h1>
                            </div>
                        </Col>
                    </Row>
                </Container>
            }

            {
                parseInt(localStorage.getItem("roleId")) == 1 ?

                    <SupersetDashboard /> :
                    <Container className="outer-page-content-container-big-large ">
                        <Row className="m-2  mb-2">
                            <h1 className='' style={{ textAlign: 'center' }}>Welcome</h1>
                        </Row>

                    </Container>
            }



        </>
    );
}
export default HomeScreen
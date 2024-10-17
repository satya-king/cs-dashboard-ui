import { Field, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Form, Modal, Row, Table } from "react-bootstrap";
import * as Yup from 'yup';
import FormHeader from '../../Components/Header/FormHeader';
import { showNotification } from '../CommonServices/commonFunctions';
import masterService from '../CommonServices/masterService';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';

const PSWiseReport = () => {

    const [showModal, setShowModal] = useState(false);
    const [data, setData] = useState([]);
    const code = localStorage.getItem("deptCode")

    const getPSDataForReport = (targetCode) => {
        masterService.getPSDataForReport(targetCode).then(res => {
            setData(res.data)
        })
    }

    useEffect(() => {
        // getPSDataForReport(code);
    }, [])

    return (
        <>
            <FormHeader formHeading="" className=""></FormHeader>
            <Container className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-4'>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0 ">
                        <div className="inner-herbpage-service-title-menu m-0">
                            <h1 className=''>PSWiseReport</h1>
                        </div>
                    </Col>
                </Row>
            </Container>
            <Container className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />

                <Row>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <Button variant='btn btn-primary' onClick={() => { setShowModal(true) }}>Show Modal</Button>
                    </Col>
                </Row>


                <SummaryModal show={showModal} setShow={setShowModal} />
            </Container >

        </>
    )

}
export default PSWiseReport;


const SummaryModal = ({ show, setShow, code }) => {

    const [showModal, setShowModal] = useState(false);
    const [data, setData] = useState([]);

    const getPSSummaryDataForReport = (targetCode) => {
        masterService.getPSSummaryDataForReport(targetCode).then(res => {
            setData(res.data)
        })
    }

    useEffect(() => {
        // getPSSummaryDataForReport(code);
    }, [])

    return (
        <>
            <Modal
                size="xl"
                aria-labelledby="contained-modal-title-vcenter"
                centered
                show={show}
            >
                <Modal.Header >
                    <Col xs={12} sm={12} md={9} lg={9} xl={9} xxl={9}> <Modal.Title>Summary of User</Modal.Title> </Col>
                    <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}>
                        <Button variant="warning" style={{ float: 'right' }} onClick={() => setShow(false)}>Cancel</Button>
                    </Col>
                </Modal.Header>
                <Modal.Body>
                    <Container>
                        <Row>
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Button variant='btn btn-primary' onClick={() => { setShowModal(true) }}>Show Modal</Button>
                            </Col>
                        </Row>

                        <DetailsModal show={showModal} setShow={setShowModal} />

                    </Container>
                </Modal.Body>
            </Modal>
        </>
    )
}

const DetailsModal = ({ show, setShow, code }) => {

    const [data, setData] = useState([]);

    const getPSDetailsDataForReport = (targetCode) => {
        masterService.getPSDetailsDataForReport(targetCode).then(res => {
            setData(res.data)
        })
    }

    useEffect(() => {
        // getPSDetailsDataForReport(code);
    }, [])

    return (
        <>
            <Modal
                size="xl"
                aria-labelledby="contained-modal-title-vcenter"
                centered
                show={show}
            >
                <Modal.Header >
                    <Col xs={12} sm={12} md={9} lg={9} xl={9} xxl={9} > <Modal.Title>Details of User</Modal.Title> </Col>
                    <Col xs={12} sm={12} md={3} lg={3} xl={3} xxl={3}  >
                        <Button variant="warning" style={{ float: 'right' }} onClick={() => setShow(false)}>Cancel</Button>
                    </Col>
                </Modal.Header>
                <Modal.Body>
                    <Container>
                        <Row>
                            <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                                <Button variant='btn btn-primary' onClick={() => { setShow(true) }}>Show Modal</Button>
                            </Col>
                        </Row>
                    </Container>
                </Modal.Body>
            </Modal>
        </>
    )
}

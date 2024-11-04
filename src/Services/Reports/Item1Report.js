import React from 'react';
import { Button, Col, Container, Row } from "react-bootstrap";
import samplePDF from '../../Assets/docs/ItemOne.pdf';
import FormHeader from '../../Components/Header/FormHeader';
import StickyRowTopStrip from '../../Components/utils/StickyRowTopStrip';

const Item1Report = () => {

    const eSignPdf = samplePDF;

    const openPdfInNewTab = () => {
        window.open(eSignPdf, '_blank');
    };

    return (
        <>
            <FormHeader formHeading="" className=""></FormHeader>
            <Container fluid className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-4'>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing mb-0">
                        <div className="inner-herbpage-service-title-menu m-0">
                            <h1 className=''>Preparation of Vision Document</h1>
                        </div>
                    </Col>
                </Row>
            </Container>
            <Container className="outer-page-content-container-big-large ">
                <StickyRowTopStrip />
                <Button
                    variant="primary"
                    onClick={openPdfInNewTab}
                    style={{ marginTop: '20px' }}
                >
                    Preparation of Vision Document - Swarna Andhra @ 2047
                </Button>
            </Container>
        </>
    );
};

export default Item1Report;

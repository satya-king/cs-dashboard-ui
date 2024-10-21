import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Row } from 'react-bootstrap';
import FormHeader from '../Components/Header/FormHeader';
import StickyRowTopStrip from '../Components/utils/StickyRowTopStrip';
import { PDF_ICON } from './CommonServices/commonFunctions';
import masterService from './CommonServices/masterService';
import REGTable from './Tables/RegularTable';
import { schemesColumns } from './Reports/COlumns';

function SchemesPdf() {

    const getCombinedPdf = (url) => {
        masterService.viewSchemeCombinedPdf(url).then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
            }
        })
    }

    const getPdf = (url) => {
        masterService.downloandSchemePdf(url).then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
            }
        })
    }

    const getSummaryPdf = (key) => {
        masterService.viewSchemeSummaryPdf(key).then(res => {
            if (res.data) {
                const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
                let tab = window.open();
                tab.location.href = url;
            }
        })
    }

    const columns = [
        ...schemesColumns(getSummaryPdf, getPdf, getCombinedPdf), // Import existing columns
    ];

    const [data, setData] = useState([]);

    useEffect(() => {
        masterService.getPdfSchemeItems().then(res => {
            setData(res.data.map(x => {
                return (
                    {
                        item: x?.itemName + ' - ' + x?.itemDescription,
                        action: `getItem${x?.itemName}Pdf`,
                        action2: x?.itemName,
                        action3: x?.itemName,
                    }
                )
            }));
        })
    }, [])

    return (
        <>
            <FormHeader formHeading=""></FormHeader>
            <Container className='outer-page-content-container-big-large-withoutstyle'>
                <Row className='mb-3'>
                    <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12} className="page-titlespacing">
                        <div className="inner-herbpage-service-title-menu">
                            <h1 style={{ paddingtop: '-40px !important' }}> Priority Subject Wise Report </h1>
                        </div>
                    </Col>
                </Row>
            </Container>

            <Container className="outer-page-content-container">
                <StickyRowTopStrip className='mb-3' />
                <Row className='m-3'></Row>
                <REGTable
                    columns={columns || []}
                    data={data || []}
                />


            </Container >

        </>
    )
}

export default SchemesPdf
